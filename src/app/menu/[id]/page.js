import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

// บอก Next.js ว่าตอน build ให้สร้างหน้าของ id ไหนบ้าง (ต้องเป็น string)
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14">
      <Link
        href="/menu"
        className="text-sm text-brand-600 underline-offset-4 transition-colors hover:text-brand-900 hover:underline"
      >
        กลับไปหน้าเมนู
      </Link>
      <div className="mt-6 grid grid-cols-1 border border-brand-100 bg-surface sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="relative min-h-60 overflow-hidden bg-surface-tint">
          {product.image.startsWith("/") ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              className={`object-cover object-center ${
                product.inStock ? "" : "opacity-45 grayscale-[30%]"
              }`}
            />
          ) : (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover object-center ${
                product.inStock ? "" : "opacity-45 grayscale-[30%]"
              }`}
            />
          )}
          {!product.inStock && (
            <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <span className="sold-out-sticker sold-out-sticker-lg">
                <span className="sold-out-tape" aria-hidden="true" />
                ของหมดชั่วคราว
              </span>
            </span>
          )}
        </div>
        <div className="p-8">
          <span className="inline-block border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700">
            {product.category}
          </span>
          <h1 className="mt-4 font-serif text-3xl font-normal italic text-brand-900">
            {product.name}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {product.description}
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex border-b border-brand-100 pb-2">
              <dt className="w-28 text-ink-muted">หมวด</dt>
              <dd className="text-brand-900">{product.category}</dd>
            </div>
            <div className="flex border-b border-brand-100 pb-2">
              <dt className="w-28 text-ink-muted">ราคา</dt>
              <dd className="font-medium text-brand-900">
                {product.price} บาท
              </dd>
            </div>
            <div className="flex border-b border-brand-100 pb-2">
              <dt className="w-28 text-ink-muted">สถานะ</dt>
              <dd className="text-brand-900">
                {product.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </main>
  );
}
