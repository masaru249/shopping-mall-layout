import Image from "next/image"
import Link from "next/link"

const categories = [
  {
    name: "CLOTHING",
    description: "의류",
    image: "/images/category-1.jpg",
    count: "120+ Items",
  },
  {
    name: "SHOES",
    description: "슈즈",
    image: "/images/category-2.jpg",
    count: "80+ Items",
  },
  {
    name: "ACCESSORIES",
    description: "액세서리",
    image: "/images/category-3.jpg",
    count: "60+ Items",
  },
]

export function CategorySection() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        {/* Section header */}
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <p className="text-xs tracking-[0.3em] text-accent">CATEGORIES</p>
          <h2 className="font-serif text-3xl text-foreground lg:text-4xl">
            Shop by Category
          </h2>
        </div>

        {/* Category grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="#"
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={category.image}
                alt={category.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/30 transition-colors duration-300 group-hover:bg-foreground/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
                <p className="text-xs tracking-[0.2em] text-card-foreground/70">
                  {category.count}
                </p>
                <h3 className="mt-1 text-lg tracking-[0.3em] text-card">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-sm text-card/80">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
