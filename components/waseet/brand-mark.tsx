import Image from "next/image"

const WASEET_LOGO_SOURCE = "/brand/waseet-wordmark.png"

type BrandMarkProps = {
  className?: string
  preload?: boolean
}

export function BrandMark({ className, preload = false }: BrandMarkProps) {
  return (
    <Image
      src={WASEET_LOGO_SOURCE}
      alt="شعار وسيط لتجارة السكر العالمية"
      width={313}
      height={146}
      sizes="(max-width: 640px) 144px, 200px"
      preload={preload}
      className={className}
    />
  )
}
