"use client"

import { Button } from "@/components/ui/button"

export function NewsletterSection() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="text-xs tracking-[0.3em] text-accent">NEWSLETTER</p>
          <h2 className="font-serif text-3xl text-foreground lg:text-4xl">
            Stay in the Loop
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {"새로운 컬렉션과 독점 혜택 소식을 가장 먼저 받아보세요."}
          </p>
          <form
            className="mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="이메일 주소를 입력하세요"
              className="flex-1 border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              aria-label="이메일 주소"
            />
            <Button
              type="submit"
              className="bg-primary px-8 py-3 text-xs tracking-[0.2em] text-primary-foreground hover:bg-accent hover:text-accent-foreground"
            >
              SUBSCRIBE
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
