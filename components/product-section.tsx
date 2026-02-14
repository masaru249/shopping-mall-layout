"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "캐시미어 블렌드 니트",
    brand: "MAISON",
    price: "189,000",
    image: "/images/product-1.jpg",
    isNew: true,
  },
  {
    id: 2,
    name: "클래식 오토매틱 워치",
    brand: "HERITAGE",
    price: "450,000",
    image: "/images/product-2.jpg",
    isNew: false,
  },
  {
    id: 3,
    name: "이탈리안 레더 백",
    brand: "MAISON",
    price: "320,000",
    image: "/images/product-3.jpg",
    isNew: true,
  },
  {
    id: 4,
    name: "아비에이터 선글라스",
    brand: "OPTIQUE",
    price: "240,000",
    image: "/images/product-4.jpg",
    isNew: false,
  },
]

export function ProductSection() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        {/* Section header */}
        <div className="mb-12 flex items-end justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.3em] text-accent">CURATED</p>
            <h2 className="font-serif text-3xl text-foreground lg:text-4xl">
              Best Sellers
            </h2>
          </div>
          <Link
            href="#"
            className="hidden text-xs tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            VIEW ALL
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group">
              <Link href="#" className="relative block aspect-[3/4] overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.isNew && (
                  <span className="absolute left-3 top-3 bg-accent px-2 py-1 text-[10px] tracking-widest text-accent-foreground">
                    NEW
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 h-8 w-8 bg-background/80 text-foreground opacity-0 transition-opacity hover:bg-background group-hover:opacity-100"
                >
                  <Heart className="h-4 w-4" />
                  <span className="sr-only">위시리스트에 추가</span>
                </Button>
              </Link>
              <div className="mt-3 flex flex-col gap-1">
                <p className="text-[10px] tracking-[0.2em] text-muted-foreground">
                  {product.brand}
                </p>
                <h3 className="text-sm text-foreground">{product.name}</h3>
                <p className="text-sm font-medium text-foreground">
                  {"₩"}{product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile view all link */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href="#"
            className="border-b border-foreground pb-1 text-xs tracking-[0.2em] text-foreground"
          >
            VIEW ALL
          </Link>
        </div>
      </div>
    </section>
  )
}
