import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getToken } from "@/app/lib/api";
import ClaimGuestChat from "./ClaimGuestChat";

export const metadata: Metadata = {
  title: "Preparing your diagnosis",
  robots: { index: false },
};

// Where the dashboard sends a user whose questions were answered before
// signing up.
const ClaimPage = async () => {
  if (!(await getToken())) redirect("/login");
  return <ClaimGuestChat />;
};

export default ClaimPage;
