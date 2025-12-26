export interface ServiceStep {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  details: string; // Detailed description for the modal
  materials: string[];
}

export enum NavLinkType {
  HOME = 'inicio',
  SERVICES = 'servicios',
  PORTFOLIO = 'proyectos',
  CONTACT = 'contacto'
}