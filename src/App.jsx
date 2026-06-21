import { useRef, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Generator from './components/Generator';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import History from './components/History';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useQRCode } from './hooks/useQRCode';
import { useHistory } from './hooks/useHistory';

export default function App() {
  const qrHook = useQRCode();
  const { history, addItem, removeItem } = useHistory();
  const generatorRef = useRef(null);

  // Lightweight HTML5 History routing
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const scrollToGenerator = () => {
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQRGenerated = (item) => {
    addItem(item);
  };

  const handleReuse = () => {
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const isContactPage = currentPath === '/contact';

  return (
    <div className="min-h-screen bg-cream">
      <Navbar currentPath={currentPath} navigate={navigate} />
      
      {isContactPage ? (
        <Contact navigate={navigate} />
      ) : (
        <>
          <Hero onScrollToGenerator={scrollToGenerator} heroDataUrl={qrHook.heroDataUrl} />
          <Generator
            ref={generatorRef}
            qrHook={qrHook}
            onQRGenerated={handleQRGenerated}
          />
          <Features />
          <HowItWorks />
          <History history={history} onDelete={removeItem} onReuse={handleReuse} />
          <About />
        </>
      )}

      <Footer currentPath={currentPath} navigate={navigate} />
    </div>
  );
}
