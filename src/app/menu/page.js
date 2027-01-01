import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = { title: "เมนู | Atarn cafee" };

export default function MenuPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <h1 className="ruled-heading font-serif text-3xl font-normal italic text-brand-900 sm:text-4xl">
        เมนูทั้งหมด
      </h1>
      <p className="mx-auto mt-4 max-w-md text-center text-sm text-ink-muted">
        เลือกเครื่องดื่มและเบเกอรี่ที่คุณชื่นชอบจากร้าน Atarn cafee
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
    </main>
  );
}
