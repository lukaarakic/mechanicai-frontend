import { FC } from "react";

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

const AuthHeader: FC<AuthHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-5">
      <h1 className="section-heading text-[clamp(2.4rem,10vw,3.35rem)] text-balance">
        {title}
      </h1>
      <p className="mt-3 text-base leading-snug text-ink-muted sm:text-lg">{subtitle}</p>
    </div>
  );
};

export default AuthHeader;
