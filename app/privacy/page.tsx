import type { Metadata } from "next";
import Link from "next/link";

import { Crumbs, CtaPanel } from "@/components/blocks";
import { pageMetadata } from "@/lib/metadata";
import { contact } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What Refpaw collects when you request a commission, why we keep it, and how to ask us to delete it.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="pagehead atmosphere">
        <div className="wrap">
          <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
          <p className="eyebrow">Privacy</p>
          <h1 className="h-hero" style={{ fontSize: "clamp(2.3rem,4.4vw,3.4rem)" }}>
            What we do with your information
          </h1>
          <p className="lead">
            The commission form asks for a name, an email, an optional chat handle, a
            description of your character, and any reference files you choose to upload.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap prose" style={{ maxWidth: 760 }}>
          <h2>Why we ask</h2>
          <p>
            We use that information to reply with a quote, to let the artist draw the
            character, and to deliver the finished files. The artist sees the brief they need
            to do the work. We do not sell the information, and we do not use it for
            advertising profiles.
          </p>
          <h2>Payment</h2>
          <p>
            When a commission is paid, the card payment is taken through a checkout link. Do
            not email a card number to Refpaw. The checkout provider processes the card. We
            keep the fact of the payment so we know the order is paid.
          </p>
          <h2>How long we keep it</h2>
          <p>
            We keep the brief and the files for as long as we need them to quote, draw and
            deliver the commission, and to answer a question about that order. Email{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a> if you want a copy of what
            we hold or if you want it deleted. We will delete what we no longer need for an
            open order or a legal record.
          </p>
          <h2>The form</h2>
          <p>
            The request form emails your brief to{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>. Reference images
            attached to the form are included in that email. The form uses Google
            reCAPTCHA to block spam. Google receives the technical data it needs to
            score that request. The{" "}
            <Link href="/terms">terms of service</Link> cover the commission itself.
          </p>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
