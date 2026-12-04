export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  capabilities: string[];
}

export interface Industry {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Commitment {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  href: string;
  label: string;
}
