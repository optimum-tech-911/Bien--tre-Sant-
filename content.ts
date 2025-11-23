import { ServiceItem, Testimonial } from './types';
import { LucideIcon, Moon, Sparkles, MapPin, Footprints } from 'lucide-react';
import galleryOne from './src/gallery-filler.png';
import galleryTwo from './src/lounge-ambiance.png';
import galleryThree from './src/palm-reflexology.png';
import giftExperience from './src/gift-experience.png';

export const services: ServiceItem[] = [
  {
    id: 'plantaire',
    title: 'Réflexologie plantaire',
    description: "Séance complète pour libérer les tensions et relancer l’énergie vitale via les zones réflexes du pied.",
    duration: '60 min',
    price: '55 €',
    icon: 'foot',
  },
  {
    id: 'palmaire',
    title: 'Réflexologie palmaire',
    description: 'Idéale pour les personnes sensibles des pieds ou pour une détente rapide axée sur les mains.',
    duration: '45 min',
    price: '45 €',
    icon: 'hand',
  },
  {
    id: 'decouverte',
    title: 'Séance découverte',
    description: 'Première approche douce pour tester la réflexologie et repartir détendu.',
    duration: '30 min',
    price: '30 €',
    icon: 'lotus',
  },
];

export const highlights: { id: string; title: string; description: string; icon: LucideIcon }[] = [
  { id: 'stress', title: 'Stress & sommeil', description: 'Détente nerveuse et lâcher-prise', icon: Moon },
  { id: 'personnalise', title: 'Séances personnalisées', description: 'Adaptées à vos besoins', icon: Sparkles },
  { id: 'local', title: 'Lamalou-les-Bains', description: 'Cabinet accessible, parking proche', icon: MapPin },
  { id: 'adulte', title: 'Séances adultes', description: 'Accueil bienveillant, écoute', icon: Footprints },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Claire M.',
    text: 'Une vraie bulle de détente. Mon sommeil est revenu après quelques séances.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marc L.',
    text: 'Accueil doux, explications claires. On repart léger et serein.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophie M.',
    text: 'Idéal pour calmer le stress et relancer l’énergie. Je recommande !',
    rating: 5,
  },
];

export const faqs = [
  {
    question: 'Comment se déroule la première séance ?',
    answer:
      'Nous faisons un court échange sur vos besoins, puis je stimule les zones réflexes (30 à 60 minutes) et je partage des conseils pour prolonger les effets.',
  },
  {
    question: 'Que faut-il prévoir ?',
    answer: 'Venez en tenue confortable. Les pieds/mains sont nettoyés avant la séance, pas besoin de matériel.',
  },
  {
    question: 'Y a-t-il des contre-indications ?',
    answer: "En cas de pathologie lourde ou grossesse à risque, demandez l'avis médical. La réflexologie ne remplace pas un traitement.",
  },
  {
    question: 'À quelle fréquence venir ?',
    answer: "En général 3 à 5 séances rapprochées permettent d'ancrer les bénéfices. Nous ajustons ensemble.",
  },
];

export const gallery = [
  {
    id: 'cabinet',
    title: 'Cabinet apaisant',
    url: galleryOne,
  },
  {
    id: 'ambiance',
    title: 'Ambiance douce',
    url: galleryTwo,
  },
  {
    id: 'soin',
    title: 'Moments de soin',
    url: galleryThree,
  },
  {
    id: 'cadeau',
    title: 'Expérience à offrir',
    url: giftExperience,
  },
];
