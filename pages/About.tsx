import React from 'react';
import { Leaf } from 'lucide-react';
import BenefitChart from '../components/BenefitChart';

const About: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-serif text-sage-800 mb-6">Une approche holistique</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Chaque organe ou glande correspond à une zone réflexe sur les pieds et les mains. En stimulant ces zones, la réflexologie aide le corps à relâcher les blocages, à améliorer la circulation et à retrouver son équilibre.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              J’accompagne chaque personne avec douceur : gestion du stress, sommeil, digestion, fatigue ou simple besoin de détente. Toucher précis, écoute attentive et conseils après séance.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {["Écoute et bilan personnalisé", "Toucher précis et adapté", "Conseils après la séance", "Cabinet chaleureux à Lamalou-les-Bains"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-sage-800 bg-sage-50 border border-sage-100 rounded-lg px-3 py-2">
                  <Leaf className="w-4 h-4 text-sage-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="p-6 bg-sage-50 rounded-xl border border-sage-100 italic text-sage-800">
              « Remettre du mouvement là où l’énergie s’est figée. »
            </div>
          </div>

          <div className="md:w-1/2 w-full flex justify-center">
            <BenefitChart />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
