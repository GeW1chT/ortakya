// src/app/page.tsx
// Ortakya Landing Page - Modal test ile

'use client'

import { Button } from '@/components/ui/Button'
import { Modal, useModal } from '@/components/ui/Modal'

export default function HomePage() {
  const { isOpen, openModal, closeModal } = useModal()

  return (
    <main className="min-h-screen bg-gradient-to-br from-ortakya-50 to-ortakya-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-ortakya-500 mb-6">
            Ortakya
          </h1>
          
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
            Gerçek bağlantılar burada başlar. Türkiye'nin en samimi sosyal platformuna hoş geldin! 🇹🇷
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" onClick={openModal}>
              🚀 Ortakya'ya Katıl
            </Button>
            
            <Button variant="outline" size="lg">
              📱 Uygulamayı İndir
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Ortak Sistemi
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sadece arkadaş değil, gerçek ortak ol! Birlikte projeler yap, hayaller kur.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🇹🇷</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Türkiye Odaklı
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Türk kültürüne özel tasarım. Mahalle mahalle, şehir şehir bağlan.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Hızlı & Güvenli
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Real-time mesajlaşma, güvenli paylaşım. Verileriniz güvende.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Test Modal */}
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        title="Ortakya'ya Hoş Geldin! 🎉"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Bu bir test modalıdır! Ortakya'nın ilk component'i başarıyla çalışıyor! 🚀
          </p>
          
          <div className="bg-ortakya-50 dark:bg-ortakya-900 p-4 rounded-lg">
            <h4 className="font-semibold text-ortakya-800 dark:text-ortakya-200 mb-2">
              Modal Özellikleri:
            </h4>
            <ul className="text-sm text-ortakya-700 dark:text-ortakya-300 space-y-1">
              <li>✅ Keyboard navigation (ESC to close)</li>
              <li>✅ Focus management</li> 
              <li>✅ Overlay click to close</li>
              <li>✅ Responsive design</li>
              <li>✅ Dark mode support</li>
              <li>✅ Smooth animations</li>
            </ul>
          </div>

          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={closeModal}>
              Kapat
            </Button>
            <Button onClick={closeModal}>
              Harika! 🎉
            </Button>
          </div>
        </div>
      </Modal>
    </main>
  )
}