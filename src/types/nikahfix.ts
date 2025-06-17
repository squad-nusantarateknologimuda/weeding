export interface INikahfixSection1 {
  image: string;
  tanggal: string;
}

export interface INikahfixGift {
  an: string;
  rekening: string;
}

export interface INikahfixSection2 {
  image: string;
  text: string;
}

export interface INikahfixEventDetails {
  tanggal: string;
  waktu: string;
  lokasi: string;
  map: string;
  image: string;
}

export interface INikahfixSection3 {
  akad: INikahfixEventDetails;
  resepsi: INikahfixEventDetails;
  countDown: string;
}

export interface INikahfixSection4 {
  video: string;
  tanggal_simple: string;
  tanggal_full: string;
  text: string;
}

export interface INikahfixMultiDetails {
  name: string;
  image: string;
  text: string;
  instagram: string;
}

export interface INikahfixSection5 {
  multi: Array<INikahfixMultiDetails>;
  single: string;
}

export interface INikahfixSection6Item {
  title: string;
  date: string;
  image: string;
  text: string;
}

export interface INikahfixSection7Item {
  src: string;
  alt: string;
  isBrideFavorite: boolean;
}

export interface IMetadata {
  title: string;
  description: string;
  image: string;
}

export interface INikahfix {
  name: string;
  template: string;
  pengantin: string;
  metadata: IMetadata;
  section_1: INikahfixSection1;
  gift: INikahfixGift;
  section_2: INikahfixSection2;
  section_3: INikahfixSection3;
  section_4: INikahfixSection4;
  section_5: INikahfixSection5;
  section_6: Array<INikahfixSection6Item>;
  section_7: Array<INikahfixSection7Item>;
}

export interface NikahfixResponse {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  data: INikahfix;
}

export interface GuestResponse {
  id: number;
  nama: string;
  comment: string;
  created_at: string;
  customer: string;
  kehadiran: "hadir" | "tidak_hadir";
}
