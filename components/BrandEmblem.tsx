import Image from "next/image";

export default function BrandEmblem() {
  return (
    <span className="brand-mark">
      <Image src="/aash-meds-logo.png" alt="Aash Meds" width={96} height={96} sizes="(max-width: 560px) 54px, 64px" unoptimized />
    </span>
  );
}
