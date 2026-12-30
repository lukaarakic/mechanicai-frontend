import Image from "next/image";
import { cn } from "@/app/lib/cn";

// Falls back to an initial when the user has no avatar yet (e.g. before
// onboarding), instead of rendering an <Image> with an empty src.
const Avatar = ({
  src,
  name,
  size,
  className,
}: {
  src?: string | null;
  name?: string | null;
  size: number;
  className?: string;
}) => {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        unoptimized
        className={cn(
          "shrink-0 bg-paper object-cover",
          className,
          "rounded-sm border-2 border-ink",
        )}
      />
    );
  }

  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={cn(
        "flex shrink-0 items-center justify-center bg-accent text-base font-bold text-accent-ink",
        className,
        "rounded-sm border-2 border-ink",
      )}
    >
      {name?.trim()?.[0]?.toUpperCase() ?? "?"}
    </span>
  );
};

export default Avatar;
