import type { Metadata } from "next";
import { redirect } from "next/navigation";
import VerifyAccount from "./VerifyAccount";

export const metadata: Metadata = {
  title: "Verify Email",
  description: "Confirm your email to activate your DashClue account.",
};

const Verify = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  const rawKey = params["key"];
  const verificationKey = typeof rawKey === "string" ? rawKey.trim() : "";

  if (!/^[A-Za-z0-9_-]{20,200}$/.test(verificationKey)) {
    redirect("/login?verified=invalid");
  }

  return <VerifyAccount verificationKey={verificationKey} />;
};

export default Verify;
