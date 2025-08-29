import React, { useState, useEffect } from 'react';
import FAQ from './FAQ';
import ShoppingFeatureSection from './ShoppingFeatureSection';

// Komponent animowanego licznika
interface AnimatedCounterProps {
  value: number;
  duration: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

function AnimatedCounter({ value, duration, className, prefix = '', suffix = '' }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const startValue = 0;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function dla płynnej animacji
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (value - startValue) * easeOutQuart);
      
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  return (
    <span className={className}>
      {prefix}{displayValue.toLocaleString('pl-PL')}{suffix}
    </span>
  );
}

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [realStats, setRealStats] = useState({
    users: '2.5K+',
    transactions: '45K+',
    availability: '98.5%',
    support: '24/7'
  });
  const [currentPage, setCurrentPage] = useState<'home' | 'faq'>('home');
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showCookiesModal, setShowCookiesModal] = useState(false);
  const [mockupIndex, setMockupIndex] = useState(0);
  const [mockupFade, setMockupFade] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Auto-change mockup image co 4 sekundy
  useEffect(() => {
    const timer = setInterval(() => {
      setMockupFade(true);
      setTimeout(() => {
        setMockupIndex(prev => (prev + 1) % 4);
        setMockupFade(false);
      }, 300);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleNavigation = (page: 'home' | 'faq') => {
    setCurrentPage(page);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!privacyAccepted) {
      setSubmitStatus({ type: 'error', message: 'Musisz zaakceptować politykę prywatności przed wysłaniem wiadomości.' });
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      console.log('Wysyłanie wiadomości:', contactForm);
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      });

      console.log('Response status:', response.status);
      const result = await response.json();
      console.log('Response result:', result);

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Wiadomość wysłana pomyślnie!' });
        setContactForm({ name: '', email: '', subject: '', message: '' });
        setPrivacyAccepted(false); // Reset checkbox
      } else {
        setSubmitStatus({ type: 'error', message: result.error || 'Błąd wysyłania wiadomości' });
      }
    } catch (error) {
      console.error('Błąd połączenia:', error);
      setSubmitStatus({ type: 'error', message: 'Błąd połączenia. Spróbuj ponownie.' });
    }

    setIsSubmitting(false);
    
    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  const storyFeatures = [
    {
      id: 'shopping',
      time: 'Zakupy',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
      title: 'Błyskawiczne dodawanie wydatków i przychodów',
      story: 'Wracasz ze sklepu – jednym kliknięciem dodajesz wydatek, wybierasz kategorię "Jedzenie" i widzisz, jak Twój budżet się zmienia w czasie rzeczywistym. Operacje cykliczne automatycznie dodają stałe wydatki.',
      benefit: 'Koniec z zapominaniem o wydatkach',
      features: ['Dodawanie w 3 sekundy', 'Automatyczne kategoryzowanie', 'Operacje cykliczne', 'Powiadomienia o limitach'],
      mockup: 'https://imgur.com/mAAOAus'
    },
    {
      id: 'analysis',
      time: 'Analiza',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>,
      title: 'Inteligentne analizy i prognozy',
      story: 'Wieczorem sprawdzasz swoje wydatki. AI wykrywa wzorce w Twoich wydatkach i sugeruje, gdzie możesz oszczędzić. Automatycznie wykrywa subskrypcje i prognozuje przyszłe wydatki.',
      benefit: 'Poznaj swoje nawyki finansowe i oszczędzaj więcej',
      features: ['Personalne rekomendacje AI', 'Automatyczne wykrywanie subskrypcji', 'Prognozy wydatków'],
      mockup: 'https://imgur.com/UKF0hCF'
    },
    {
      id: 'family',
      time: 'Rodzina',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
      title: 'Wspólne finanse bez konfliktów',
      story: 'Ty i partner zarządzacie budżetem razem. Każdy widzi wydatki drugiej osoby, ale bez osądzania – tylko współpraca. Dzięki przejrzystości finansowej łatwiej planować wspólne cele, unikać nieporozumień i budować wzajemne zaufanie w relacji.',
      benefit: 'Harmonia finansowa w związku i rodzinie',
      features: ['Wspólny budżet domowy', 'Przejrzyste wydatki', 'Ustalanie limitów razem'],
      mockup: 'https://imgur.com/mAAOAus'
    },
    {
      id: 'goals',
      time: 'Cele',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
      title: 'Realizuj swoje marzenia',
      story: 'Planowanie wakacji? Fynanso motywuje Cię krok po kroku do realizacji celu! Ustaw cel „Wakacje – 3000 zł" i obserwuj postępy. Aplikacja przypomina o regularnych wpłatach, pokazuje szacunkowy czas osiągnięcia celu i pomaga utrzymać motywację do oszczędzania.',
      benefit: 'Twoje marzenia stają się osiągalne dzięki systematycznemu oszczędzaniu',
      features: ['Wizualne śledzenie postępów', 'Prognozy AI', 'Nielimitowane cele (Premium)'],
      mockup: 'https://imgur.com/UKF0hCF'
    }
  ];

  const screenshots = [
    {
      id: 'mobile',
      title: 'Wersja mobilna',
      description: 'Intuicyjny interfejs mobilny z szybkim dodawaniem transakcji',
      thumbnail: 'https://imgur.com/UKF0hCF',
      fullImage: 'https://imgur.com/UKF0hCF',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
    },
    {
      id: 'analysis',
      title: 'Analiza wydatków',
      description: 'Szczegółowe wykresy i analizy twoich nawyków finansowych',
      thumbnail: 'https://imgur.com/mAAOAus',
      fullImage: 'https://imgur.com/mAAOAus',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>
    },
    {
      id: 'goals',
      title: 'Cele finansowe',
      description: 'Śledź postępy w osiąganiu swoich celów finansowych',
      thumbnail: 'https://imgur.com/UKF0hCF',
      fullImage: 'https://imgur.com/UKF0hCF',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
    },
    {
      id: 'budgeting',
      title: 'Budżetowanie',
      description: 'Ustaw limity i kontroluj wydatki w każdej kategorii',
      thumbnail: 'https://imgur.com/mAAOAus',
      fullImage: 'https://imgur.com/mAAOAus',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>
    }
  ];

  const stats = [
    { number: '2.5K+', label: 'Aktywnych użytkowników' },
    { number: '45K+', label: 'Transakcji miesięcznie' },
    { number: '98.5%', label: 'Dostępność aplikacji' },
    { number: '24/7', label: 'Wsparcie techniczne' }
  ];

  const pricingPlans = [
    {
      name: 'Darmowa próba',
      price: '0 zł',
      period: '/14 dni',
      description: 'Wypróbuj wszystkie funkcje podstawowe przez 14 dni za darmo',
      features: [
        'Pełny dostęp do wersji podstawowej',
        'Dodawanie wydatków i przychodów',
        'Kategorie wydatków (max. 3 własne)',
        'Budżetowanie i limity',
        'Proste cele finansowe (1 aktywny cel)',
        'Raporty miesięczne',
        'Saldo i bilans',
        'Operacje cykliczne (max. 3)',
        'Powiadomienia push',
        'Notatki tekstowe do transakcji',
        'Tryb mobilny i desktopowy',
        'Eksport danych (CSV, 1x/miesiąc)',
        'Tryb gościa/demonstracyjny',
        'Bez zobowiązań - anuluj w każdej chwili'
      ],
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
      popular: false,
      trial: true
    },
    {
      name: 'Podstawowa',
      price: '9,99 zł',
      period: '/mies.',
      description: 'Idealna dla singli i par, którzy chcą kontrolować swój budżet',
      features: [
        'Dodawanie wydatków i przychodów',
        'Kategorie wydatków (max. 3 własne)',
        'Budżetowanie i limity',
        'Proste cele finansowe (1 aktywny cel)',
        'Raporty miesięczne',
        'Saldo i bilans',
        'Operacje cykliczne (max. 3)',
        'Powiadomienia push',
        'Notatki tekstowe do transakcji',
        'Tryb mobilny i desktopowy',
        'Eksport danych (CSV, 1x/miesiąc)',
        'Tryb gościa/demonstracyjny'
      ],
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
      popular: false,
      trial: false
    },
    {
      name: 'Premium',
      price: '19,99 zł',
      period: '/mies.',
      description: 'Dla rodzin i osób chcących maksymalnej wygody i analityki',
      features: [
        'Wszystko z wersji podstawowej',
        'Nielimitowane własne kategorie',
        'Nielimitowane cele finansowe',
        'Zaawansowane raporty i analizy',
        'Wspólny budżet dla rodziny',
        'Automatyczne rozpoznawanie kategorii (AI)',
        'Nielimitowane operacje cykliczne',
        'Załączniki do transakcji (zdjęcia, PDF)',
        'Nielimitowany eksport danych',
        'Personalizacja motywu',
        'Wsparcie premium',
        'Powiadomienia e-mail/SMS',
        'Multi-device',
        'Backup danych w chmurze',
        'Wczesny dostęp do nowych funkcji',
        'Integracja z kalendarzem',
        'Analiza wydatków w podziale na osoby'
      ],
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-600"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
      popular: true,
      trial: false
    }
  ];

  const fetchRealStats = async () => {
    try {
      console.log('=== Pobieranie rzeczywistych statystyk ===');
      
      // Próba 1: Pobieranie wszystkich danych z profiles
      let userCount = 0;
      try {
        const usersResponse = await fetch('https://pcwglkclynvczlvgzzrm.supabase.co/rest/v1/profiles?select=*', {
          headers: {
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY',
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY',
          }
        });
        
        console.log('Profiles response status:', usersResponse.status);
        
        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          console.log('Profiles data:', usersData);
          console.log('Profiles data length:', usersData.length);
          console.log('Profiles data type:', typeof usersData);
          
          if (Array.isArray(usersData)) {
            userCount = usersData.length;
            console.log('User count from profiles array length:', userCount);
          } else if (usersData && typeof usersData === 'object' && usersData.count !== undefined) {
            userCount = usersData.count;
            console.log('User count from profiles count property:', userCount);
          }
        }
      } catch (error) {
        console.log('Profiles nie działa:', error);
      }
      
      // Próba 2: Jeśli profiles jest puste, sprawdź auth.users
      if (userCount === 0) {
        try {
          console.log('Profiles jest puste, sprawdzam auth.users...');
          const authUsersResponse = await fetch('https://pcwglkclynvczlvgzzrm.supabase.co/rest/v1/auth/users?select=*', {
            headers: {
              'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY',
              'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY',
            }
          });
          
          console.log('Auth users response status:', authUsersResponse.status);
          
          if (authUsersResponse.ok) {
            const authUsersData = await authUsersResponse.json();
            console.log('Auth users data:', authUsersData);
            console.log('Auth users data length:', authUsersData.length);
            
            if (Array.isArray(authUsersData)) {
              userCount = authUsersData.length;
              console.log('User count from auth.users array length:', userCount);
            }
          } else {
            console.log('Auth users response not ok:', authUsersResponse.status, authUsersResponse.statusText);
          }
        } catch (error) {
          console.log('Auth users nie działa:', error);
        }
      }
      


      // Pobieranie liczby transakcji z ostatniego miesiąca (to działa)
      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      
      const transactionsResponse = await fetch(`https://pcwglkclynvczlvgzzrm.supabase.co/rest/v1/transactions?select=*&created_at=gte.${lastMonth.toISOString()}`, {
        headers: {
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY',
        }
      });

      console.log('Transactions response status:', transactionsResponse.status);
      
      let transactionCount = 0;
      if (transactionsResponse.ok) {
        const transactionsData = await transactionsResponse.json();
        console.log('Transactions data length:', transactionsData.length);
        transactionCount = Array.isArray(transactionsData) ? transactionsData.length : 0;
      } else {
        console.log('Transactions response not ok:', transactionsResponse.status, transactionsResponse.statusText);
      }
      
      console.log('Final user count:', userCount);
      console.log('Final transaction count:', transactionCount);
      
      setRealStats({
        users: userCount > 1000 ? `${(userCount / 1000).toFixed(1)}K+` : `${userCount}+`,
        transactions: transactionCount > 1000 ? `${(transactionCount / 1000).toFixed(1)}K+` : `${transactionCount}+`,
        availability: '98.5%',
        support: '24/7'
      });
      
      console.log('Updated real stats:', {
        users: userCount > 1000 ? `${(userCount / 1000).toFixed(1)}K+` : `${userCount}+`,
        transactions: transactionCount > 1000 ? `${(transactionCount / 1000).toFixed(1)}K+` : `${transactionCount}+`,
      });
      
    } catch (error) {
      console.error('Błąd pobierania statystyk:', error);
      console.error('Error details:', error instanceof Error ? error.message : 'Unknown error');
      // Zostawiamy domyślne wartości w przypadku błędu
    }
  };

  useEffect(() => {
    fetchRealStats();
  }, []);

  if (currentPage === 'faq') {
    return <FAQ isDarkMode={isDarkMode} onBack={() => handleNavigation('home')} />;
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDarkMode ? 'bg-slate-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {/* Screenshot Modal */}
      {selectedScreenshot && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedScreenshot(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <span className="text-2xl">✕</span>
            </button>
            <img
              src={screenshots.find(s => s.id === selectedScreenshot)?.fullImage}
              alt="Screenshot"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-sm ${
        isDarkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/80 border-gray-200'
      } border-b transition-all duration-300`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-200"
              >
                <span className="text-white font-bold text-lg">F</span>
              </button>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-xl font-bold hover:text-purple-600 transition-colors duration-200"
              >
                Fynanso
              </button>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-purple-600 transition-colors">Funkcje</a>
              <a href="#screenshots" className="hover:text-purple-600 transition-colors">Zrzuty ekranu</a>
              <a href="#pricing" className="hover:text-purple-600 transition-colors">Cennik</a>
              <a href="#contact" className="hover:text-purple-600 transition-colors">Kontakt</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  isDarkMode 
                    ? 'hover:bg-slate-700 text-yellow-400' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                {isDarkMode ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"/>
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </button>
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                Pobierz aplikację
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-purple-600">Proste finanse.</span>
                <br />
                Lepsze życie.
              </h1>
              <p className={`text-xl leading-relaxed ${
                isDarkMode ? 'text-purple-300' : 'text-purple-700'
              }`}>
                Nowoczesna, intuicyjna aplikacja do zarządzania domowym budżetem. 
                Maksimum prostoty, zero finansowego żargonu, 100% codziennej użyteczności.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5,3 19,12 5,21"/>
                </svg>
                <span>Wypróbuj za darmo</span>
              </button>
            </div>


          </div>

          <div className="relative">
            <div className="relative z-10">
              <div className={`rounded-2xl p-8 shadow-2xl ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">Twoje saldo</h3>
                    <AnimatedCounter 
                      value={3247} 
                      duration={3000} 
                      className="text-3xl font-bold text-green-500"
                      prefix="+"
                      suffix=" zł"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`p-4 rounded-xl ${
                      isDarkMode ? 'bg-slate-700' : 'bg-gray-50'
                    }`}>
                      <p className={`text-sm ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-600'
                      }`}>Przychody</p>
                      <AnimatedCounter 
                        value={4850} 
                        duration={3000} 
                        className="text-xl font-bold text-green-500"
                        prefix="+"
                        suffix=" zł"
                      />
                    </div>
                    <div className={`p-4 rounded-xl ${
                      isDarkMode ? 'bg-slate-700' : 'bg-gray-50'
                    }`}>
                      <p className={`text-sm ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-600'
                      }`}>Wydatki</p>
                      <AnimatedCounter 
                        value={1603} 
                        duration={3000} 
                        className="text-xl font-bold text-red-500"
                        prefix="-"
                        suffix=" zł"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Jedzenie</span>
                      <span className={`text-sm ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-600'
                      }`}>580/700 zł</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full transition-all duration-1000" style={{ width: '83%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Transport</span>
                      <span className={`text-sm ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-600'
                      }`}>520/650 zł</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000" style={{ width: '80%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Podróże</span>
                      <span className={`text-sm ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-600'
                      }`}>503/650 zł</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full transition-all duration-1000" style={{ width: '77%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Rozrywka</span>
                      <span className={`text-sm ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-600'
                      }`}>90/200 zł</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                      <div className="bg-pink-500 h-2 rounded-full transition-all duration-1000" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-20 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 ${
        isDarkMode ? 'bg-slate-800' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-4xl font-bold mb-2 ${
                  isDarkMode ? 'text-purple-400' : 'text-purple-600'
                }`}>
                  {index === 0 ? realStats.users : 
                   index === 1 ? realStats.transactions :
                   index === 2 ? realStats.availability :
                   realStats.support}
                </div>
                <div className={`text-sm ${
                  isDarkMode ? 'text-purple-300' : 'text-purple-700'
                }`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story-based Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Twój dzień z <span className="text-purple-600">Fynanso</span>
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${
            isDarkMode ? 'text-purple-300' : 'text-purple-700'
          }`}>
            Od porannej kawy po wieczorne oszczędzanie – zobacz, jak Fynanso wspiera Cię na każdym kroku
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {storyFeatures.map(feature => (
            <div key={feature.id} className={`rounded-2xl shadow-lg p-6 transition-all duration-300 ${
              isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <div className="flex items-start space-x-4 mb-4">
  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white">
    <div className="w-6 h-6 flex items-center justify-center">
      {feature.icon}
    </div>
  </div>
  <div>
    <p className="text-sm text-purple-500 font-semibold">{feature.time}</p>
    <h3 className="text-lg font-bold">{feature.title}</h3>
  </div>
</div>

              <p className={`text-sm mb-4 ${
                isDarkMode ? 'text-purple-200' : 'text-purple-800'
              }`}>
                {feature.story}
              </p>
              <div className="mb-4">
                <p className={`text-sm italic font-medium ${
                  isDarkMode ? 'text-purple-300' : 'text-purple-700'
                }`}>
                  💡 {feature.benefit}
                </p>
              </div>
              <ul className="space-y-2 text-sm">
                {feature.features.map((f, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="text-green-500">✅</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {/* Optional: thumbnail or mockup on click */}
              {feature.id === 'shopping' ? (
                <ShoppingFeatureSection isDarkMode={isDarkMode} />
              ) : (
                <div className="mt-6 flex justify-center">
                  <button 
                    onClick={() => setSelectedScreenshot(feature.id)}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 flex items-center space-x-2"
                  >
                    <span>Zobacz przykład</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12,5 19,12 12,19"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots Section */}
      <section id="screenshots" className={`py-20 ${
        isDarkMode ? 'bg-slate-800' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Poznaj <span className="text-purple-600">Fynanso</span> w działaniu
            </h2>
            <p className={`text-xl ${
              isDarkMode ? 'text-purple-300' : 'text-purple-700'
            }`}>
              Nowoczesny interfejs dostępny na wszystkich urządzeniach
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {screenshots.map((screenshot) => (
              <div key={screenshot.id} className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl">{screenshot.icon}</span>
                  <h3 className="text-lg font-semibold">{screenshot.title}</h3>
                </div>
                
                <div 
                  className="relative cursor-pointer group overflow-hidden rounded-xl"
                  onClick={() => setSelectedScreenshot(screenshot.id)}
                >
                  <img
                    src={screenshot.thumbnail}
                    alt={screenshot.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium">
                        Kliknij aby powiększyć
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className={`text-sm ${
                  isDarkMode ? 'text-purple-300' : 'text-purple-600'
                }`}>
                  {screenshot.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Wybierz <span className="text-purple-600">plan</span> dla siebie
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${
            isDarkMode ? 'text-purple-300' : 'text-purple-700'
          }`}>
            Proste i przejrzyste ceny. Bez ukrytych kosztów, bez zobowiązań.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div key={index} className={`relative p-8 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
              plan.trial
                ? 'border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
                : plan.popular 
                ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20' 
                : isDarkMode 
                  ? 'border-slate-700 bg-slate-800' 
                  : 'border-gray-200 bg-white'
            }`}>
              {plan.trial && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Wypróbuj za darmo
                  </div>
                </div>
              )}
              {plan.popular && !plan.trial && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Najpopularniejszy
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl ${
                  plan.trial
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                    : plan.popular 
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
                    : isDarkMode 
                      ? 'bg-slate-700 text-purple-400' 
                      : 'bg-purple-100 text-purple-600'
                }`}>
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className={`text-4xl font-bold ${
                    plan.trial ? 'text-green-600' : 'text-purple-600'
                  }`}>{plan.price}</span>
                  <span className={`text-lg ${
                    plan.trial 
                      ? isDarkMode ? 'text-green-300' : 'text-green-600'
                      : isDarkMode ? 'text-purple-300' : 'text-purple-600'
                  }`}> {plan.period}</span>
                </div>
                <p className={`${
                  plan.trial
                    ? isDarkMode ? 'text-green-300' : 'text-green-600'
                    : isDarkMode ? 'text-purple-300' : 'text-purple-600'
                }`}>{plan.description}</p>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <span className="text-green-500 text-lg mt-0.5">✅</span>
                    <span className={`text-sm ${
                      isDarkMode ? 'text-purple-200' : 'text-purple-700'
                    }`}>{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 ${
                plan.trial
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                  : plan.popular 
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600' 
                  : isDarkMode 
                    ? 'bg-slate-700 text-white hover:bg-slate-600' 
                    : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
              }`}>
                {plan.trial ? 'Rozpocznij darmową próbę' : `Wybierz plan ${plan.name}`}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className={`text-sm ${
            isDarkMode ? 'text-purple-300' : 'text-purple-600'
          }`}>
            Wszystkie plany zawierają 14-dniowy okres próbny. Anuluj w każdej chwili.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${
        isDarkMode ? 'bg-slate-800' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Skontaktuj się z <span className="text-purple-600">nami</span>
            </h2>
            <p className={`text-xl ${
              isDarkMode ? 'text-purple-300' : 'text-purple-700'
            }`}>
              Masz pytania? Chętnie pomożemy!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Informacje kontaktowe</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-sm opacity-80">kontakt@fynanso.pl</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <div>
                      <p className="font-semibold">Telefon</p>
                      <p className="text-sm opacity-80">+48 123 456 789</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <div>
                      <p className="font-semibold">Adres</p>
                      <p className="text-sm opacity-80">ul. Finansowa 123, 00-001 Warszawa</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-xl ${
                isDarkMode ? 'bg-slate-700' : 'bg-purple-50'
              }`}>
                <h4 className="font-semibold mb-2 text-purple-600">Godziny pracy</h4>
                <div className={`text-sm space-y-1 ${
                  isDarkMode ? 'text-purple-300' : 'text-purple-700'
                }`}>
                  <p>Poniedziałek - Piątek: 9:00 - 18:00</p>
                  <p>Sobota: 10:00 - 14:00</p>
                  <p>Niedziela: Zamknięte</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`p-8 rounded-2xl ${
              isDarkMode ? 'bg-slate-700' : 'bg-gray-50'
            }`}>
              {submitStatus && (
                <div className={`text-center py-12 ${
                  submitStatus.type === 'success' ? 'text-purple-600' : 'text-red-500'
                }`}>
                  {submitStatus.type === 'success' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="15" y1="9" x2="9" y2="15"/>
                      <line x1="9" y1="9" x2="15" y2="15"/>
                    </svg>
                  )}
                  <h3 className="text-2xl font-bold mb-2">{submitStatus.message}</h3>
                  <p className={`${
                    isDarkMode ? 'text-purple-300' : 'text-purple-600'
                  }`}>
                    {submitStatus.type === 'success' ? 'Dziękujemy za kontakt. Odpowiemy w ciągu 24 godzin.' : submitStatus.message}
                  </p>
                </div>
              )}
              {!submitStatus && (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Imię i nazwisko</label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${
                          isDarkMode 
                            ? 'bg-slate-800 border-slate-600 text-white' 
                            : 'bg-white border-gray-300 text-gray-900'
                        } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                        placeholder="Jan Kowalski"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${
                          isDarkMode 
                            ? 'bg-slate-800 border-slate-600 text-white' 
                            : 'bg-white border-gray-300 text-gray-900'
                        } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                        placeholder="jan@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Temat</label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-slate-800 border-slate-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                      placeholder="Pytanie o aplikację"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Wiadomość</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      required
                      rows={5}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-slate-800 border-slate-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      } focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none`}
                      placeholder="Opisz swoje pytanie lub sugestię..."
                    />
                  </div>
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="privacy-accept"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                    />
                    <label htmlFor="privacy-accept" className={`text-sm ${
                      isDarkMode ? 'text-purple-300' : 'text-gray-700'
                    }`}>
                      Akceptuję{' '}
                      <button
                        type="button"
                        onClick={() => setShowPrivacyModal(true)}
                        className="text-purple-600 hover:text-purple-700 underline"
                      >
                        politykę prywatności
                      </button>
                      {' '}i{' '}
                      <button
                        type="button"
                        onClick={() => setShowCookiesModal(true)}
                        className="text-purple-600 hover:text-purple-700 underline"
                      >
                        politykę cookies
                      </button>
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || !privacyAccepted}
                    className={`w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2 ${
                      (isSubmitting || !privacyAccepted) ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13"/>
                      <polygon points="22,2 15,9 11,13 2,22 2,22 11,13 15,9 22,2"/>
                    </svg>
                    <span>{isSubmitting ? 'Wysyłanie...' : 'Wyślij wiadomość'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>



      {/* Call to Action Section */}
      <section className={`py-20 ${
        isDarkMode ? 'bg-slate-900' : 'bg-gray-100'
      }`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Zacznij kontrolować swoje finanse już dziś
          </h2>
          <p className={`text-xl mb-8 max-w-2xl mx-auto ${
            isDarkMode ? 'text-purple-300' : 'text-purple-700'
          }`}>
            Dołącz do tysięcy użytkowników, którzy już oszczędzają z Fynanso
          </p>
          <div className="text-center">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2 mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>Pobierz aplikację</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-16 ${
        isDarkMode ? 'bg-slate-800 border-t border-slate-700' : 'bg-white border-t border-gray-200'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-200"
                >
                  <span className="text-white font-bold text-lg">F</span>
                </button>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-xl font-bold hover:text-purple-600 transition-colors duration-200"
                >
                  Fynanso
                </button>
              </div>
              <p className={`${
                isDarkMode ? 'text-purple-300' : 'text-purple-600'
              }`}>
                Proste finanse. Lepsze życie.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Produkt</h4>
              <ul className={`space-y-2 ${
                isDarkMode ? 'text-purple-300' : 'text-purple-600'
              }`}>
                <li><a href="#features" className="hover:text-purple-600 transition-colors">Funkcje</a></li>
                <li><a href="#pricing" className="hover:text-purple-600 transition-colors">Cennik</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Firma</h4>
              <ul className={`space-y-2 ${
                isDarkMode ? 'text-purple-300' : 'text-purple-600'
              }`}>
                <li><a href="#about" className="hover:text-purple-600 transition-colors">O produkcie</a></li>
                <li><a href="#contact" className="hover:text-purple-600 transition-colors">Kontakt</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Wsparcie</h4>
              <ul className={`space-y-2 ${
                isDarkMode ? 'text-purple-300' : 'text-purple-600'
              }`}>
                <li><button onClick={() => handleNavigation('faq')} className="hover:text-purple-600 transition-colors">FAQ</button></li>
                <li><a href="#contact" className="hover:text-purple-600 transition-colors">Informacje kontaktowe</a></li>
              </ul>
            </div>
          </div>
          
          <div className={`border-t pt-8 ${
            isDarkMode ? 'border-slate-700' : 'border-gray-200'
          }`}>
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className={`${
                isDarkMode ? 'text-purple-300' : 'text-purple-600'
              }`}>&copy; 2025 Fynanso. Wszystkie prawa zastrzeżone.</p>
              
              <div className="flex space-x-6">
                <button onClick={() => setShowPrivacyModal(true)} className={`hover:text-purple-600 transition-colors text-sm ${
                  isDarkMode ? 'text-purple-300' : 'text-purple-600'
                }`}>Polityka prywatności</button>
                <button onClick={() => setShowCookiesModal(true)} className={`hover:text-purple-600 transition-colors text-sm ${
                  isDarkMode ? 'text-purple-300' : 'text-purple-600'
                }`}>Cookies</button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${
            isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'
          }`}>
            <div className={`sticky top-0 p-6 border-b flex justify-between items-center ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className="text-2xl font-bold">Polityka Prywatności</h2>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className={`p-2 rounded-lg hover:bg-opacity-50 transition-colors ${
                  isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="text-sm leading-relaxed space-y-4">
                <p className="text-lg font-semibold">Polityka prywatności Fynanso</p>
                <p className="text-sm text-gray-500">Ostatnia aktualizacja: 3 sierpnia 2025</p>

                <p>Niniejsza Polityka prywatności opisuje zasady gromadzenia, wykorzystywania i ujawniania Twoich danych podczas korzystania z Serwisu oraz informuje o Twoich prawach i sposobach ich ochrony.</p>

                <p>Korzystamy z Twoich danych osobowych, aby świadczyć i ulepszać Serwis. Korzystając z Serwisu, wyrażasz zgodę na przetwarzanie danych zgodnie z tą Polityką prywatności.</p>

                <h3 className="text-lg font-semibold mt-6">Definicje</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Konto</strong> – unikalne konto utworzone dla Ciebie w celu uzyskania dostępu do Serwisu.</li>
                  <li><strong>Firma</strong> (określana jako „my", „nas", „nasza") – Fynanso.</li>
                  <li><strong>Cookies</strong> – małe pliki zapisywane na Twoim urządzeniu przez stronę internetową.</li>
                  <li><strong>Kraj</strong> – Polska.</li>
                  <li><strong>Urządzenie</strong> – każde urządzenie umożliwiające dostęp do Serwisu, np. komputer, telefon, tablet.</li>
                  <li><strong>Dane osobowe</strong> – informacje pozwalające zidentyfikować osobę fizyczną.</li>
                  <li><strong>Serwis</strong> – strona internetowa Fynanso (www.fynanso.pl).</li>
                  <li><strong>Ty</strong> – osoba korzystająca z Serwisu.</li>
                </ul>

                <h3 className="text-lg font-semibold mt-6">Gromadzenie i wykorzystywanie danych</h3>
                <h4 className="font-semibold">Rodzaje zbieranych danych</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Dane osobowe:</strong> imię i nazwisko, adres e-mail, inne dane podane dobrowolnie.</li>
                  <li><strong>Dane o użytkowaniu:</strong> adres IP, typ przeglądarki, odwiedzane strony, czas wizyty, identyfikatory urządzenia.</li>
                </ul>

                <h4 className="font-semibold">Pliki cookies i technologie śledzące</h4>
                <p>Używamy plików cookies i podobnych technologii do monitorowania aktywności w Serwisie i przechowywania pewnych informacji. Możesz zarządzać plikami cookies w ustawieniach przeglądarki.</p>

                <h3 className="text-lg font-semibold mt-6">Wykorzystanie danych osobowych</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Świadczenie i utrzymanie Serwisu.</li>
                  <li>Zarządzanie Twoim kontem.</li>
                  <li>Kontakt z Tobą (e-mail, powiadomienia, SMS).</li>
                  <li>Informowanie o nowościach, ofertach i wydarzeniach (jeśli wyrazisz zgodę).</li>
                  <li>Realizacja umów i zamówień.</li>
                  <li>Analiza i ulepszanie Serwisu.</li>
                  <li>Spełnianie obowiązków prawnych.</li>
                </ul>

                <h3 className="text-lg font-semibold mt-6">Udostępnianie danych</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Podmiotom przetwarzającym dane na nasze zlecenie (np. dostawcy usług IT).</li>
                  <li>W przypadku fuzji, przejęcia lub sprzedaży firmy.</li>
                  <li>Organom państwowym, jeśli wymagają tego przepisy prawa.</li>
                  <li>Innym użytkownikom – tylko jeśli samodzielnie udostępnisz dane publicznie.</li>
                  <li>Za Twoją zgodą – w innych przypadkach.</li>
                </ul>

                <h3 className="text-lg font-semibold mt-6">Przechowywanie i usuwanie danych</h3>
                <p>Dane osobowe przechowujemy tak długo, jak jest to konieczne do realizacji celów opisanych w tej polityce lub wymagane przepisami prawa. Masz prawo zażądać dostępu, poprawienia lub usunięcia swoich danych.</p>

                <h3 className="text-lg font-semibold mt-6">Bezpieczeństwo danych</h3>
                <p>Dbamy o bezpieczeństwo Twoich danych, stosując odpowiednie środki techniczne i organizacyjne. Pamiętaj jednak, że żadna metoda transmisji przez Internet nie jest w 100% bezpieczna.</p>

                <h3 className="text-lg font-semibold mt-6">Prawa użytkownika</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Prawo dostępu do swoich danych.</li>
                  <li>Prawo do poprawienia danych.</li>
                  <li>Prawo do usunięcia danych („prawo do bycia zapomnianym").</li>
                  <li>Prawo do ograniczenia przetwarzania.</li>
                  <li>Prawo do przenoszenia danych.</li>
                  <li>Prawo do sprzeciwu wobec przetwarzania.</li>
                  <li>Prawo do wniesienia skargi do organu nadzorczego.</li>
                </ul>

                <h3 className="text-lg font-semibold mt-6">Dzieci</h3>
                <p>Serwis nie jest przeznaczony dla dzieci poniżej 13 roku życia. Nie zbieramy świadomie danych dzieci. Jeśli jesteś rodzicem i wiesz, że Twoje dziecko przekazało nam dane osobowe, skontaktuj się z nami.</p>

                <h3 className="text-lg font-semibold mt-6">Linki do innych stron</h3>
                <p>Serwis może zawierać linki do innych stron, które nie są przez nas obsługiwane. Zalecamy zapoznanie się z polityką prywatności każdej odwiedzanej strony.</p>

                <h3 className="text-lg font-semibold mt-6">Zmiany w polityce prywatności</h3>
                <p>Możemy okresowo aktualizować tę politykę. O wszelkich zmianach poinformujemy na tej stronie. Zalecamy regularne sprawdzanie polityki prywatności.</p>

                <h3 className="text-lg font-semibold mt-6">Kontakt</h3>
                <p>W razie pytań dotyczących polityki prywatności skontaktuj się z nami:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>e-mail: kontakt@fynanso.pl</li>
                  <li>www.fynanso.pl</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cookies Policy Modal */}
      {showCookiesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${
            isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'
          }`}>
            <div className={`sticky top-0 p-6 border-b flex justify-between items-center ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className="text-2xl font-bold">Polityka Cookies</h2>
              <button
                onClick={() => setShowCookiesModal(false)}
                className={`p-2 rounded-lg hover:bg-opacity-50 transition-colors ${
                  isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="text-sm leading-relaxed space-y-4">
                <p className="text-lg font-semibold">Polityka Cookies Fynanso</p>
                <p className="text-sm text-gray-500">Ostatnia aktualizacja: 3 sierpnia 2025</p>

                <p>Niniejsza Polityka Cookies wyjaśnia, czym są pliki cookies i jak je wykorzystujemy. Powinieneś przeczytać tę politykę, aby zrozumieć, jakie rodzaje cookies używamy, jakie informacje zbieramy za ich pomocą i jak te informacje są wykorzystywane.</p>

                <p>Pliki cookies zazwyczaj nie zawierają informacji, które pozwalają na osobistą identyfikację użytkownika, ale dane osobowe, które przechowujemy o Tobie, mogą być powiązane z informacjami przechowywanymi w i uzyskiwanymi z plików cookies. Więcej informacji o tym, jak wykorzystujemy, przechowujemy i zabezpieczamy Twoje dane osobowe, znajdziesz w naszej Polityce prywatności.</p>

                <p>Nie przechowujemy wrażliwych danych osobowych, takich jak adresy pocztowe, hasła do kont itp., w używanych przez nas plikach cookies.</p>

                <h3 className="text-lg font-semibold mt-6">Definicje</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Firma</strong> (określana jako „my", „nas", „nasza") – Fynanso.</li>
                  <li><strong>Cookies</strong> – małe pliki zapisywane na Twoim komputerze, urządzeniu mobilnym lub innym urządzeniu przez stronę internetową, zawierające szczegóły historii przeglądania na tej stronie.</li>
                  <li><strong>Strona internetowa</strong> – Fynanso, dostępne pod adresem www.fynanso.pl.</li>
                  <li><strong>Ty</strong> – osoba korzystająca ze strony internetowej.</li>
                </ul>

                <h3 className="text-lg font-semibold mt-6">Wykorzystanie plików cookies</h3>
                <h4 className="font-semibold">Rodzaje cookies, których używamy</h4>
                <p>Pliki cookies mogą być „Trwałe" lub „Sesyjne". Trwałe cookies pozostają na Twoim komputerze lub urządzeniu mobilnym po wyłączeniu przeglądarki, podczas gdy Sesyjne cookies są usuwane natychmiast po zamknięciu przeglądarki.</p>

                <p>Używamy zarówno sesyjnych, jak i trwałych cookies w celach opisanych poniżej:</p>

                <h4 className="font-semibold">Niezbędne / Podstawowe Cookies</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Typ:</strong> Sesyjne Cookies</li>
                  <li><strong>Administrowane przez:</strong> Nas</li>
                  <li><strong>Cel:</strong> Te cookies są niezbędne do świadczenia usług dostępnych przez stronę internetową i umożliwienia korzystania z niektórych funkcji. Pomagają uwierzytelniać użytkowników i zapobiegać oszukańczemu wykorzystaniu kont użytkowników. Bez tych cookies nie można świadczyć usług, o które prosisz, i używamy ich tylko do świadczenia tych usług.</li>
                </ul>

                <h4 className="font-semibold">Funkcjonalne Cookies</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Typ:</strong> Trwałe Cookies</li>
                  <li><strong>Administrowane przez:</strong> Nas</li>
                  <li><strong>Cel:</strong> Te cookies pozwalają nam zapamiętywać wybory, które podejmujesz podczas korzystania ze strony internetowej, takie jak zapamiętywanie danych logowania lub preferencji językowych. Celem tych cookies jest zapewnienie Ci bardziej osobistego doświadczenia i uniknięcie konieczności ponownego wprowadzania preferencji za każdym razem, gdy korzystasz ze strony internetowej.</li>
                </ul>

                <h3 className="text-lg font-semibold mt-6">Twoje wybory dotyczące cookies</h3>
                <p>Jeśli wolisz unikać używania cookies na stronie internetowej, najpierw musisz wyłączyć używanie cookies w przeglądarce, a następnie usunąć cookies zapisane w przeglądarce związane z tą stroną internetową. Możesz użyć tej opcji, aby zapobiec używaniu cookies w dowolnym momencie.</p>

                <p>Jeśli nie zaakceptujesz naszych cookies, możesz doświadczyć pewnych niedogodności podczas korzystania ze strony internetowej, a niektóre funkcje mogą nie działać prawidłowo.</p>

                <p>Jeśli chcesz usunąć cookies lub poinstruować przeglądarkę, aby usuwała lub odrzucała cookies, odwiedź strony pomocy przeglądarki:</p>

                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Chrome:</strong> <a href="https://support.google.com/accounts/answer/32050" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">https://support.google.com/accounts/answer/32050</a></li>
                  <li><strong>Internet Explorer:</strong> <a href="http://support.microsoft.com/kb/278835" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">http://support.microsoft.com/kb/278835</a></li>
                  <li><strong>Firefox:</strong> <a href="https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored</a></li>
                  <li><strong>Safari:</strong> <a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac</a></li>
                </ul>

                <p>Dla innych przeglądarek odwiedź oficjalne strony przeglądarki.</p>

                <h3 className="text-lg font-semibold mt-6">Więcej informacji o cookies</h3>
                <p>Możesz dowiedzieć się więcej o cookies: <a href="https://www.allaboutcookies.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Cookies: Co robią?</a></p>

                <h3 className="text-lg font-semibold mt-6">Kontakt</h3>
                <p>W razie pytań dotyczących tej Polityki cookies skontaktuj się z nami:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>e-mail: kontakt@fynanso.pl</li>
                  <li>www.fynanso.pl</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;