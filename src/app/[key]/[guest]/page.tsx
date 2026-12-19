import { Metadata } from "next";
import {
  generateInvitationMetadata,
  InvitationPageView,
} from "../invitation-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string; guest: string }>;
}): Promise<Metadata> {
  const { key } = await params;
  return generateInvitationMetadata(key);
}

export default async function GuestInvitationPage({
  params,
}: {
  params: Promise<{ key: string; guest: string }>;
}) {
  const { key } = await params;
  return <InvitationPageView customerKey={key} />;
}
