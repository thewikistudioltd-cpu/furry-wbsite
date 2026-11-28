"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Note } from "@/components/blocks";
import { Tbc } from "@/components/Tbc";
import { contact, site, vars } from "@/lib/site";

const SITE_KEY_URL = "/api/recaptcha/";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

function loadRecaptcha(siteKey: string) {
  if (window.grecaptcha) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("recaptcha"));
    document.head.appendChild(script);
  });
}

async function recaptchaToken(siteKey: string) {
  await loadRecaptcha(siteKey);
  const grecaptcha = window.grecaptcha;
  if (!grecaptcha) throw new Error("recaptcha");
  return new Promise<string>((resolve, reject) => {
    grecaptcha.ready(() => {
      grecaptcha.execute(siteKey, { action: "commission" }).then(resolve).catch(reject);
    });
  });
}

const PRODUCTS = [
  { value: "ref-sheet", label: "Ref sheet", price: vars.price_sheet_simple },
  { value: "icon", label: "Icon", price: vars.price_icon_flat },
  { value: "stickers", label: "Sticker pack", price: vars.price_stickers_6 },
  { value: "bundle", label: "First fursona bundle", price: vars.price_bundle },
];

export function OrderForm() {
  /**
   * Links such as /start?product=icon and /start?artist=lunaflare come from the
   * product and artist pages, so the visitor does not pick twice. The page is a
   * prerendered page, so the parameters only exist on the client — the Suspense
   * boundary in page.tsx covers the prerender.
   */
  const params = useSearchParams();
  const preProduct = params.get("product") ?? "";
  const preArtist = params.get("artist") ?? "";

  const [product, setProduct] = useState(
    PRODUCTS.some((x) => x.value === preProduct) ? preProduct : "",
  );
  const [artist, setArtist] = useState(
    site.artists.some((x) => x.slug === preArtist) ? preArtist : "",
  );
  const [siteKey, setSiteKey] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent || error) statusRef.current?.focus();
  }, [sent, error]);

  useEffect(() => {
    let active = true;
    fetch(SITE_KEY_URL)
      .then((response) => response.json())
      .then((data: { siteKey?: string }) => {
        if (active && data.siteKey) setSiteKey(data.siteKey);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const files = form.querySelector<HTMLInputElement>("#refs")?.files;
    if (files && files.length > 3) {
      setError("Attach up to 3 reference images.");
      return;
    }
    if (files) {
      for (const file of files) {
        if (file.size > 1_000_000) {
          setError("Each reference image must be under 1 MB so it can be emailed.");
          return;
        }
      }
    }

    if (!siteKey) {
      setError(`The form is not ready yet. Email ${contact.email} instead.`);
      return;
    }

    setSending(true);
    try {
      const body = new FormData(form);
      body.set("recaptchaToken", await recaptchaToken(siteKey));
      const response = await fetch("/api/commission/", { method: "POST", body });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setError(data?.error || `The request could not be sent. Email ${contact.email} instead.`);
        return;
      }
      setSent(true);
    } catch {
      setError(`The request could not be sent. Email ${contact.email} instead.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="card" style={{ padding: 32 }} onSubmit={onSubmit}>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      />
      <div className="field">
        <span
          id="product-label"
          style={{ display: "block", fontWeight: 700, fontSize: 15, marginBottom: 6 }}
        >
          What would you like?
        </span>
        <div className="choice-grid" role="radiogroup" aria-labelledby="product-label">
          {PRODUCTS.map((p) => (
            <label className="choice" key={p.value}>
              <input
                type="radio"
                name="product"
                value={p.value}
                required
                checked={product === p.value}
                onChange={() => setProduct(p.value)}
              />
              <span>
                <span className="choice-title">{p.label}</span>
                <span className="choice-meta">
                  <Tbc>{`From $${p.price}`}</Tbc>
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="artist">Which artist?</label>
        <select
          className="select"
          id="artist"
          name="artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
        >
          <option value="">No preference &mdash; match me to someone</option>
          {site.artists.map((a) => (
            <option value={a.slug} key={a.slug}>
              {a.name} &mdash; {a.status.toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="character">Your character&rsquo;s name and species</label>
        <input
          className="input"
          id="character"
          name="character"
          type="text"
          required
          placeholder="Milo, gray wolf"
        />
      </div>

      <div className="field">
        <label htmlFor="describe">Describe your character</label>
        <span className="hint">
          Colors, markings, personality, anything you want us to get right.
        </span>
        <textarea className="textarea" id="describe" name="describe" required />
      </div>

      <div className="field">
        <label htmlFor="refs">Reference images</label>
        <span className="hint">
          Old drawings, photos, color samples. Optional, up to 3 images, 1 MB each.
        </span>
        <input
          className="input"
          id="refs"
          name="refs"
          type="file"
          multiple
          accept="image/*"
          style={{ padding: "11px 14px" }}
        />
      </div>

      <div className="field">
        <label htmlFor="avoid">Anything we should avoid?</label>
        <span className="hint">Optional.</span>
        <textarea
          className="textarea"
          id="avoid"
          name="avoid"
          style={{ minHeight: 90 }}
        />
      </div>

      <div className="field">
        <label htmlFor="name">Your name or handle</label>
        <input className="input" id="name" name="name" type="text" required />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input className="input" id="email" name="email" type="email" required />
      </div>

      <div className="field">
        <label htmlFor="chat">Telegram or Discord handle</label>
        <span className="hint">Optional. Only used to talk about this order.</span>
        <input className="input" id="chat" name="chat" type="text" />
      </div>
      <div className="field">
      <label htmlFor="source">How did you hear about us?</label>
        <span className="hint">Optional. Helps us know where to post more art.</span>
        <select className="select" id="source" name="source" defaultValue="">
        <option value="">Prefer not to say</option>
          <option value="google">Google search</option>
          <option value="bluesky">Bluesky</option>
          <option value="instagram">Instagram</option>
          <option value="facebook">Facebook</option>
          <option value="pinterest">Pinterest</option>
          <option value="reddit">Reddit</option>
          <option value="x">X (Twitter)</option>
          <option value="tiktok">TikTok</option>
          <option value="kofi">Ko-fi</option>
          <option value="friend">A friend told me</option>
          <option value="other">Somewhere else</option>
        </select>
      </div>

      <div className="field">
        <label className="checkbox">
          <input type="checkbox" name="agree" required />
          <span>
            I have read the{" "}
            <a
              href="/terms"
              style={{ color: "var(--blue-ink)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              terms of service
            </a>{" "}
            and the{" "}
            <a
              href="/privacy"
              style={{ color: "var(--blue-ink)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              privacy policy
            </a>
            . This is a SFW request.
          </span>
        </label>
      </div>

      <button className="btn btn-primary btn-block" type="submit" disabled={sending || sent}>
        {sending ? "Sending…" : "Send my request"}
      </button>
      <p className="hint" style={{ marginTop: 12 }}>
        Protected by reCAPTCHA. The Google{" "}
        <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://policies.google.com/terms" rel="noopener noreferrer" target="_blank">
          Terms of Service
        </a>{" "}
        apply.
      </p>

      {(sent || error) && (
        <div ref={statusRef} tabIndex={-1} style={{ marginTop: 20 }}>
          <Note>
            {sent ? (
              <Tbc>
                {`Got it. Your artist will reply to your email within ${vars.reply_time} with a quote and a date.`}
              </Tbc>
            ) : (
              error
            )}
          </Note>
        </div>
      )}
    </form>
  );
}
