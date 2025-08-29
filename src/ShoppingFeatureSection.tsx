import { useState } from 'react'

const mockupSteps = [
  {
    title: 'Krok 1: Wybierz typ transakcji',
    description: 'Zacznij od określenia, czy dodajesz wydatek czy przychód. Interfejs został zaprojektowany tak, abyś mógł zrobić to jednym kliknięciem.',
    benefits: [
      'Intuicyjny podział: Wydatek / Przychód',
      'Kolorystyczne rozróżnienie przycisków',
      'Pełna integracja z limitem budżetu',
      'Szybki dostęp z głównego ekranu aplikacji'
    ],
    image: '/raz.png',
  },
  {
    title: 'Krok 2: Wybierz kategorię i kwotę',
    description: 'Wybierz odpowiednią kategorię z predefiniowanej listy i wpisz kwotę. System automatycznie podpowiada popularne kategorie.',
    benefits: [
      'Predefiniowane kategorie wydatków',
      'Inteligentne podpowiedzi',
      'Szybkie wprowadzanie kwoty',
      'Automatyczne formatowanie waluty'
    ],
    image: '/raz.png',
  },
  {
    title: 'Krok 3: Dodaj notatkę (opcjonalnie)',
    description: 'Możesz dodać opis transakcji, by później szybciej ją odnaleźć i lepiej zarządzać swoimi finansami.',
    benefits: [
      'Opcjonalne pole notatki',
      'Wyszukiwanie po opisie',
      'Lepsze kategoryzowanie wydatków',
      'Historia transakcji z kontekstem'
    ],
    image: '/raz.png',
  },
  {
    title: 'Krok 4: Zapisz i gotowe!',
    description: 'Zatwierdź transakcję jednym kliknięciem. Twój budżet zaktualizuje się automatycznie w czasie rzeczywistym.',
    benefits: [
      'Natychmiastowa aktualizacja budżetu',
      'Automatyczne obliczenia',
      'Powiadomienia o limitach',
      'Synchronizacja z chmurą'
    ],
    image: '/raz.png',
  },
]

export default function ShoppingFeatureSection({ isDarkMode }: { isDarkMode: boolean }) {
  const [showModal, setShowModal] = useState(false)
  const [step, setStep] = useState(0)

  const current = mockupSteps[step]

  const nextStep = () => setStep((prev) => (prev + 1) % mockupSteps.length)
  const prevStep = () => setStep((prev) => (prev - 1 + mockupSteps.length) % mockupSteps.length)

  return (
    <>
      {/* Trigger */}
      <div className="text-center mt-8">
        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
        >
          Zobacz przykład
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div
            className={`max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl relative ${
              isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'
            }`}
          >
            {/* Header */}
            <div
              className={`sticky top-0 p-6 border-b flex justify-between items-center z-20 ${
                isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
              }`}
            >
              <h2 className="text-2xl font-bold">
                Błyskawiczne dodawanie wydatków i przychodów
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-opacity-50 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col lg:flex-row items-center lg:items-start gap-12">
                             {/* Left Side - Text */}
               <div className="lg:w-1/2 w-full text-center lg:text-left">
                 <h3 className="text-xl font-semibold mb-4">{current.title}</h3>
                 <p className={`text-base leading-relaxed mb-6 ${
                   isDarkMode ? 'text-gray-300' : 'text-gray-700'
                 }`}>
                   {current.description}
                 </p>
                 
                 {/* Benefits List */}
                 <div className="space-y-3">
                   {current.benefits.map((benefit, index) => (
                     <div key={index} className="flex items-start space-x-3">
                       <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                         isDarkMode ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-600'
                       }`}>
                         ✓
                       </div>
                       <p className={`text-sm leading-relaxed ${
                         isDarkMode ? 'text-gray-300' : 'text-gray-700'
                       }`}>
                         {benefit}
                       </p>
                     </div>
                   ))}
                 </div>
               </div>

                             {/* Right Side - Image */}
               <div className="lg:w-1/2 w-full flex justify-center items-center relative">
                                   <img
                    src={current.image}
                    alt={current.title}
                    className="w-full max-w-[300px] h-auto"
                    style={{ imageRendering: 'auto' }}
                  />

                 {/* Navigation Arrows */}
                 <button
                   onClick={prevStep}
                   className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white p-2 rounded-full transition-all"
                 >
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                   </svg>
                 </button>

                 <button
                   onClick={nextStep}
                   className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white p-2 rounded-full transition-all"
                 >
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                   </svg>
                 </button>

                 {/* Step Counter */}
                 <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm px-3 py-1 rounded-full bg-black bg-opacity-60 text-white font-medium">
                   {step + 1} / {mockupSteps.length}
                 </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
