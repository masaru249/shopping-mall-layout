"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Search, ShoppingBag, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navLinks = [
  { label: "NEW", href: "#" },
  { label: "BEST", href: "#" },
  { label: "CLOTHING", href: "#" },
  { label: "SHOES", href: "#" },
  { label: "ACCESSORIES", href: "#" },
  { label: "BRAND", href: "#" },
]

export function SiteHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2">
          <p className="text-xs tracking-widest">
            WELCOME — FIRST ORDER 10% OFF
          </p>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          {/* Mobile menu */}
          <div className="flex items-center lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">메뉴 열기</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 bg-background p-0">
                <div className="flex flex-col gap-0 pt-12">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="border-b border-border px-6 py-4 text-sm tracking-widest text-foreground transition-colors hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="font-serif text-2xl tracking-[0.3em] text-foreground lg:text-3xl">
              MAISON
            </h1>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex lg:items-center lg:gap-8" aria-label="메인 내비게이션">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs tracking-[0.2em] text-foreground transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
              <span className="sr-only">검색</span>
            </Button>
            <Button variant="ghost" size="icon" className="hidden text-foreground sm:flex">
              <User className="h-5 w-5" />
              <span className="sr-only">마이페이지</span>
            </Button>
            <Button variant="ghost" size="icon" className="relative text-foreground">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] text-accent-foreground">
                0
              </span>
              <span className="sr-only">장바구니</span>
            </Button>
          </div>
        </div>

        {/* Search bar - expandable */}
        {isSearchOpen && (
          <div className="border-t border-border px-4 py-4 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="검색어를 입력하세요..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
