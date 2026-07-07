import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/navigation/Header';
import { Footer } from './components/navigation/Footer';
import { Home } from './pages/Home';
import { Programas } from './pages/Programas';
import { Contacto } from './pages/Contacto';
import { Equipo } from './pages/Equipo';
import logo from './assets/brand/jp-preparation-miami-logo.jpg';

const NAV_LINKS = [
  { name: 'Inicio', path: '/' },
  { name: 'Programas', path: '/programas' },
  { name: 'Equipo', path: '/equipo' },
];

const FOOTER_LINKS = [...NAV_LINKS, { name: 'Contacto', path: '/contacto' }];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header logo={logo} brandName="JCR ELITE" tagline="Soccer Training Miami" links={NAV_LINKS} ctaLabel="Contacto" ctaHref="/contacto" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/equipo" element={<Equipo />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer
        logo={logo}
        brandName="JCR ELITE"
        links={FOOTER_LINKS}
        address="Miami, FL — ubicación por confirmar"
        instagram="https://instagram.com/jcrelite.miami"
      />
    </>
  );
}

export default App;
