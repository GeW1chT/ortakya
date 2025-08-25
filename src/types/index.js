// src/types/index.ts
// Ortakya TypeScript Type Definitions

// ========================================
// USER TYPES
// ========================================

export interface User {
  id: string
  email: string
  username: string
  name: string
  bio?: string
  avatar?: string
  verified: boolean
  
  // Profile Information
  location?: string
  website?: string
  birthDate?: Date
  joinedAt: Date
  
  // Privacy Settings
  isPrivate: boolean
  isOnline: boolean
  lastSeen: Date
  
  // Counts
  postsCount?: number
  followersCount?: number
  followingCount?: number
  ortaksCount?: number
}

export interface UserSettings {
  id: string
  userId: string
  
  // Privacy Settings
  profileVisibility: Visibility
  postsVisibility: Visibility
  allowDirectMessages: boolean
  allowOrtakRequests: boolean
  
  // Notification Settings
  emailNotifications: boolean
  pushNotifications: boolean
  likeNotifications: boolean
  commentNotifications: boolean
  followNotifications: boolean
  ortakNotifications: boolean
  
  // App Settings
  theme: Theme
  language: string
  
  createdAt: Date
  updatedAt: Date
}

export enum Visibility {
  PUBLIC = 'PUBLIC',
  FOLLOWERS = 'FOLLOWERS',
  ORTAKS = 'ORTAKS',
  PRIVATE = 'PRIVATE'
}

export enum Theme {
  LIGHT = 'LIGHT',
  DARK = 'DARK',
  SYSTEM = 'SYSTEM'
}

// ========================================
// POST TYPES
// ========================================

export interface Post {
  id: string
  content: string
  imageUrls: string[]
  videoUrl?: string
  location?: string
  
  // Metadata
  createdAt: Date
  updatedAt: Date
  isEdited: boolean
  
  // Author
  authorId: string
  author: User
  
  // Engagement Counters
  likesCount: number
  commentsCount: number
  sharesCount: number
  viewsCount: number
  
  // Privacy & Settings
  isPublic: boolean
  allowComments: boolean
  isPinned: boolean
  
  // User interactions
  isLiked?: boolean
  isShared?: boolean
  isSaved?: boolean
}

export interface CreatePostData {
  content: string
  imageUrls?: string[]
  videoUrl?: string
  location?: string
  isPublic?: boolean
  allowComments?: boolean
}

export interface UpdatePostData {
  content?: string
  location?: string
  allowComments?: boolean
  isPinned?: boolean
}

// ========================================
// ENGAGEMENT TYPES
// ========================================

export interface Like {
  id: string
  userId: string
  postId: string
  user: User
  createdAt: Date
}

export interface Comment {
  id: string
  content: string
  imageUrl?: string
  
  userId: string
  postId: string
  parentId?: string
  
  user: User
  replies?: Comment[]
  likesCount: number
  
  createdAt: Date
  updatedAt: Date
}

export interface Share {
  id: string
  userId: string
  postId: string
  caption?: string
  
  user: User
  post: Post
  createdAt: Date
}

// ========================================
// FOLLOW SYSTEM TYPES
// ========================================

export interface Follow {
  id: string
  followerId: string
  followingId: string
  
  follower: User
  following: User
  createdAt: Date
}

export interface FollowStats {
  followersCount: number
  followingCount: number
  isFollowing: boolean
  isFollowedBy: boolean
}

// ========================================
// ORTAK SYSTEM TYPES (Unique to Ortakya)
// ========================================

export interface OrtakRequest {
  id: string
  requesterId: string
  receiverId: string
  message?: string
  status: OrtakStatus
  
  requester: User
  receiver: User
  
  createdAt: Date
  respondedAt?: Date
}

export interface Ortakship {
  id: string
  userId1: string
  userId2: string
  
  user1: User
  user2: User
  createdAt: Date
}

export enum OrtakStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
  CANCELLED = 'CANCELLED'
}

export interface OrtakStats {
  ortaksCount: number
  pendingRequestsCount: number
  sentRequestsCount: number
}

// ========================================
// HASHTAG TYPES
// ========================================

export interface Hashtag {
  id: string
  name: string
  count: number
  trending: boolean
  createdAt: Date
  updatedAt: Date
}

export interface HashtagPost {
  id: string
  hashtagId: string
  postId: string
  hashtag: Hashtag
  post: Post
}

// ========================================
// CHAT SYSTEM TYPES
// ========================================

export interface ChatRoom {
  id: string
  name?: string
  description?: string
  isGroup: boolean
  avatar?: string
  
