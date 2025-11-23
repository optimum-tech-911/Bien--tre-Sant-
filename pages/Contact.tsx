import React from 'react';
import { MapPin, Clock, Phone, Instagram, Facebook, Calendar } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="py-16 bg-sage-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sage-900 rounded-3xl overflow-hidden shadow-2xl text-white">
          <div className="grid md:grid-cols-2">
            <div className="p-10 md:p-16 space-y-8">
              <h2 className="text-3xl font-serif">Informations pratiques</h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-sage-300 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Adresse</h4>
                  <p className="text-sage-100">Lamalou-les-Bains, Hérault (34)</p>
                  <p className="text-sage-300 text-sm mt-1">Parking à proximité, cabinet au calme</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-sage-300 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Horaires</h4>
                  <p className="text-sage-100">Vendredi : 13h00 - 20h00</p>
                  <p className="text-sage-300 text-sm italic mt-1">Sur rendez-vous uniquement (autres jours sur demande)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-6 h-6 text-sage-300 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Contact</h4>
                  <p className="text-sage-100">Téléphone : 06 XX XX XX XX</p>
                  <p className="text-sage-100">Email : contact@bienetresante-reflexologie.fr</p>
                  <div className="flex space-x-4 mt-4">
                    <a
                      href="https://instagram.com/bienetre.santereflexologie"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sage-300 hover:text-white transition"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a
                      href="https://facebook.com/Bien-%C3%8Atre-Sant%C3%A9-R%C3%A9flexologie-100083058914652"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sage-300 hover:text-white transition"
                    >
                      <Facebook className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <button className="bg-white text-sage-800 px-8 py-4 rounded-full font-bold hover:bg-sage-100 transition w-full md:w-auto flex items-center justify-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Prendre rendez-vous
                </button>
              </div>
            </div>

            <div className="relative h-full min-h-[400px]">
              <div className="absolute inset-0 bg-slate-200">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://maps.google.com/maps?q=Lamalou-les-Bains&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  title="Map Lamalou-les-Bains"
                  className="filter grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
