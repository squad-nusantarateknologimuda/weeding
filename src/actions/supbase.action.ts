"use server";

import { createClient } from "@/lib/supabase";
import { Guest } from "@/types/guest.type";
import { NikahfixResponse } from "@/types/nikahfix.type";

/**
 * Get customer data by name key
 * @param key - Customer name identifier
 * @returns Customer data or null if not found
 */
export async function getDataCustomer(
  key: string
): Promise<NikahfixResponse | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("customer")
      .select("*") // Consider selecting only needed fields
      .eq("name", key)
      .single();

    if (error) {
      console.error("Error fetching customer:", error.message);
      return null;
    }

    return data;
  } catch (err) {
    console.error("Unexpected error:", err);
    return null;
  }
}

/**
 * Get guest list data by customer key
 * @param key - Customer identifier to filter guests
 * @returns Array of guest data or null if error
 */
export async function getDataGuest(key: string): Promise<Guest[] | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("guest")
      .select("*") // Consider selecting only needed fields
      .eq("customer", key)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching guests:", error.message);
      return null;
    }

    return data;
  } catch (err) {
    console.error("Unexpected error:", err);
    return null;
  }
}

/**
 * Submit guest RSVP and message
 * @param key - Customer identifier
 * @param guestData - Guest form data including name, attendance and message
 * @returns Success status or null if error
 */
export async function submitGuestRSVP(
  key: string,
  guestData: {
    nama: string;
    kehadiran: string;
    comment: string;
  }
): Promise<boolean | null> {
  try {
    console.log(guestData, key);
    const supabase = await createClient();

    const { error } = await supabase.from("guest").insert({
      customer: key,
      nama: guestData.nama,
      kehadiran: guestData.kehadiran,
      comment: guestData.comment,
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.error("Error submitting guest RSVP:", error.message);
      return null;
    }

    return true;
  } catch (err) {
    console.error("Unexpected error:", err);
    return null;
  }
}
