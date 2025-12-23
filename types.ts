
export interface ProvinceBranch {
  id: string;
  name: string;
  members: number;
  status: 'active' | 'growing' | 'planned';
  impact: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}
