import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <div className="bg-background">
      {/* Full-bleed atmospheric hero matching the editorial reference */}
      <header className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-brand-950 pt-24 pb-16 sm:min-h-[640px] lg:min-h-[720px]">
        <Image
          src="/cafe-hero.jpg"
          alt="บรรยากาศภายในร้าน Atarn cafee"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-brand-50">
          <h1 className="font-serif text-4xl font-normal italic leading-tight tracking-wide text-brand-50 sm:text-6xl">
            เริ่มต้นวันดี ๆ ที่ Atarn cafee
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-brand-100/95 sm:text-lg">
            เทสจ้าาาาา
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/menu"
              className="hero-cta-ghost px-8 py-2.5 text-sm font-medium tracking-wide"
            >
              ดูเมนู
            </Link>
            <Link
              href="/about"
              className="border border-transparent px-5 py-2.5 text-sm text-brand-100 underline-offset-4 transition-colors hover:text-brand-50 hover:underline"
            >
              เกี่ยวกับร้าน
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Menu Section with ruled italic serif heading */}
      <main id="menu" className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="ruled-heading font-serif text-3xl font-normal italic text-brand-900 sm:text-4xl">
            เมนูแนะนำ
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-ink-muted sm:text-base">
            คัดสรรกาแฟ ชา และเบเกอรี่โทนอบอุ่น พร้อมเสิร์ฟทุกวันในบรรยากาศสบาย ๆ
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                inStock={product.inStock}
                category={product.category}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
