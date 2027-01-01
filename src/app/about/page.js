export const metadata = { title: "เกี่ยวกับร้าน | Atarn cafee" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-center">
      <h1 className="ruled-heading font-serif text-3xl font-normal italic text-brand-900 sm:text-4xl">
        เกี่ยวกับร้าน
      </h1>
      <div className="mt-10 border border-brand-100 bg-surface p-8 sm:p-12">
        <p className="text-base leading-relaxed text-ink-muted">
          Atarn cafee (Brew Corner) คือร้านกาแฟสมมติที่ใช้เป็นโปรเจกต์ตัวอย่างในวิชาการพัฒนาเว็บแอปพลิเคชันสมัยใหม่
          ข้อมูลทั้งหมดเป็นข้อมูลสมมติ เปิดให้บริการทุกวัน เวลา 07:00 – 19:00 น. (เวลาสมมติ)
        </p>
      </div>
    </main>
  );
}
