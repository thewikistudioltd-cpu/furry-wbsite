import type { Metadata } from "next";
import Link from "next/link";

import { Crumbs, CtaPanel } from "@/components/blocks";
import { Tbc } from "@/components/Tbc";
import { pageMetadata } from "@/lib/metadata";
import { vars } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Furry Commission Prices: Sheets, Icons, Stickers",
  description:
    "Listed Refpaw prices for furry ref sheets, icons, Telegram stickers and the first fursona bundle. You get a written quote before you pay.",
  path: "/furry-commission-prices",
});

const groups = [
  {
    title: "Ref sheets",
    href: "/furry-ref-sheet-commission",
    cta: "See ref sheets",
    rows: [
      ["Simple", vars.price_sheet_simple, "Flat color, front and back, palette with hex codes"],
      ["Standard", vars.price_sheet_standard, "Shading, two expressions and detail callouts"],
      ["Fursuit-ready", vars.price_sheet_fursuit, "Side view, paws, tail and fabric color notes"],
    ],
  },
  {
    title: "Icons",
    href: "/furry-icon-commission",
    cta: "See icons",
    rows: [
      ["Flat color", vars.price_icon_flat, "A headshot for small profile pictures"],
      ["Shaded", vars.price_icon_shaded, "The same headshot with shading"],
      ["Matching pair", vars.price_icon_pair, "Two shaded icons in one style"],
    ],
  },
  {
    title: "Sticker packs",
    href: "/furry-telegram-sticker-commission",
    cta: "See sticker packs",
    rows: [
      ["Six stickers", vars.price_stickers_6, "Transparent 512px files"],
      ["Twelve stickers", vars.price_stickers_12, "A wider set of expressions"],
      ["Twenty-four stickers", vars.price_stickers_24, "Room for the rarer faces"],
    ],
  },
];

export default function PricesPage() {
  return (
    <>
      <section className="pagehead atmosphere">
        <div className="wrap">
          <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Prices" }]} />
          <p className="eyebrow eyebrow-blue">Prices</p>
          <h1 className="h-hero" style={{ fontSize: "clamp(2.3rem,4.4vw,3.4rem)" }}>
            Furry commission prices
          </h1>
          <p className="lead">
            These are the listed starting prices, in US dollars. You get a written quote and
            a delivery date before you pay anything.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap" style={{ maxWidth: 860 }}>
          {groups.map((group) => (
            <section key={group.title} style={{ marginBottom: 48 }}>
              <h2 className="h-section">{group.title}</h2>
              <table className="queue-table">
                <thead>
                  <tr>
                    <th>Tier</th>
                    <th>Listed price</th>
                    <th>What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(([tier, price, covers]) => (
                    <tr key={tier}>
                      <td>{tier}</td>
                      <td>
                        <Tbc>{`$${price}`}</Tbc>
                      </td>
                      <td>{covers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="btn-row" style={{ marginTop: 16 }}>
                <Link className="btn btn-ghost btn-sm" href={group.href}>
                  {group.cta}
                </Link>
              </div>
            </section>
          ))}

          <h2 className="h-section">Bundle and add-on</h2>
          <p>
            <Tbc>
              {`The first fursona bundle is $${vars.price_bundle} for a ref sheet, an icon and six stickers from one artist. Designing a character from scratch adds $${vars.price_design_addon}.`}
            </Tbc>
          </p>
          <div className="btn-row">
            <Link className="btn btn-ghost btn-sm" href="/first-fursona-bundle">
              See the bundle
            </Link>
            <Link className="btn btn-ghost btn-sm" href="/blog/furry-ref-sheet-cost">
              How ref sheet prices work
            </Link>
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
