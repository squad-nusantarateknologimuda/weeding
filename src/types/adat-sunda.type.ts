export interface AdatSundaInvitationType {
  image: string;
}

export interface AdatSundaPersonType {
  image: string;
  name: string;
  fullName?: string;
  desc: string;
  instagram?: string;
}

export interface AdatSundaBrideGroomType {
  background: string;
  wanita: AdatSundaPersonType;
  pria: AdatSundaPersonType;
}

export interface AdatSundaGalleryImageType {
  src: string;
  alt?: string;
}

export interface AdatSundaLoveStoryType {
  image?: string;
  cerita: string[];
}

export interface AdatSundaCeremonyType {
  map: string;
  image: string;
  lokasi: string;
  tanggal: string;
  waktu?: string;
}

export interface AdatSundaDateVenueType {
  akad: AdatSundaCeremonyType;
  resepsi: AdatSundaCeremonyType;
}

export interface AdatSundaDressCodeType {
  image: string;
  description: string;
}

export interface AdatSundaGiftType {
  bank: string;
  an: string;
  rekening: string;
}

export interface AdatSundaMetadataType {
  image: string;
  title: string;
  description: string;
}

export interface AdatSundaDataType {
  gift: AdatSundaGiftType[];
  name: string;
  tanggal_pernikahan: string;
  music: string;
  metadata: AdatSundaMetadataType;
  template: string;
  pengantin: string;
  invitation: AdatSundaInvitationType;
  bridge_groom: AdatSundaBrideGroomType;
  gallery: AdatSundaGalleryImageType[];
  love_story: AdatSundaLoveStoryType;
  date_venue: AdatSundaDateVenueType;
  dress_code?: AdatSundaDressCodeType;
  quote?: {
    text: string;
    ref: string;
  };
}
