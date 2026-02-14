import { Package, Shield, Truck, RotateCcw } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "무료 배송",
    description: "5만원 이상 구매 시 전국 무료배송",
  },
  {
    icon: RotateCcw,
    title: "무료 반품",
    description: "14일 이내 무료 반품 가능",
  },
  {
    icon: Package,
    title: "프리미엄 패키징",
    description: "정성을 담은 고급 포장 서비스",
  },
  {
    icon: Shield,
    title: "정품 보증",
    description: "100% 정품만을 취급합니다",
  },
]

export function FeaturesSection() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center gap-3 text-center"
              >
                <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <h3 className="text-xs tracking-[0.15em] text-foreground">
                  {feature.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
