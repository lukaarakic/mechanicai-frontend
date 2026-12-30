import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Log In",
  description: "Access your DashClue account and continue diagnosing.",
};

const LoginPage = () => {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-lg font-semibold">
          Loading login form…
        </p>
      }
    >
      <LoginForm />
    </Suspense>
  );
};

export default LoginPage;
