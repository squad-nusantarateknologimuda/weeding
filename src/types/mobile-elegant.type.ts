export interface IMetadata {
  title: string;
  description: string;
  image: string;
}

export interface IMobileElegantSection1 {
  image: string;
  tanggal: string;
}

export interface IMobileElegantGift {
  bank: string;
  an: string;
  rekening: string;
  type: "bank" | "ewallet";
}

export interface IMobileElegantSection2 {
  text: string;
}

export interface IMobileElegantEventDetails {
  tanggal: string;
  waktu: string;
  lokasi: string;
  map: string;
}

export interface IMobileElegantSection3 {
  akad: IMobileElegantEventDetails;
  resepsi: IMobileElegantEventDetails;
  countDown: string;
}

export interface IMobileElegantSection4 {
  video: string;
  text: string;
}

export interface IMobileElegantBrideGroom {
  name: string;
  image: string;
  text: string;
  instagram?: string;
}

export interface IMobileElegantSection5 {
  bride: IMobileElegantBrideGroom;
  groom: IMobileElegantBrideGroom;
}

export interface IMobileElegantGalleryItem {
  src: string;
  alt: string;
}

export interface IMobileElegant {
  name: string;
  template: string;
  pengantin: string;
  metadata: IMetadata;
  music: string;
  section_1: IMobileElegantSection1;
  gift: IMobileElegantGift[];
  section_2: IMobileElegantSection2;
  section_3: IMobileElegantSection3;
  section_4: IMobileElegantSection4;
  section_5: IMobileElegantSection5;
  section_6: IMobileElegantGalleryItem[];
}

export interface MobileElegantResponse {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  data: IMobileElegant;
}

