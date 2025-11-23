import React from 'react';
import { Clock, Footprints, Hand, Sparkles, Gift, Heart } from 'lucide-react';
import { services } from '../content';

const Services: React.FC = () => {
  return (
    <section className="py-16 bg-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-sage-800 mb-4">Séances de réflexologie</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Libérez les tensions, améliorez le sommeil, soutenez votre énergie et votre digestion. Chaque séance est adaptée à votre besoin du moment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-sage-100 flex flex-col group"
            >
              <div className="w-14 h-14 bg-sage-100 rounded-full flex items-center justify-center mb-6 text-sage-600 group-hover:bg-sage-600 group-hover:text-white transition-colors">
                {service.icon === 'foot' && <Footprints className="w-7 h-7" />}
                {service.icon === 'hand' && <Hand className="w-7 h-7" />}
                {service.icon === 'lotus' && <Sparkles className="w-7 h-7" />}
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 flex-grow leading-relaxed text-sm">{service.description}</p>
              <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                <span className="text-sm font-medium text-slate-500 flex items-center">
                  <Clock className="w-4 h-4 mr-1" /> {service.duration}
                </span>
                <span className="text-lg font-bold text-sage-700">{service.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-sage-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <Gift className="w-12 h-12 text-sage-600" />
            <div>
              <p className="text-lg font-semibold text-sage-800">Offrir un bon cadeau</p>
              <p className="text-slate-600 text-sm">Un moment de détente à offrir. Bons disponibles sur simple demande.</p>
            </div>
          </div>
          <div className="bg-white border border-sage-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <Heart className="w-12 h-12 text-sage-600" />
            <div>
              <p className="text-lg font-semibold text-sage-800">Accompagnement en douceur</p>
              <p className="text-slate-600 text-sm">Séances adultes. Respect des contre-indications et sans diagnostic médical.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
