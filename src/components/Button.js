export default function Button({ children }) {
  const styles =
    "border border-brand-900 bg-brand-900 px-4 py-2 text-xs font-medium text-brand-50 transition-colors hover:border-brand-700 hover:bg-brand-700";

  return <button className={styles}>{children}</button>;
}
