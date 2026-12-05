import Link from "next/link";
import Image from "next/image";

export function BrandMark({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={`brand-mark ${footer ? "brand-mark--footer" : ""}`} aria-label="Upul’s International home">
      <Image className="brand-logo" src="/media/brand/upuls-international-logo.jpg" alt="Upul’s International, Rathnapura" width={909} height={913} sizes={footer ? "190px" : "78px"} preload={!footer} />
      <span className="brand-title">UPUL’S INTERNATIONAL</span>
    </Link>
  );
}

export function StitchMark({ className = "" }: { className?: string }) {
  return <span className={`stitch-mark ${className}`} aria-hidden="true"><span /><i /><span /></span>;
}
