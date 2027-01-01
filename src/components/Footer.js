export default function Footer({ owner }) {
  return (
    <footer className="bg-brand-950 p-6 text-center text-sm text-brand-100">
      <p>© Brew Corner · {owner}</p>
      <p data-credits className="mt-2 text-xs text-brand-200/80">
        Photographs:{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Almond_croissant_-_Workshop_Coffee_Lab_2025-06-27.jpg"
          className="underline underline-offset-2 hover:text-brand-50"
        >
          Andy Li
        </a>{" "}
        (CC0, Wikimedia Commons),{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:%22_13_ITALY_Chocolate_melted_-_italian_premium_chocolate_top_quality.JPG"
          className="underline underline-offset-2 hover:text-brand-50"
        >
          Andrea Pavanello
        </a>{" "}
        (CC BY-SA 3.0 it, Wikimedia Commons)
      </p>
    </footer>
  );
}
