import Image from "next/image"

export function BrandWhite() {
  return (
    <a href="#inicio" className="w-20" aria-label="Bruno Eletricista — início">
      <Image src="/images/logowhite.png" alt="Bruno Eletricista" width={150} height={150} priority />
    </a>
  )
}
