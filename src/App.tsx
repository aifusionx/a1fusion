import TubelightNavbar from './components/TubelightNavbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ThemeToggle from './components/ThemeToggle';
import ThemeLogo from './components/ThemeLogo';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white flex flex-col transition-colors">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center relative py-4">
              <button
                onClick={scrollToTop}
                className="absolute left-0 transition-transform duration-300 hover:scale-105"
              >
                <ThemeLogo className="h-[100px] w-auto" />
              </button>
              <div className="flex-shrink-0">
                <TubelightNavbar />
              </div>
            </div>
          </div>
        </div>
        <main className="flex-grow pt-24">
          <Home />
        </main>
        <Footer />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}