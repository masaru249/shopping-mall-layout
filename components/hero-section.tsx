import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text content */}
          <div className="flex flex-col gap-6">
            <p className="text-xs tracking-[0.3em] text-accent">
              2026 SPRING COLLECTION
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground lg:text-6xl">
              <span className="text-balance">
                {"Refined elegance,"}
                <br />
                {"timeless style"}
              </span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {"당신의 일상에 품격을 더하는 프리미엄 셀렉션. 시간이 지나도 변하지 않는 클래식한 스타일을 만나보세요."}
            </p>
            <div className="flex items-center gap-6 pt-4">
              <Link
                href="#"
                className="group flex items-center gap-2 border-b-2 border-foreground pb-1 text-xs tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                SHOP NOW
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#"
                className="text-xs tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                VIEW LOOKBOOK
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[3/4]">
            <Image
              src="/images/hero.jpg"
              alt="프리미엄 라이프스타일 컬렉션"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
