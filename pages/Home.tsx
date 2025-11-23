import React from 'react';
import { Heart, Sparkles, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import EnergyFlow from '../components/EnergyFlow';
import { highlights } from '../content';
import heroImage from '../src/hero-reflexology.png';
import featureImage from '../src/palm-reflexology.png';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="relative">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Séance de réflexologie dans un cadre apaisant"
            className="w-full h-full object-cover opacity-20"
          />
        <div className="absolute inset-0 bg-gradient-to-b from-sage-50/90 to-sage-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-sage-100 text-sage-700 text-sm font-semibold tracking-wide mb-6">
              Réflexologie à Lamalou-les-Bains (34)
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-sage-900 mb-6 leading-tight">
              Libérez vos tensions, retrouvez l'équilibre
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Séances personnalisées de réflexologie plantaire et palmaire pour apaiser le stress, améliorer le sommeil et relancer l’énergie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/seances')}
                className="bg-sage-600 text-white px-8 py-3.5 rounded-full hover:bg-sage-700 transition shadow-lg hover:shadow-xl font-medium"
              >
                Découvrir les séances
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="bg-white text-sage-700 border border-sage-200 px-8 py-3.5 rounded-full hover:bg-sage-50 transition shadow-sm font-medium"
              >
                Prendre rendez-vous
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="flex items-center gap-3 bg-white/80 border border-sage-100 rounded-xl px-4 py-3 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center text-sage-700">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sage-800 font-semibold text-sm">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative w-full max-w-md mx-auto">
            <div className="absolute inset-0 bg-sage-200 rounded-t-[100px] rounded-b-2xl transform rotate-3" />
            <img
              src={featureImage}
              alt="Cabinet de réflexologie"
              className="relative w-full h-full object-cover rounded-t-[100px] rounded-b-2xl shadow-2xl transform -rotate-3 hover:rotate-0 transition duration-700 ease-out"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg flex items-center space-x-3">
              <div className="bg-orange-100 p-2 rounded-full">
                <Heart className="w-6 h-6 text-orange-500 fill-current" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Prise en charge douce</p>
                <p className="text-xs text-slate-500">Gestion du stress &amp; sommeil</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-0 border-y border-sage-100">
        <EnergyFlow />
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div className="bg-sage-50 border border-sage-100 rounded-2xl p-8 shadow-sm">
            <p className="text-sage-800 text-lg font-serif mb-4">« Remettre du mouvement là où l’énergie s’est figée. »</p>
            <p className="text-slate-600 leading-relaxed">
              J’accompagne chaque personne avec douceur : gestion du stress, sommeil, digestion, fatigue ou simple besoin de détente. Toucher précis et adapté, bilan personnalisé et conseils après la séance.
            </p>
            <div className="flex items-center gap-3 mt-6 text-sage-700 text-sm">
              <Calendar className="w-5 h-5" />
              Sur rendez-vous, cabinet calme avec parking à proximité.
            </div>
          </div>
          <div className="bg-sage-600 text-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-serif mb-3">Prendre rendez-vous</h3>
            <p className="text-sage-50 mb-6 leading-relaxed">
              Expliquez votre besoin (stress, sommeil, détente...). Nous ajustons la durée et la fréquence (souvent 3 à 5 séances rapprochées).
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate('/contact')} className="bg-white text-sage-800 px-5 py-3 rounded-full font-semibold hover:bg-sage-100 transition">
                Contact & accès
              </button>
              <button onClick={() => navigate('/seances')} className="border border-white/60 text-white px-5 py-3 rounded-full font-semibold hover:bg-white/10 transition">
                Voir les séances
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
