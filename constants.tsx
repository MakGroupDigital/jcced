
import React from 'react';
import { Users, Globe, Briefcase, TrendingUp } from 'lucide-react';
import { ProvinceBranch, NewsItem, Stat } from './types';

export const PROVINCES: ProvinceBranch[] = [
  { id: '1', name: 'Kinshasa', members: 4500, status: 'active', impact: 'Pôle d\'Innovation' },
  { id: '2', name: 'Haut-Katanga', members: 2100, status: 'active', impact: 'Hub Industriel' },
  { id: '3', name: 'Lualaba', members: 1200, status: 'active', impact: 'Secteur Minier' },
  { id: '4', name: 'Nord-Kivu', members: 850, status: 'growing', impact: 'Commerce Transfrontalier' },
  { id: '5', name: 'Kongo Central', members: 900, status: 'growing', impact: 'Logistique Portuaire' },
  { id: '6', name: 'Tshopo', members: 400, status: 'planned', impact: 'Agriculture Durable' },
];

export const STATS: Stat[] = [
  { label: 'Membres Actifs', value: 12000, suffix: '+', icon: 'Users' },
  { label: 'Entreprises Créées', value: 1450, suffix: '', icon: 'Briefcase' },
  { label: 'Branches Provinciales', value: 15, suffix: '', icon: 'Globe' },
  { label: 'Investissements Facilités', value: 250, suffix: 'M$', icon: 'TrendingUp' },
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Sommet de l\'Innovation Numérique à Kinshasa',
    category: 'Evénement',
    date: '12 Oct 2024',
    image: 'https://picsum.photos/seed/tech1/800/600',
    excerpt: 'Le JCCED-RDC réunit les leaders de la tech africaine pour définir la feuille de route 2030.'
  },
  {
    id: 'n2',
    title: 'Nouveau Partenariat : JCCED x Banque Centrale',
    category: 'Partenariat',
    date: '08 Oct 2024',
    image: 'https://picsum.photos/seed/bank/800/600',
    excerpt: 'Facilitation de l\'accès au crédit pour les jeunes entrepreneurs de moins de 30 ans.'
  },
  {
    id: 'n3',
    title: 'Lancement du Hub JCCED Lubumbashi',
    category: 'Expansion',
    date: '05 Oct 2024',
    image: 'https://picsum.photos/seed/mining/800/600',
    excerpt: 'Une infrastructure de classe mondiale pour soutenir l\'entrepreneuriat minier.'
  }
];
