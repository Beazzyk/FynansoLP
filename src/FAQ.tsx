import React, { useState } from 'react';

interface FAQProps {
  isDarkMode: boolean;
  onBack: () => void;
}

function FAQ({ isDarkMode, onBack }: FAQProps) {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqData = [
    {
      question: "Jak zacząć korzystać z Fynanso?",
      answer: "Pobierz aplikację, utwórz konto i dodaj swoje pierwsze transakcje. Możesz zacząć od dodania salda początkowego i kilku kategorii wydatków. Aplikacja automatycznie zacznie analizować Twoje wydatki i sugerować oszczędności."
    },
    {
      question: "Czy mogę używać Fynanso za darmo?",
      answer: "Tak! Fynanso oferuje darmowy plan z podstawowymi funkcjami. Możesz dodawać transakcje, kategorie, cele i budżety bez żadnych opłat. Plan Premium oferuje dodatkowe funkcje jak wspólny budżet rodzinny i zaawansowane analizy."
    },
    {
      question: "Jak działają cele finansowe?",
      answer: "Cele pozwalają Ci zaplanować oszczędności na konkretne cele (np. wakacje, nowy samochód). Ustaw kwotę docelową, termin i aplikacja będzie śledzić Twój postęp. Możesz dodawać wpłaty do celów i monitorować procent ukończenia."
    },
    {
      question: "Czy mogę zarządzać wspólnym budżetem z rodziną?",
      answer: "Tak! Plan Premium oferuje funkcję wspólnego budżetu rodzinnego. Możesz zaprosić członków rodziny, ustalić wspólne kategorie wydatków i monitorować finanse całej rodziny w jednym miejscu."
    },
    {
      question: "Jak działają operacje cykliczne?",
      answer: "Operacje cykliczne automatycznie dodają regularne wydatki (np. czynsz, abonamenty). Ustaw kwotę, częstotliwość (tygodniowo/miesięcznie/rocznie) i aplikacja będzie automatycznie dodawać te transakcje w odpowiednich terminach."
    },
    {
      question: "Jak śledzić subskrypcje?",
      answer: "Sekcja subskrypcji pomaga śledzić wszystkie płatności cykliczne. Dodaj swoje abonamenty (Netflix, Spotify, etc.), ustaw daty płatności i otrzymuj powiadomienia przed terminem. Aplikacja automatycznie wykrywa niektóre subskrypcje."
    },
    {
      question: "Czy moje dane są bezpieczne?",
      answer: "Tak! Fynanso używa Supabase - bezpiecznej platformy z szyfrowaniem end-to-end. Twoje dane są przechowywane lokalnie na urządzeniu i synchronizowane z chmurą. Możesz w każdej chwili wyeksportować lub usunąć swoje dane."
    },
    {
      question: "Jak działają limity kategorii?",
      answer: "Możesz ustawić miesięczne limity dla kategorii wydatków (np. 500 zł na jedzenie). Aplikacja będzie śledzić wydatki i powiadamiać Cię, gdy zbliżasz się do limitu. To pomaga kontrolować wydatki i trzymać się budżetu."
    },
    {
      question: "Czy mogę eksportować moje dane?",
      answer: "Tak! W ustawieniach znajdziesz opcję eksportu danych. Możesz wyeksportować wszystkie transakcje, kategorie, cele i budżety w formacie CSV. To przydatne do tworzenia kopii zapasowych lub analizy w Excel."
    },
    {
      question: "Jak działa AI w aplikacji?",
      answer: "AI w Fynanso analizuje Twoje wydatki i sugeruje oszczędności. Automatycznie wykrywa subskrypcje, identyfikuje wzorce wydatków i proponuje optymalizacje budżetu. Możesz też zadać pytania AI o swoje finanse w sekcji \"Pomoc\"."
    }
  ];

  return (
    <div className={`min-h-screen ${
      isDarkMode ? 'bg-slate-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {/* Header */}
      <header className={`py-6 border-b ${
        isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className={`p-2 rounded-lg hover:bg-opacity-50 transition-colors ${
                  isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">F</span>
                </div>
                <span className="text-xl font-bold">Fynanso</span>
              </div>
            </div>
            
            <button
              onClick={() => {
                const root = document.documentElement;
                if (isDarkMode) {
                  root.classList.remove('dark');
                } else {
                  root.classList.add('dark');
                }
              }}
              className={`p-2 rounded-lg hover:bg-opacity-50 transition-colors ${
                isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
              }`}
            >
              {isDarkMode ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* FAQ Content */}
      <main className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">
              Często zadawane pytania
            </h1>
            <p className={`text-xl max-w-2xl mx-auto ${
              isDarkMode ? 'text-purple-300' : 'text-purple-700'
            }`}>
              Odpowiedzi na najczęstsze pytania o Fynanso
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className={`border rounded-lg overflow-hidden ${
                isDarkMode ? 'border-slate-600' : 'border-gray-200'
              }`}>
                <button
                  onClick={() => toggleItem(index)}
                  className={`w-full px-8 py-6 text-left flex justify-between items-center hover:bg-opacity-50 transition-colors ${
                    isDarkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <span className={`text-lg font-semibold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>{faq.question}</span>
                  <svg
                    className={`w-6 h-6 transition-transform ${
                      isDarkMode ? 'text-purple-300' : 'text-purple-600'
                    } ${openItems.includes(index) ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openItems.includes(index) && (
                  <div className={`px-8 py-6 border-t ${
                    isDarkMode ? 'bg-slate-800 border-slate-600 text-purple-200' : 'bg-white border-gray-200 text-gray-700'
                  }`}>
                    <p className="text-lg leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`py-8 border-t ${
        isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
      }`}>
        <div className="container mx-auto px-4 text-center">
          <p className={`${
            isDarkMode ? 'text-purple-300' : 'text-purple-600'
          }`}>&copy; 2025 Fynanso. Wszystkie prawa zastrzeżone.</p>
        </div>
      </footer>
    </div>
  );
}

export default FAQ; 