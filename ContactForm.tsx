"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-ember-light/30 bg-ember-light/5 p-10 text-center">
        <p className="font-display text-xl text-cream">送信しました</p>
        <p className="mt-3 font-body text-sm leading-relaxed text-cream/60">
          お問い合わせいただきありがとうございます。
          内容を確認のうえ、2営業日以内に担当者よりご連絡いたします。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="お名前" name="name" required />
        <Field label="会社名" name="company" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="メールアドレス" name="email" type="email" required />
        <Field label="電話番号" name="tel" type="tel" />
      </div>

      <div>
        <label className="mb-2 block font-body text-xs tracking-widest text-cream/60">
          ご相談内容
        </label>
        <select
          name="topic"
          className="w-full rounded-sm border border-cream/20 bg-transparent px-4 py-3 font-body text-sm text-cream focus:border-ember-light focus:outline-none"
          defaultValue="brand-film"
        >
          <option className="bg-ink" value="brand-film">ブランドフィルム</option>
          <option className="bg-ink" value="commercial">商品・サービスPR</option>
          <option className="bg-ink" value="design">グラフィック・Webデザイン</option>
          <option className="bg-ink" value="branding">ブランディング設計</option>
          <option className="bg-ink" value="other">その他</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-body text-xs tracking-widest text-cream/60">
          お問い合わせ内容 <span className="text-ember-light">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="ご相談内容、ご予算、ご希望の納期などをご記入ください。"
          className="w-full rounded-sm border border-cream/20 bg-transparent px-4 py-3 font-body text-sm text-cream placeholder:text-cream/30 focus:border-ember-light focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-ember-light px-8 py-3 font-body text-sm font-medium text-ink transition-transform hover:scale-105 hover:bg-ember-glow"
      >
        送信する
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block font-body text-xs tracking-widest text-cream/60">
        {label} {required && <span className="text-ember-light">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-sm border border-cream/20 bg-transparent px-4 py-3 font-body text-sm text-cream placeholder:text-cream/30 focus:border-ember-light focus:outline-none"
      />
    </div>
  );
}
