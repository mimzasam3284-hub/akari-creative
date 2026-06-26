import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ember-glow/15 bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl tracking-widest text-cream">
              灯 <span className="text-ember-light">AKARI</span>
            </p>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-cream/50">
              小さな灯りが、ブランドの輪郭を照らす。
              映像とデザインで、想いに形を与える制作会社です。
            </p>
          </div>

          <div className="font-body text-sm text-cream/60">
            <p className="mb-3 tracking-widest text-ember-glow/70">SITEMAP</p>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-ember-light">Home</Link></li>
              <li><Link href="/works" className="hover:text-ember-light">Works</Link></li>
              <li><Link href="/about" className="hover:text-ember-light">About</Link></li>
              <li><Link href="/service" className="hover:text-ember-light">Service</Link></li>
              <li><Link href="/contact" className="hover:text-ember-light">Contact</Link></li>
            </ul>
          </div>

          <div className="font-body text-sm text-cream/60">
            <p className="mb-3 tracking-widest text-ember-glow/70">CONTACT</p>
            <p>info@akari-creative.jp</p>
            <p className="mt-1">03-0000-0000</p>
            <p className="mt-3 text-cream/40">東京都渋谷区 1-2-3 AKARIビル 5F</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ember-glow/10 pt-6 text-xs text-cream/35 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Akari Creative Inc.</p>
          <p className="tracking-widest">VIDEO &amp; DESIGN PRODUCTION</p>
        </div>
      </div>
    </footer>
  );
}
