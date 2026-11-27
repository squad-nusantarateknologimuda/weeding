export interface IMetadata {
  title: string;
  description: string;
  image: string;
}

export interface IMoonlightEleganceMempelai {
  nama_panggilan_pria: string;
  nama_panggilan_wanita: string;
  menu_groom: string;
  menu_bride: string;
  ig_pria: string;
  ig_wanita: string;
  image_groom: string;
  image_bride: string;
  image_couple?: string;
}

export interface IMoonlightEleganceCover {
  title_modal_open: string;
  metadata: { image: string };
}

export interface IMoonlightEleganceSchedule {
  title_location_clicked: string;
  akad: {
    tanggal: string;
    waktu: string;
    lokasi: string;
    map: string;
  };
  resepsi: {
    tanggal: string;
    waktu: string;
    lokasi: string;
    map: string;
  };
  countdown_date: string;
}

export interface IMoonlightEleganceLiveStreaming {
  title_live_streaming: string;
  btn_streaming_ig?: string;
  btn_streaming_yt?: string;
  btn_streaming_tiktok?: string;
  btn_streaming_zoom?: string;
  link_ig?: string;
  link_yt?: string;
  link_tiktok?: string;
  link_zoom?: string;
}

export interface IMoonlightEleganceFilterIG {
  label_filter_ig: string;
  btn_filter_ig: string;
}

export interface IMoonlightEleganceRSVPQR {
  title_qr: string;
  label_rsvp: string;
  btn_rsvp: string;
  qr_code_image?: string;
}

export interface IMoonlightEleganceGuestBook {
  btn_guest_book: string;
}

export interface IMoonlightEleganceGiftCatalog {
  label_send_gift: string;
  btn_send_gift: string;
}

export interface IMoonlightEleganceAmplop {
  bank_accounts: Array<{
    bank_name: string;
    no_rek: string;
    an: string;
  }>;
  ewallet?: {
    [key: string]: string; // ewallet name -> account number
  };
  no_wa?: string;
  btn_chat_wa?: string;
}

export interface IMoonlightEleganceGallery {
  title_gallery: string;
  images: Array<{
    src: string;
    alt?: string;
  }>;
}

export interface IMoonlightEleganceProkes {
  title_prokes: string;
  label_prokes: string;
  items?: string[];
}

export interface IMoonlightEleganceWalimah {
  title_walimah: string;
  content?: string;
}

export interface IMoonlightEleganceInfoTamu {
  title_more_info: string;
  content?: string;
}

export interface IMoonlightElegancePembuka {
  btn_calendar: string;
}

export interface IMoonlightElegance {
  name: string;
  template: string;
  pengantin: string;
  metadata: IMetadata;
  music: string;
  section_mempelai: IMoonlightEleganceMempelai;
  section_cover: IMoonlightEleganceCover;
  section_schedule: IMoonlightEleganceSchedule;
  section_pembuka: IMoonlightElegancePembuka;
  section_live_streaming?: IMoonlightEleganceLiveStreaming;
  section_filter_ig?: IMoonlightEleganceFilterIG;
  section_rsvp_qr: IMoonlightEleganceRSVPQR;
  section_guest_book: IMoonlightEleganceGuestBook;
  section_gift_catalog: IMoonlightEleganceGiftCatalog;
  section_amplop: IMoonlightEleganceAmplop;
  section_gallery: IMoonlightEleganceGallery;
  section_prokes?: IMoonlightEleganceProkes;
  section_walimah?: IMoonlightEleganceWalimah;
  section_informasi_tamu?: IMoonlightEleganceInfoTamu;
  global_data?: {
    GLOBAL_VAR?: {
      nickname?: string;
    };
  };
}

export interface MoonlightEleganceResponse {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  data: IMoonlightElegance;
}

