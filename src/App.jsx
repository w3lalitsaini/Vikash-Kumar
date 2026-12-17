import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './hooks/useTheme';
import { ScrollProgress } from './components/common/ScrollProgress';
import { InstallPrompt } from './components/common/InstallPrompt';
import { Navbar } from './components/layout/Navbar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Article } from './pages/Article';
import { Privacy } from './pages/Privacy';
import { Disclaimer } from './pages/Disclaimer';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] pb-16 md:pb-0">
            <ScrollProgress />
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/insights/:slug" element={<Article />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <Footer />
            <InstallPrompt />
            <MobileBottomNav />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
