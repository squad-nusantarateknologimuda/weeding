export interface CreamFloralGiftType {
  bank: string;
  an: string;
  rekening: string;
}

export interface CreamFloralMetadataType {
  image: string;
  title: string;
  description: string;
}

export interface CreamFloralInvitationType {
  image: string;
}

export interface CreamFloralBannerType {
  video: string;
}

export interface CreamFloralReferensiCintaType {
  image: string;
  ayat: string;
  arti: string;
}

export interface CreamFloralPersonType {
  image: string;
  name: string;
  desc: string;
  instagram: string;
}

export interface CreamFloralBrideGroomType {
  background: string;
  wanita: CreamFloralPersonType;
  pria: CreamFloralPersonType;
}

export interface CreamFloralCeremonyType {
  map: string;
  image: string;
  lokasi: string;
  tanggal: string;
}

export interface CreamFloralAkadResepsiType {
  akad: CreamFloralCeremonyType;
  resepsi: CreamFloralCeremonyType;
}

export interface CreamFloralGalleryImageType {
  src: string;
}

export interface CreamFloralCeritaCintaType {
  image: string;
  cerita: string[];
}

export interface CreamFloralDoaPengantinType {
  image: string;
  doa: string;
  arti: string;
}

export interface CreamFloralGalleryType {
  src: string;
}

export interface CreamFloralDataType {
  gift: CreamFloralGiftType[];
  name: string;
  tanggal_pernikahan: string;
  music: string;
  metadata: CreamFloralMetadataType;
  template: string;
  pengantin: string;
  invitation: CreamFloralInvitationType;
  banner: CreamFloralBannerType;
  referensi_cinta: CreamFloralReferensiCintaType;
  bridge_groom: CreamFloralBrideGroomType;
  akad_resepsi: CreamFloralAkadResepsiType;
  gallery: CreamFloralGalleryType[];
  cerita_cintaku: CreamFloralCeritaCintaType;
  doa_pengantin: CreamFloralDoaPengantinType;
}

export interface CreamFloralType {
  id: number;
  name: string;
  createdAt: string;
  data: CreamFloralDataType;
}
