import * as Yup from "yup";
import { containsBadWords } from "../utils";

export const guestSchema = Yup.object().shape({
  nama: Yup.string()
    .required("Nama harus diisi")
    .min(3, "Nama minimal 3 karakter")
    .max(50, "Nama maksimal 50 karakter")
    .test(
      "no-bad-words",
      "Nama mengandung kata yang tidak pantas",
      (value) => !containsBadWords(value || "")
    ),
  kehadiran: Yup.string()
    .required("Kehadiran harus dipilih")
    .notOneOf(["pilih"], "Silakan pilih kehadiran"),
  comment: Yup.string()
    .required("Ucapan harus diisi")
    .min(10, "Ucapan minimal 10 karakter")
    .max(200, "Ucapan maksimal 200 karakter")
    .test(
      "no-bad-words",
      "Ucapan mengandung kata yang tidak pantas",
      (value) => !containsBadWords(value || "")
    ),
});