  members: ChatRoomMember[]
  messages?: Message[]
  lastMessage?: Message
  unreadCount?: number
  
  createdAt: Date
  updatedAt: Date
}

export interface ChatRoomMember {
  id: string
  userId: string
  chatRoomId: string
  role: ChatRole
  
  user: User
  joinedAt: Date
  lastSeen: Date
}

export interface Message {
  id: string
  content?: string
  imageUrl?: string
  fileUrl?: string
  messageType: MessageType
  
  senderId: string
  receiverId?: string
  chatRoomId?: string
  
  sender: User
  receiver?: User
  
  isRead: boolean
  readAt?: Date
  
  createdAt: Date
  updatedAt: Date
}

export enum ChatRole {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  MEMBER = 'MEMBER'
}

export enum MessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  FILE = 'FILE',
  AUDIO = 'AUDIO',
  VIDEO = 'VIDEO'
}

// ========================================
// NOTIFICATION TYPES
// ========================================

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  content: string
  data?: any
  
  isRead: boolean
  readAt?: Date
  createdAt: Date
}

export enum NotificationType {
  LIKE = 'LIKE',
  COMMENT = 'COMMENT',
  FOLLOW = 'FOLLOW',
  ORTAK_REQUEST = 'ORTAK_REQUEST',
  ORTAK_ACCEPTED = 'ORTAK_ACCEPTED',
  MESSAGE = 'MESSAGE',
  MENTION = 'MENTION',
  SYSTEM = 'SYSTEM'
}

// ========================================
// API RESPONSE TYPES
// ========================================

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T = any> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface ApiError {
  message: string
  code: string
  field?: string
}

// ========================================
// AUTH TYPES
// ========================================

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  username: string
  name: string
  password: string
  confirmPassword: string
}

export interface AuthUser {
  id: string
  email: string
  username: string
  name: string
  avatar?: string
  verified: boolean
  isOnline: boolean
}

export interface AuthSession {
  user: AuthUser
  accessToken: string
  refreshToken: string
  expiresAt: Date
}

// ========================================
// FORM TYPES
// ========================================

export interface PostFormData {
  content: string
  images: File[]
  location?: string
  isPublic: boolean
  allowComments: boolean
}

export interface ProfileFormData {
  name: string
  bio?: string
  location?: string
  website?: string
  birthDate?: Date
}

export interface SettingsFormData {
  profileVisibility: Visibility
  postsVisibility: Visibility
  allowDirectMessages: boolean
  allowOrtakRequests: boolean
  emailNotifications: boolean
  pushNotifications: boolean
  theme: Theme
  language: string
}

// ========================================
// SOCKET.IO TYPES
// ========================================

export interface SocketEvents {
  // Connection events
  connect: () => void
  disconnect: () => void
  
  // User events
  userOnline: (userId: string) => void
  userOffline: (userId: string) => void
  
  // Post events
  newPost: (post: Post) => void
  postLiked: (data: { postId: string, userId: string }) => void
  postCommented: (data: { postId: string, comment: Comment }) => void
  
  // Message events
  newMessage: (message: Message) => void
  messageRead: (data: { messageId: string, readAt: Date }) => void
  userTyping: (data: { chatRoomId: string, userId: string }) => void
  userStoppedTyping: (data: { chatRoomId: string, userId: string }) => void
  
  // Notification events
  newNotification: (notification: Notification) => void
  
  // Ortak events
  newOrtakRequest: (request: OrtakRequest) => void
  ortakRequestAccepted: (request: OrtakRequest) => void
}

// ========================================
// UTILITY TYPES
// ========================================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type RequireAtLeastOne<T> = {
  [K in keyof T]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<keyof T, K>>>
}[keyof T]

// ========================================
// COMPONENT PROP TYPES
// ========================================

export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface LoadingState {
  isLoading: boolean
  error?: string | null
}

export interface InfiniteScrollProps {
  hasNextPage: boolean
  fetchNextPage: () => void
  isFetchingNextPage: boolean
}

// ========================================
// SEARCH & FILTER TYPES
// ========================================

export interface SearchFilters {
  query?: string
  type?: 'users' | 'posts' | 'hashtags' | 'all'
  location?: string
  dateRange?: {
    from: Date
    to: Date
  }
  verified?: boolean
  sortBy?: 'relevance' | 'recent' | 'popular'
}

export interface UserSearchResult {
  users: User[]
  total: number
}

export interface PostSearchResult {
  posts: Post[]
  total: number
}

export interface HashtagSearchResult {
  hashtags: Hashtag[]
  total: number
}

export interface SearchResults {
  users: User[]
  posts: Post[]
  hashtags: Hashtag[]
  total: number
}