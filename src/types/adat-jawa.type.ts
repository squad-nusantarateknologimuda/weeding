export interface AdatJawaInvitationType {
  image: string; // * Background image pintu
}

export interface AdatJawaPersonType {
  image: string;
  name: string;
  desc: string;
  instagram?: string;
}

export interface AdatJawaBrideGroomType {
  background: string;
  wanita: AdatJawaPersonType;
  pria: AdatJawaPersonType;
}

export interface AdatJawaGalleryImageType {
  src: string;
}

export interface AdatJawaLoveStoryType {
  image: string;
  cerita: string[];
}

export interface AdatJawaCeremonyType {
  map: string;
  image: string;
  lokasi: string;
  tanggal: string;
  waktu?: string;
}

export interface AdatJawaDateVenueType {
  akad: AdatJawaCeremonyType;
  resepsi: AdatJawaCeremonyType;
}

export interface AdatJawaDressCodeType {
  image: string;
  description: string;
}

export interface AdatJawaGiftType {
  bank: string;
  an: string;
  rekening: string;
}

export interface AdatJawaMetadataType {
  image: string;
  title: string;
  description: string;
}

export interface AdatJawaDataType {
  gift: AdatJawaGiftType[];
  name: string;
  tanggal_pernikahan: string;
  music: string;
  metadata: AdatJawaMetadataType;
  template: string;
  pengantin: string;
  invitation: AdatJawaInvitationType;
  bridge_groom: AdatJawaBrideGroomType;
  gallery: AdatJawaGalleryImageType[];
  love_story: AdatJawaLoveStoryType;
  date_venue: AdatJawaDateVenueType;
  dress_code: AdatJawaDressCodeType;
}

export interface AdatJawaType {
  id: number;
  name: string;
  createdAt: string;
  data: AdatJawaDataType;
}

