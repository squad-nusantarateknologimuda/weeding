export interface BotanicalBluePersonType {
  image: string;
  imageFocus?: "left" | "right" | "center";
  name: string;
  fullName: string;
  desc: string;
  instagram?: string;
}

export interface BotanicalBlueEventDetailType {
  title: string;
  tanggal: string;
  waktu: string;
  lokasi: string;
  alamat: string;
  map: string;
}

export interface BotanicalBlueAkadType {
  title: string;
  tanggal: string;
  waktu: string;
}

export interface BotanicalBlueGiftType {
  bank: string;
  an: string;
  rekening: string;
}

export interface BotanicalBlueGalleryItemType {
  src: string;
  alt: string;
}

export interface BotanicalBlueDataType {
  name?: string;
  template: string;
  pengantin: string;
  event_label: string;
  tanggal_pernikahan: string;
  countdown_label?: string;
  music: string;
  metadata?: {
    title: string;
    description: string;
    image: string;
  };
  cover: {
    image: string;
    subtitle: string;
    ctaLabel: string;
  };
  hero: {
    image: string;
    dateWeekday?: string;
    dateDay?: string;
    dateMonth?: string;
    dateYear?: string;
    dateText: string;
  };
  quote: {
    text: string;
    ref: string;
  };
  bridge_groom: {
    wanita: BotanicalBluePersonType;
    pria: BotanicalBluePersonType;
  };
  akad_nikah?: BotanicalBlueAkadType;
  ngunduh_mantu: BotanicalBlueEventDetailType;
  gallery: BotanicalBlueGalleryItemType[];
  gift?: BotanicalBlueGiftType[];
  closing: {
    heading: string;
    message: string;
    subMessage?: string;
  };
}
