import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function BannerSection() {
  return (
    <section className="relative">
      <div className="relative h-[50vh] min-h-[400px] lg:h-[60vh]">
        <Image
          src="/images/banner.jpg"
          alt="프리미엄 라이프스타일"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="text-xs tracking-[0.3em] text-secondary">
              PREMIUM LIFESTYLE
            </p>
            <h2 className="font-serif text-3xl text-card lg:text-5xl">
              <span className="text-balance">
                {"The Art of Living Well"}
              </span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-secondary/80">
              {"품격 있는 일상을 위한 엄선된 아이템들. 당신만의 스타일을 완성하세요."}
            </p>
            <Link
              href="#"
              className="group mt-4 flex items-center gap-2 border-b border-card pb-1 text-xs tracking-[0.2em] text-card transition-colors hover:border-secondary hover:text-secondary"
            >
              DISCOVER MORE
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
