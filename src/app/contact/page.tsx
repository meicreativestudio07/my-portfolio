import type { Metadata } from "next";

import { PageReady } from "@/components/layout/page-ready";
import { ContactForm } from "@/features/contact/components/contact-form";
import { DEFAULT_SITE_TITLE } from "@/lib/site-metadata";

const LINE_URL = "https://lin.ee/qwsiPda";

const title = "Contact";
const description =
  "撮影のご相談・お見積もりなど、お気軽にお問い合わせください。";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: DEFAULT_SITE_TITLE,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const ContactPage = () => (
  <main className="contact site-shell">
    <PageReady />

    <div className="contact__head">
      <h1 className="contact__title" data-reveal="text">
        Contact
      </h1>
      <p className="contact__lede" data-reveal="text">
        撮影のご相談・お見積もりなど、お気軽にお問い合わせください。
        <br className="pc-only" />
        ご相談・お申し込みは、公式LINEが一番スムーズです。
        <br className="pc-only" />
        メールフォームからも承ります。ご入力いただいたメールアドレス宛にご返信いたします。
      </p>
      <a
        className="contact__action"
        data-reveal="text"
        href={LINE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        公式LINEで相談する
      </a>
    </div>

    <ContactForm />
  </main>
);

export default ContactPage;
