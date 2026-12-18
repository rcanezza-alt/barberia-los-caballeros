import SiteHeader from '../components/landing/SiteHeader';
import Hero from '../components/landing/Hero';
import Services from '../components/landing/Services';
import Team from '../components/landing/Team';
import Gallery from '../components/landing/Gallery';
import Reviews from '../components/landing/Reviews';
import Locations from '../components/landing/Locations';
import Footer from '../components/landing/Footer';
import WhatsAppFab from '../components/landing/WhatsAppFab';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Landing() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Services />
        <Team />
        <Gallery />
        <Reviews />
        <Locations />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
