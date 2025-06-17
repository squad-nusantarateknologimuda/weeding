export interface Guest {
  id: number;
  nama: string;
  comment: string;
  created_at: string;
  customer: string;
  kehadiran: "hadir" | "tidak_hadir";
}
