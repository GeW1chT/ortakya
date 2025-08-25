// src/lib/auth.ts
// Ortakya NextAuth.js Configuration

import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { User, AuthUser } from "@/types"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  
  providers: [
    // Email & Password Authentication
    CredentialsProvider({
      id: "credentials",
      name: "credentials",
      credentials: {
        email: { 
          label: "Email", 
          type: "email",
          placeholder: "ortak@ortakya.com" 
        },
        password: { 
          label: "Şifre", 
          type: "password" 
        }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email ve şifre gerekli")
        }

        // Find user in database
        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email.toLowerCase()
          },
          include: {
            settings: true
          }
        })

        if (!user) {
          throw new Error("Kullanıcı bulunamadı")
        }

        if (!user.password) {
          throw new Error("Bu email ile OAuth giriş yapılmış. Google veya GitHub ile giriş yapın.")
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordValid) {
          throw new Error("Geçersiz şifre")
        }

        // Update last seen
        await prisma.user.update({
          where: { id: user.id },
          data: { 
            lastSeen: new Date(),
            isOnline: true 
          }
        })

        return {
          id: user.id,
          email: user.email,
          username: user.username,
          name: user.name,
          avatar: user.avatar,
          verified: user.verified,
          isOnline: true
        }
      }
    }),

    // Google OAuth
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          avatar: profile.picture,
          username: profile.email.split('@')[0].toLowerCase(),
          verified: profile.email_verified || false,
          emailVerified: profile.email_verified ? new Date() : null
        }
      }
    }),

    // GitHub OAuth
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.id.toString(),
          name: profile.name || profile.login,
          email: profile.email,
          avatar: profile.avatar_url,
          username: profile.login.toLowerCase(),
          verified: false,
          bio: profile.bio,
          website: profile.blog,
          location: profile.location
        }
      }
    })
  ],

  pages: {
    signIn: "/auth/signin",
    signUp: "/auth/signup", 
    error: "/auth/error",
    verifyRequest: "/auth/verify-request",
    newUser: "/auth/welcome"
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60 // 24 hours
  },

  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      // OAuth first-time signup
      if (account?.provider !== "credentials") {
        try {
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

          if (!existingUser) {
            // Create new user for OAuth
            const username = user.email!.split('@')[0].toLowerCase()
            let uniqueUsername = username
            
            // Ensure unique username
            let counter = 1
            while (await prisma.user.findUnique({ where: { username: uniqueUsername } })) {
              uniqueUsername = `${username}${counter}`
              counter++
            }

            await prisma.user.create({
              data: {
                email: user.email!,
                username: uniqueUsername,
                name: user.name!,
                avatar: user.avatar,
                verified: account.provider === 'google' ? true : false,
                emailVerified: new Date(),
                isOnline: true,
                lastSeen: new Date(),
                settings: {
                  create: {
                    theme: 'SYSTEM',
                    language: 'tr'
                  }
                }
              }
            })
          } else {
            // Update existing user
            await prisma.user.update({
              where: { id: existingUser.id },
              data: {
                isOnline: true,
                lastSeen: new Date()
              }
            })
          }
        } catch (error) {
          console.error("OAuth sign-in error:", error)
          return false
        }
      }

      return true
    },

    async jwt({ token, user, account }) {
      // Initial sign in
      if (account && user) {
        return {
          ...token,
          id: user.id,
          username: user.username,
          verified: user.verified,
          avatar: user.avatar,
          isOnline: true
        }
      }

      // Return previous token if the access token has not expired yet
      return token
    },

    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.id as string,
          email: token.email!,
          username: token.username as string,
          name: token.name!,
          avatar: token.avatar as string,
          verified: token.verified as boolean,
          isOnline: token.isOnline as boolean
        }
      }

      return session
    },

    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`
      
      // Allows callback URLs on the same origin
      if (new URL(url).origin === baseUrl) return url
      
      return `${baseUrl}/feed`
    }
  },

  events: {
    async signIn({ user, account, profile, isNewUser }) {
      console.log(`User ${user.email} signed in with ${account?.provider}`)
      
      // Update user online status
      if (user.id) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            isOnline: true,
            lastSeen: new Date()
          }
        })
      }
    },

    async signOut({ session, token }) {
      // Update user offline status
      if (token?.id) {
        await prisma.user.update({
          where: { id: token.id as string },
          data: {
            isOnline: false,
            lastSeen: new Date()
          }
        })
      }
    },

    async createUser({ user }) {
      console.log(`New user created: ${user.email}`)
      
      // Send welcome notification
      // await sendWelcomeEmail(user.email)
    }
  },

  debug: process.env.NODE_ENV === "development"
}

// ========================================
// src/pages/api/auth/[...nextauth].ts
// NextAuth.js API Route
// ========================================

import NextAuth from "next-auth"
import { authOptions } from "@/lib/auth"

export default NextAuth(authOptions)

// ========================================
// src/pages/api/auth/register.ts
// User Registration API
// ========================================

import { NextApiRequest, NextApiResponse } from 'next'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const registerSchema = z.object({
  email: z.string().email('Geçerli bir email adresi girin'),
  username: z.string()
    .min(3, 'Kullanıcı adı en az 3 karakter olmalı')
    .max(20, 'Kullanıcı adı en fazla 20 karakter olabilir')
    .regex(/^[a-zA-Z0-9_]+$/, 'Kullanıcı adı sadece harf, sayı ve _ içerebilir'),
  name: z.string()
    .min(2, 'İsim en az 2 karakter olmalı')
    .max(50, 'İsim en fazla 50 karakter olabilir'),
  password: z.string()
    .min(8, 'Şifre en az 8 karakter olmalı')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Şifre en az bir büyük harf, bir küçük harf ve bir rakam içermeli'),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Şifreler eşleşmiyor",
  path: ["confirmPassword"]
})

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    // Validate input
    const validatedData = registerSchema.parse(req.body)
    const { email, username, name, password } = validatedData

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email.toLowerCase() },
          { username: username.toLowerCase() }
        ]
      }
    })

    if (existingUser) {
      if (existingUser.email === email.toLowerCase()) {
        return res.status(400).json({ 
          message: 'Bu email adresi zaten kullanılıyor',
          field: 'email'
        })
      } else {
        return res.status(400).json({ 
          message: 'Bu kullanıcı adı zaten alınmış',
          field: 'username'
        })
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        username: username.toLowerCase(),
        name,
        password: hashedPassword,
        isOnline: true,
        lastSeen: new Date(),
        settings: {
          create: {
            theme: 'SYSTEM',
            language: 'tr'
          }
        }
      },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        avatar: true,
        verified: true,
        joinedAt: true
      }
    })

    // Create welcome notification
    await prisma.notification.create({
      data: {
        userId: user.id,
        type: 'SYSTEM',
        title: 'Hoş geldin!',
        content: `Ortakya ailesine katıldığın için teşekkürler ${user.name}! Profilini tamamla ve ortaklarını bulmaya başla.`
      }
    })

    res.status(201).json({
      success: true,
      message: 'Hesabınız başarıyla oluşturuldu',
      user
    })

  } catch (error) {
    console.error('Registration error:', error)

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Geçersiz veri',
        errors: error.errors
      })
    }

    res.status(500).json({
      success: false,
      message: 'Sunucu hatası'
    })
  }
}

// ========================================
// src/hooks/useAuth.ts
// Authentication Hook
// ========================================

import { useSession, signIn, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { AuthUser } from '@/types'

export function useAuth() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const user: AuthUser | null = session?.user || null
  const isLoading = status === 'loading'
  const isAuthenticated = !!user

  const login = async (credentials: { email: string; password: string }) => {
    try {
      const result = await signIn('credentials', {
        email: credentials.email,
        password: credentials.password,
        redirect: false
      })

      if (result?.error) {
        throw new Error(result.error)
      }

      router.push('/feed')
      return result
    } catch (error) {
      throw error
    }
  }

  const loginWithGoogle = async () => {
    try {
      await signIn('google', { callbackUrl: '/feed' })
    } catch (error) {
      throw error
    }
  }

  const loginWithGitHub = async () => {
    try {
      await signIn('github', { callbackUrl: '/feed' })
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await signOut({ callbackUrl: '/' })
    } catch (error) {
      throw error
    }
  }

  const register = async (data: {
    email: string
    username: string
    name: string
    password: string
    confirmPassword: string
  }) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Kayıt başarısız')
      }

      return result
    } catch (error) {
      throw error
    }
  }

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    loginWithGoogle,
    loginWithGitHub,
    logout,
    register
  }
}

// ========================================
// src/lib/prisma.ts
// Prisma Client Configuration
// ========================================

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query'] : ['error']
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma