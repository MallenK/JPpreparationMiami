import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/navigation/Header';
import { Footer } from './components/navigation/Footer';
import { Home } from './pages/Home';
import { Programas } from './pages/Programas';
import { Contacto } from './pages/Contacto';
import { Equipo } from './pages/Equipo';
import { Torneos } from './pages/Torneos';
import { Galeria } from './pages/Galeria';
import logo from './assets/brand/jp-preparation-miami-logo.jpg';
import { useLanguage } from './i18n/LanguageContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const { dict } = useLanguage();

  const NAV_LINKS = [
    { name: dict.nav.inicio, path: '/' },
    { name: dict.nav.programas, path: '/programas' },
    { name: dict.nav.equipo, path: '/equipo' },
    { name: dict.nav.torneos, path: '/torneos' },
    { name: dict.nav.galeria, path: '/galeria' },
  ];

  const FOOTER_LINKS = [...NAV_LINKS, { name: dict.nav.contacto, path: '/contacto' }];

  return (
    <>
      <ScrollToTop />
      <Header
        logo={logo}
        brandName="JCR ELITE"
        tagline="Soccer Training Miami"
        links={NAV_LINKS}
        ctaLabel={dict.nav.contacto}
        ctaHref="/contacto"
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/equipo" element={<Equipo />} />
        <Route path="/torneos" element={<Torneos />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer
        logo={logo}
        brandName="JCR ELITE"
        links={FOOTER_LINKS}
        address={dict.footer.addressPlaceholder}
        instagram="https://instagram.com/jcrelite.miami"
      />
    </>
  );
}

export default App;
