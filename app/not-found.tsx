import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">
        Nothing here, <span className="serif-accent text-accent-bright">slowly</span> or otherwise.
      </h1>
      <p className="mt-5 text-[17px] text-muted">That page doesn&apos;t exist (or never did).</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/guides" className="btn btn-secondary">Guides</Link>
      </div>
    </div>
  );
}
