"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/utils";
import { mailtoHref, siteConfig } from "@/lib/site";

export default function CartPage() {
  const { lines, updateQty, removeLine, subtotalCents, clear } = useCart();
  const quoteBody = lines
    .map((line) => {
      const selections = [line.finish, line.color, line.hearth]
        .filter(Boolean)
        .join(" / ");
      return `${line.qty} × ${line.name} (${line.sku})${
        selections ? ` — ${selections}` : ""
      }`;
    })
    .join("\n");
  const quoteHref = mailtoHref(
    siteConfig.tradeSalesEmail,
    "Hearthline quote request",
    `Please quote the following Hearthline items:\n\n${quoteBody}\n\nDestination ZIP:\nCommercial dock or liftgate/residential:\nRequested delivery window:\nCompany:\nContact name:\nPhone:`
  );

  if (lines.length === 0) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-2xl font-bold text-ink">Your cart is empty</h1>
        <p className="mt-2 text-ink-soft">
          Browse the catalog to add mantels to your order.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center rounded-sm bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-steel-dark"
        >
          View Catalog
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-16 grid lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2">
        <h1 className="text-2xl font-bold text-ink mb-6">Quote Request</h1>
        <div className="divide-y divide-line border-y border-line">
          {lines.map((line) => (
            <div key={line.lineKey ?? line.slug} className="py-4 flex items-center gap-4">
              <div className="flex-1">
                <Link href={`/products/${line.slug}`} className="font-medium text-ink hover:text-ember-dark">
                  {line.name}
                </Link>
                <p className="text-xs text-ink-soft">SKU {line.sku}</p>
              </div>
              <input
                type="number"
                min={0}
                value={line.qty}
                onChange={(e) => updateQty(line.lineKey ?? line.slug, Number(e.target.value))}
                className="w-16 rounded-sm border border-line px-2 py-1 text-sm"
              />
              <span className="w-24 text-right font-medium text-ink">
                {formatCurrency(line.priceCents * line.qty)}
              </span>
              <button
                onClick={() => removeLine(line.lineKey ?? line.slug)}
                className="text-xs text-ink-soft hover:text-warn"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button onClick={clear} className="mt-4 text-sm text-ink-soft hover:text-warn">
          Clear cart
        </button>
      </div>

      <div className="rounded-md border border-line bg-white p-6 h-fit">
        <div className="flex justify-between text-sm text-ink-soft">
          <span>Subtotal</span>
          <span className="font-semibold text-ink">{formatCurrency(subtotalCents)}</span>
        </div>
        <p className="mt-1 text-xs text-ink-soft">
          Product, crating, and freight are confirmed by the Hearthline trade team before release.
        </p>

        <a
          href={quoteHref}
          className="mt-5 inline-flex w-full items-center justify-center rounded-sm bg-ember px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ember-dark"
        >
          Send quote request
        </a>

        <p className="mt-4 text-xs text-ink-soft">
          Approved dealer with portal access?{" "}
          <Link href="/dealer/login" className="underline hover:text-ember-dark">
            Sign in to create a purchase order
          </Link>
          . Need an account?{" "}
          <Link href="/become-a-dealer" className="underline hover:text-ember-dark">
            Apply for dealer pricing
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
