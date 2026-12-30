import type { Metadata } from "next";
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
  return <RegisterForm signupPath={parseSignupPath(from)} />;
};

export default RegisterPage;
