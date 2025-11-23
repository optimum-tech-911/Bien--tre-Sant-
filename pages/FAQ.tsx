import React from 'react';
import { Sparkles } from 'lucide-react';
import { faqs } from '../content';

const FAQ: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif text-sage-800 mb-4">Questions fréquentes</h2>
          <p className="text-slate-600">Ce qu’il faut savoir avant de venir au cabinet.</p>
        </div>
        <div className="space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq) => (
            <div key={faq.question} className="bg-sage-50 border border-sage-100 rounded-2xl p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-sage-600 mt-1" />
                <div>
                  <p className="text-sage-800 font-semibold mb-1">{faq.question}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
