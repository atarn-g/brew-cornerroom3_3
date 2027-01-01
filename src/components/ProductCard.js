import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({
  id,
  name,
  description,
  price,
  inStock,
  category,
  image,
}) {
  const isLocalImage = typeof image === "string" && image.startsWith("/");

  return (
    <article
      className={`group relative flex h-full flex-col border transition-[border-color,transform] duration-200 ease-out ${
        inStock
          ? "border-brand-300 bg-surface hover:-translate-y-1 hover:border-brand-600"
          : "border-brand-300 bg-brand-50/70"
      }`}
    >
      {/* Editorial 4:3 visual frame */}
      <Link
        href={`/menu/${id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-tint"
      >
        {isLocalImage ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover object-center transition-transform duration-300 ease-out ${
              inStock ? "group-hover:scale-105" : "opacity-45 grayscale-[30%]"
            }`}
          />
        ) : (
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out ${
              inStock ? "group-hover:scale-105" : "opacity-45 grayscale-[30%]"
            }`}
          />
        )}
        <span
          className={`absolute top-3 left-3 z-10 border border-brand-300 bg-surface/90 px-2 py-0.5 text-[11px] text-brand-700 ${
            inStock ? "" : "opacity-60"
          }`}
        >
          {category}
        </span>
        {!inStock && (
          <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <span className="sold-out-sticker">
              <span className="sold-out-tape" aria-hidden="true" />
              ของหมดชั่วคราว
            </span>
          </span>
        )}
      </Link>

      <div
        className={`flex flex-1 flex-col p-5 text-center ${
          inStock ? "" : "opacity-60"
        }`}
      >
        <h3 className="font-serif text-xl font-medium text-brand-900">
          <Link
            href={`/menu/${id}`}
            className="transition-colors hover:text-brand-600"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>

        <div className="mt-auto pt-4">
          <div className="mx-auto mb-4 h-px w-10 bg-brand-300" />
          <p className="text-sm font-medium text-brand-900">{price} บาท</p>

          <div className="mt-3 flex items-center justify-center gap-2">
            {inStock ? (
              <Button>สั่งเลย</Button>
            ) : (
              <span className="border border-brand-300 px-3 py-1.5 text-xs text-ink-muted">
                หมดชั่วคราว
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-brand-200 pt-3">
            <LikeButton />
            <QuantityPicker />
          </div>
        </div>
      </div>
    </article>
  );
}
