import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';
import WellnessChat from './WellnessChat';
import logoBrand from '../src/logo-brand.jpg';

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/approche', label: 'Approche' },
  { to: '/seances', label: 'Séances' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/avis', label: 'Avis' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

const Layout: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-sage-50 text-slate-600 font-sans selection:bg-sage-200">
      <nav className="fixed w-full z-40 bg-white/90 backdrop-blur-md shadow-sm border-b border-sage-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <NavLink to="/" className="flex-shrink-0 flex items-center">
              <img
                src={logoBrand}
                alt="Bien-Être & Santé"
                className="w-10 h-10 rounded-full object-cover mr-3 border border-sage-100 shadow-sm"
              />
              <div>
                <p className="text-xl font-serif text-sage-800 font-medium leading-none">Bien-Être &amp; Santé</p>
                <span className="text-xs text-sage-500 uppercase tracking-widest">Réflexologie</span>
              </div>
            </NavLink>

            <div className="hidden lg:flex space-x-6 items-center text-sm font-medium">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-full transition ${isActive ? 'bg-sage-100 text-sage-800' : 'text-slate-600 hover:text-sage-700'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className="bg-sage-600 text-white px-5 py-2.5 rounded-full hover:bg-sage-700 transition shadow-md hover:shadow-lg"
              >
                Prendre RDV
              </NavLink>
            </div>

            <button
              className="lg:hidden p-2 text-sage-700 hover:text-sage-900"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Ouvrir le menu"
            >
              {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-sage-100 shadow-sm">
            <div className="px-4 py-3 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `block w-full text-left px-3 py-3 rounded-lg ${isActive ? 'bg-sage-100 text-sage-800' : 'text-slate-600 hover:bg-sage-50'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className="block w-full text-center mt-2 bg-sage-600 text-white px-5 py-3 rounded-lg hover:bg-sage-700"
              >
                Prendre RDV
              </NavLink>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      <footer className="bg-sage-900 text-sage-200 py-12 border-t border-sage-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center mb-6 gap-3">
            <img
              src={logoBrand}
              alt="Bien-Être & Santé"
              className="w-12 h-12 rounded-full object-cover border border-sage-700 shadow"
            />
            <span className="text-2xl font-serif text-white">Bien-Être &amp; Santé</span>
          </div>
          <p className="text-sm opacity-70 mb-4 max-w-xl mx-auto">
            Réflexologie plantaire et palmaire à Lamalou-les-Bains. Gestion du stress, sommeil, énergie, digestion. La réflexologie ne remplace pas un traitement médical.
          </p>
          <div className="flex justify-center items-center gap-2 text-xs text-sage-400">
            <MapPin className="w-4 h-4" /> Lamalou-les-Bains, Hérault (34)
          </div>
          <div className="text-xs text-sage-500 pt-6 border-t border-sage-800 mt-6">
            &copy; {new Date().getFullYear()} Bien-Être &amp; Santé Réflexologie. Tous droits réservés.
          </div>
        </div>
      </footer>

      <WellnessChat />
    </div>
  );
};

export default Layout;
