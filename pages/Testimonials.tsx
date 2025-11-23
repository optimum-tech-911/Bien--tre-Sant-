import React from 'react';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../content';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-sage-800 mb-4">Ils en parlent</h2>
          <p className="text-slate-600">Avis clients et retours d’expérience sur les séances.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-sage-100 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sage-700">
                <Quote className="w-5 h-5" />
                <span className="font-semibold">{item.name}</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{item.text}</p>
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
