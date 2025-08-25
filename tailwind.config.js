/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Ortakya Ana Renk Paleti
        ortakya: {
          50: '#FFF4ED',   // En açık turuncu
          100: '#FFE6D5',  // Çok açık turuncu
          200: '#FFCCAA',  // Açık turuncu
          300: '#FFA574',  // Orta açık turuncu
          400: '#FF743C',  // Orta turuncu
          500: '#FF6B35',  // Ana turuncu renk
          600: '#E0471B',  // Koyu turuncu
          700: '#B8371B',  // Çok koyu turuncu
          800: '#95301E',  // En koyu turuncu
          900: '#792B1C',  // En koyu turuncu ton
        },
        
        // İkincil Renk Paleti (Lacivert)
        secondary: {
          50: '#EFF6FF',   // En açık mavi
          100: '#DBEAFE',  // Çok açık mavi
          200: '#BFDBFE',  // Açık mavi
          300: '#93C5FD',  // Orta açık mavi
          400: '#60A5FA',  // Orta mavi
          500: '#004E89',  // Ana lacivert renk
          600: '#003D6B',  // Koyu lacivert
          700: '#002C4D',  // Çok koyu lacivert
          800: '#001B2F',  // En koyu lacivert
          900: '#000A11',  // En koyu lacivert ton
        },

        // Vurgu Renkleri
        accent: {
          yellow: '#FFD23F',  // Sarı vurgu
          green: '#28A745',   // Yeşil (başarı)
          red: '#DC3545',     // Kırmızı (hata)
          orange: '#FFC107',  // Turuncu (uyarı)
          purple: '#6F42C1',  // Mor (premium)
          pink: '#E91E63',    // Pembe (özel)
        },

        // Gri Tonlar (Dark Mode için)
        gray: {
          50: '#F8F9FA',
          100: '#F1F3F4',
          200: '#E3E5E8',
          300: '#DADCE0',
          400: '#BDC1C6',
          500: '#9AA0A6',
          600: '#80868B',
          700: '#5F6368',
          800: '#3C4043',
          900: '#202124',
          950: '#171717',
        }
      },

      // Font Aileleri
      fontFamily: {
        sans: [
          'Inter',
          'SF Pro Display',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ],
        mono: [
          'JetBrains Mono',
          'SF Mono',
          'Consolas',
          'Liberation Mono',
          'Menlo',
          'Courier New',
          'monospace'
        ],
        display: [
          'Inter',
          'SF Pro Display',
          'system-ui',
          'sans-serif'
        ]
      },

      // Font Boyutları
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],      // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }],     // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],      // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],   // 36px
        '5xl': ['3rem', { lineHeight: '1' }],           // 48px
        '6xl': ['3.75rem', { lineHeight: '1' }],        // 60px
        '7xl': ['4.5rem', { lineHeight: '1' }],         // 72px
        '8xl': ['6rem', { lineHeight: '1' }],           // 96px
        '9xl': ['8rem', { lineHeight: '1' }],           // 128px
      },

      // Spacing (Boşluklar)
      spacing: {
        '18': '4.5rem',   // 72px
        '88': '22rem',    // 352px
        '128': '32rem',   // 512px
        '144': '36rem',   // 576px
      },

      // Border Radius
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',     // 2px
        'DEFAULT': '0.25rem', // 4px
        'md': '0.375rem',     // 6px
        'lg': '0.5rem',       // 8px
        'xl': '0.75rem',      // 12px
        '2xl': '1rem',        // 16px
        '3xl': '1.5rem',      // 24px
        'full': '9999px',
      },

      // Box Shadow
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        
        // Ortakya özel shadow'lar
        'ortakya': '0 4px 14px 0 rgb(255 107 53 / 0.15)',
        'ortakya-lg': '0 10px 25px -5px rgb(255 107 53 / 0.2)',
        'secondary': '0 4px 14px 0 rgb(0 78 137 / 0.15)',
      },

      // Animation
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-out': 'fadeOut 0.5s ease-in-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-up': 'slideInUp 0.3s ease-out',
        'slide-in-down': 'slideInDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'scale-out': 'scaleOut 0.2s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
      },

      // Keyframes
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        scaleOut: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.9)', opacity: '0' },
        },
      },

      // Responsive Breakpoints
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },

      // Z-Index Scale
      zIndex: {
        '1': '1',
        '10': '10',
        '20': '20',
        '30': '30',
        '40': '40',
        '50': '50',
        'auto': 'auto',
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
        'toast': '1080',
      },

      // Backdrop Blur
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
      },

      // Background Gradients
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'ortakya-gradient': 'linear-gradient(135deg, #FF6B35 0%, #FFD23F 100%)',
        'secondary-gradient': 'linear-gradient(135deg, #004E89 0%, #60A5FA 100%)',
        'dark-gradient': 'linear-gradient(135deg, #202124 0%, #3C4043 100%)',
      },

      // Typography
      typography: {
        DEFAULT: {
          css: {
            color: '#374151',
            maxWidth: 'none',
            a: {
              color: '#FF6B35',
              textDecoration: 'none',
              '&:hover': {
                color: '#E0471B',
                textDecoration: 'underline',
              },
            },
            'h1, h2, h3, h4, h5, h6': {
              color: '#111827',
            },
            strong: {
              color: '#111827',
            },
            code: {
              color: '#DC2626',
              backgroundColor: '#FEE2E2',
              padding: '0.25rem',
              borderRadius: '0.25rem',
              fontSize: '0.875em',
            },
            blockquote: {
              borderLeftColor: '#FF6B35',
              color: '#6B7280',
            },
          },
        },
        dark: {
          css: {
            color: '#D1D5DB',
            a: {
              color: '#FF6B35',
              '&:hover': {
                color: '#FFA574',
              },
            },
            'h1, h2, h3, h4, h5, h6': {
              color: '#F9FAFB',
            },
            strong: {
              color: '#F9FAFB',
            },
            code: {
              color: '#FCA5A5',
              backgroundColor: '#7F1D1D',
            },
            blockquote: {
              borderLeftColor: '#FF6B35',
              color: '#9CA3AF',
            },
          },
        },
      },
    },
  },
  plugins: [
    // Typography plugin (optional)
    // require('@tailwindcss/typography'),
    
    // Forms plugin (optional) 
    // require('@tailwindcss/forms'),
    
    // Aspect ratio plugin (optional)
    // require('@tailwindcss/aspect-ratio'),
  ],
}