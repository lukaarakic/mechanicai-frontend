import type { Metadata } from "next";
import { getGuestToken } from "@/app/lib/guest-chat";
import { parseSignupPath } from "@/app/lib/signup-path";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Create your DashClue account to save diagnostics and vehicles.",
  alternates: { canonical: "/register" },
};

const RegisterPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { from } = await searchParams;
  return (
    <RegisterForm
      signupPath={parseSignupPath(from)}
      hasGuestChat={Boolean(await getGuestToken())}
    />
  );
};

export default RegisterPage;
