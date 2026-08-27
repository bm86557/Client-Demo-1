export type PathType = 'stay' | 'sell' | 'reclaim';

export interface ConsultationFormData {
  name: string;
  phone: string;
  email?: string;
  propertyAddress: string;
  countyOrState: string;
  situation: PathType | 'unsure';
  notes: string;
}

export interface PathInfo {
  id: PathType;
  number: string;
  title: string;
  eyebrow: string;
  heading: string;
  description: string;
  tagColor: string;
  badgeBg: string;
  badgeText: string;
  accentBorder: string;
  imageSrc: string;
  imageAlt: string;
  bullets: string[];
}
