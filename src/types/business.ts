export interface IbanInfo {
  holderName: string;
  iban: string;
  bank?: string;
}

export interface BusinessLinks {
  google?: string;
  wp?: string;
  instagram?: string;
  sahibinden?: string;
  menu?: string;
  iban?: IbanInfo;
}

export interface Business {
  id: string;
  name: string;
  lat: number;
  lng: number;
  links: BusinessLinks;
}

export type CategoryType = 'google' | 'wp' | 'instagram' | 'sahibinden' | 'menu' | 'iban';
