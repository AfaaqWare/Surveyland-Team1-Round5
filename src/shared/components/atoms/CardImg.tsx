import Image, { StaticImageData } from "next/image";

interface CardImgProps {
  src: StaticImageData;
  alt: string;
}

export default function CardImg({ src, alt }: CardImgProps) {
  return (
    <div className="relative w-full h-52">
      <Image src={src} alt={alt} fill className="object-cover rounded-lg" />
    </div>
  );
}
