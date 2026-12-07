import Image from "next/image"

export function Brand() {
  return (
    <a href="#inicio" className="w-[150px]" aria-label="Bruno Eletricista — início">
      <Image src="/images/logo.png" alt="Bruno Eletricista" width={300} height={150} priority />
    </a>
  )
}
