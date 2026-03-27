export interface ICustomLink {
  _id?: string;
  label: string;
  url: string;
  icon: string;
}

export interface IAboutCard {
  _id?: string;
  icon: string;
  title: string;
  text: string;
}

export interface ISiteSettings {
  _id?: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutText: string;
  aboutImage: string;
  aboutCards: IAboutCard[];
  phone: string;
  email: string;
  address: string;
  facebook: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  tiktok: string;
  whatsapp: string;
  customLinks: ICustomLink[];
}
