import Link from "next/link"

const footerLinks = {
  shop: {
    title: "SHOP",
    links: [
      { label: "New Arrivals", href: "#" },
      { label: "Best Sellers", href: "#" },
      { label: "Clothing", href: "#" },
      { label: "Shoes", href: "#" },
      { label: "Accessories", href: "#" },
    ],
  },
  about: {
    title: "ABOUT",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Brand Philosophy", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  help: {
    title: "HELP",
    links: [
      { label: "FAQ", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        {/* Top section */}
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="font-serif text-2xl tracking-[0.3em]">
              MAISON
            </Link>
            <p className="text-xs leading-relaxed text-primary-foreground/60">
              {"40대 남성을 위한 프리미엄 라이프스타일 셀렉트샵. 시간이 지나도 변하지 않는 가치를 추구합니다."}
            </p>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <h3 className="text-xs tracking-[0.2em]">{section.title}</h3>
              <nav className="flex flex-col gap-2.5" aria-label={section.title}>
                {section.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-xs text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-primary-foreground/10" />

        {/* Bottom section */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-primary-foreground/40">
            {"© 2026 MAISON. All rights reserved."}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-primary-foreground/40 transition-colors hover:text-primary-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-primary-foreground/40 transition-colors hover:text-primary-foreground"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
