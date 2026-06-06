import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-24 text-center sm:py-32">
      <h1 className="text-4xl font-semibold text-primary">Sayfa bulunamadı</h1>
      <p className="mt-4 text-primary/65">
        Aradığınız sayfa mevcut değil veya taşınmış olabilir.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-muted"
      >
        Anasayfaya dön
      </Link>
    </div>
  );
}
