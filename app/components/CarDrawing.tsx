import Image from "next/image";
import type { BodyType } from "@/app/types/car";

// The engraved car, in the body type of the owner's car. Decorative: the car's
// name is always next to it.
const CarDrawing = ({
  type,
  sizes,
  className,
  preload,
}: {
  type: BodyType;
  sizes: string;
  className?: string;
  preload?: boolean;
}) => (
  <Image
    src={`/images/cars/${type}.webp`}
    alt=""
    width={1536}
    height={1024}
    sizes={sizes}
    className={className}
    preload={preload}
  />
);

export default CarDrawing;
