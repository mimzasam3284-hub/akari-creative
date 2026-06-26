import Link from "next/link";
import FlameDivider from "@/components/FlameDivider";
import Eyebrow from "@/components/Eyebrow";

const EMBERS = [
  { left: "8%", delay: "0s", size: "3px" },
  { left: "22%", delay: "1.4s", size: "2px" },
  { left: "41%", delay: "0.6s", size: "4px" },
  { left: "63%", delay: "2.1s", size: "2px" },
  { left: "78%", delay: "0.9s", size: "3px" },
  { left: "91%", delay: "1.8s", size: "2px" },
];

const SERVICES = [
  {
    no: "映像",
    en: "VIDEO",
    title: "企画から編集まで",
    desc: "ブランドムービー、商品PR、MV制作まで。企画・撮影・編集をワンストップで。",
  },
  {
    no: "デザイン",
    en: "DESIGN",
    title: "ブランドの輪郭を描く",
    desc: "ロゴ、グラフィック、Webデザイン。一貫した世界観を構築します。",
  },
  {
    no: "企画",
    en: "PLANNING",
    title: "想いを言葉にする",
    desc: "コンセプト設計からコピーライティングまで、伝わる理由をつくります。",
  },
];

const WORKS_PREVIEW = [
  { title: "MIRAI BRAND FILM", category: "Brand Film", year: "2025" },
  { title: "SORA PRODUCT LAUNCH", category: "Commercial", year: "2025" },
  { title: "HANABI MUSIC VIDEO", category: "Music Video", year: "2024" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-canvas bg-grain">
        {/* Ambient embers */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {EMBERS.map((e, i) => (
            <span
              key={i}
              className="absolute bottom-0 animate-drift rounded-full bg-ember-glow"
              style={{
                left: e.left,
                width: e.size,
                height: e.size,
                animationDelay: e.delay,
                boxShadow: "0 0 8px 2px rgba(255,176,102,0.7)",
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />
        <div className="absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-ember-base/20 blur-[120px]" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-32 md:px-10">
          <p className="mb-6 font-display text-sm tracking-widest2 text-ember-glow">
            VIDEO &amp; DESIGN PRODUCTION
          </p>
          <h1 className="text-balance font-display text-4xl leading-[1.35] text-cream sm:text-5xl md:text-6xl md:leading-[1.3]">
            小さな灯りが、
            <br />
            ブランドの輪郭を照らす。
          </h1>
          <FlameDivider className="my-8 justify-start" />
          <p className="max-w-md font-body text-sm leading-relaxed text-cream/70 md:text-base">
            Akari Creativeは、映像とデザインで企業やブランドの想いに
            形を与える制作会社です。一つひとつの言葉と画に向き合い、
            静かに、しかし確かに伝わる表現をつくります。
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/works"
              className="rounded-full bg-ember-light px-7 py-3 font-body text-sm font-medium text-ink transition-transform hover:scale-[1.03] hover:bg-ember-glow"
            >
              実績を見る
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-cream/30 px-7 py-3 font-body text-sm text-cream transition-colors hover:border-ember-light hover:text-ember-light"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICE PREVIEW */}
      <section className="bg-ember-deep px-6 py-24 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Eyebrow en="SERVICE" jp="サービス内容" />
          <h2 className="mt-5 font-display text-2xl text-cream md:text-3xl">
            映像とデザイン、その両方を一つのチームで。
          </h2>

          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-cream/10 bg-cream/10 md:grid-cols-3">
            {SERVICES.map((s) => (
              <div key={s.en} className="bg-ember-deep p-8 transition-colors hover:bg-canvas/60">
                <p className="font-display text-xs tracking-widest2 text-ember-light">{s.en}</p>
                <p className="mt-1 font-display text-lg text-cream/50">{s.no}</p>
                <h3 className="mt-6 font-display text-xl text-cream">{s.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-cream/60">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-right">
            <Link
              href="/service"
              className="font-body text-sm text-cream/80 underline decoration-ember-light/50 decoration-1 underline-offset-4 transition-colors hover:text-ember-light"
            >
              サービスの詳細を見る →
            </Link>
          </div>
        </div>
      </section>

      {/* WORKS PREVIEW */}
      <section className="bg-canvas px-6 py-24 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Eyebrow en="WORKS" jp="制作実績" />
          <h2 className="mt-5 font-display text-2xl text-cream md:text-3xl">
            選ばれた、いくつかの仕事。
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {WORKS_PREVIEW.map((w) => (
              <Link
                key={w.title}
                href="/works"
                className="group block overflow-hidden rounded-sm border border-ember-glow/15"
              >
                <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-ember-deep via-ink to-ink">
                  <span className="font-display text-xs tracking-widest text-ember-glow/50">
                    PLAY
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ember-light bg-ink/60">
                      <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-ember-light" />
                    </span>
                  </span>
                </div>
                <div className="bg-ink/40 p-5">
                  <p className="font-display text-base text-cream">{w.title}</p>
                  <p className="mt-1 font-body text-xs tracking-wide text-cream/50">
                    {w.category} — {w.year}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-right">
            <Link
              href="/works"
              className="font-body text-sm text-cream/80 underline decoration-ember-light/50 decoration-1 underline-offset-4 transition-colors hover:text-ember-light"
            >
              すべての実績を見る →
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW / CTA */}
      <section className="relative overflow-hidden bg-ember-base px-6 py-24 md:px-10">
        <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-ember-light/20 blur-[100px]" />
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow en="ABOUT" jp="私たちについて" />
          <h2 className="mt-6 font-display text-2xl leading-relaxed text-cream md:text-3xl">
            灯りは、誰かのために
            <br className="hidden md:block" />
            ともされるもの。
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-sm leading-relaxed text-cream/80">
            私たちは「Akari」という名前に、ブランドの本質を見つけ出し
            静かに照らすという想いを込めています。クリエイティブの力で、
            あなたの事業の輪郭をくっきりと描きます。
          </p>
          <div className="mt-8">
            <Link
              href="/about"
              className="rounded-full bg-ink px-7 py-3 font-body text-sm text-cream transition-colors hover:bg-ink/80"
            >
              私たちについて詳しく
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
