import React from 'react';
import { gallery } from '../content';

const Gallery: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif text-sage-800">En images</h2>
          <span className="text-sm text-slate-500">Un aperçu du cabinet et de l’ambiance</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gallery.map((item) => (
            <div key={item.id} className="relative rounded-2xl overflow-hidden shadow-md border border-sage-100">
              <img src={item.url} alt={item.title} className="w-full h-56 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white font-medium drop-shadow-lg">{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
