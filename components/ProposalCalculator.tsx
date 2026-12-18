"use client";

import { useState } from "react";
import Link from "next/link";
import { pricing } from "@/content/services";
import { proposalCalculator as c } from "@/content/calculator";

const MAX_QUANTITY = 99;

/**
 * Proposal calculator.
 *
 * The published range comes from `pricing` in content/services.ts and changes
 * with the chosen guest-count band. The piece list builds a brief that travels
 * to the contact form; those details are quoted individually in the written
 * proposal rather than priced here.
 */
export function ProposalCalculator() {
  const [tierIndex, setTierIndex] = useState<number | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const tier = tierIndex === null ? null : pricing.tiers[tierIndex];

  const items = c.groups.flatMap((group) => group.items);
  const selected = items
    .map((item) => ({ ...item, qty: quantities[item.id] ?? 0 }))
    .filter((item) => item.qty > 0);

  function changeQuantity(id: string, delta: number) {
    setQuantities((previous) => ({
      ...previous,
      [id]: Math.max(0, Math.min(MAX_QUANTITY, (previous[id] ?? 0) + delta)),
    }));
  }

  const params = new URLSearchParams();
  if (tier || selected.length > 0) {
    const lines = [
      c.briefUrl.heading,
      ...(tier
        ? [c.briefUrl.guestLine(tier.guests), c.briefUrl.rangeLine(tier.range)]
        : []),
      ...selected.map((item) => c.briefUrl.itemLine(item.qty, item.name)),
    ];
    params.set("brief", lines.join("\n"));
    if (tier) params.set("budget", tier.range);
  }
  const query = params.toString();
  const enquiryHref = `/contact${query ? `?${query}` : ""}`;

  return (
    <div className="border border-ink/10 px-6 py-10 md:px-12 md:py-14">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow text-evergreen">{c.eyebrow}</p>
        <h2 className="mt-7 text-display-xs">{c.title}</h2>
        <p className="mt-7">{c.body}</p>
      </div>

      <fieldset className="mt-12">
        <legend className="eyebrow text-ink">{c.guestCount.legend}</legend>
        <p className="mt-4 max-w-2xl text-body-sm">{c.guestCount.hint}</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {pricing.tiers.map((option, index) => {
            const active = tierIndex === index;
            return (
              <button
                key={option.guests}
                type="button"
                aria-pressed={active}
                onClick={() => setTierIndex(index)}
                className={`border px-4 py-5 text-left transition-colors duration-300 ${
                  active
                    ? "border-ink bg-ink text-linen"
                    : "border-ink/20 text-ink hover:border-ink"
                }`}
              >
                <span className="block text-body-sm">{option.guests}</span>
                <span className="mt-2 block text-body">{option.range}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-14 border-t border-ink/10 pt-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-evergreen">{c.brief.eyebrow}</p>
          <h3 className="mt-7 text-display-2xs">{c.brief.title}</h3>
          <p className="mt-6 text-body-sm">{c.brief.body}</p>
        </div>

        <div className="mt-10">
          {c.groups.map((group) => (
            <div
              key={group.label}
              className="mt-8 first:mt-0"
              role="group"
              aria-labelledby={`calculator-group-${group.label}`}
            >
              <p
                id={`calculator-group-${group.label}`}
                className="eyebrow border-b border-ink/15 pb-3 text-evergreen"
              >
                {group.label}
              </p>
              <ul>
                {group.items.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 border-b border-ink/10 py-4 last:border-b-0"
                    >
                      <span>{item.name}</span>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          aria-label={c.labels.decrease(item.name)}
                          disabled={qty === 0}
                          onClick={() => changeQuantity(item.id, -1)}
                          className="grid size-11 place-items-center rounded-full border border-ink/30 leading-none transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-linen disabled:pointer-events-none disabled:opacity-30"
                        >
                          <span aria-hidden>{c.labels.minus}</span>
                        </button>
                        <output
                          aria-label={c.labels.quantity(item.name)}
                          className="w-9 text-center tabular-nums"
                        >
                          {qty}
                        </output>
                        <button
                          type="button"
                          aria-label={c.labels.increase(item.name)}
                          onClick={() => changeQuantity(item.id, 1)}
                          className="grid size-11 place-items-center rounded-full border border-ink/30 leading-none transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-linen"
                        >
                          <span aria-hidden>{c.labels.plus}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 border border-ink/15 p-6 text-center md:p-10">
        <p className="eyebrow text-evergreen">{c.result.eyebrow}</p>
        <div aria-live="polite">
          <p className="mt-4 text-display-xs text-mauve-tx">
            {tier ? tier.range : c.result.amountDefault}
          </p>
          <p className="mt-3 text-body-sm">
            {tier ? c.result.captionForGuests(tier.guests) : c.result.captionDefault}
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-lg text-body-sm">{c.result.note}</p>

        <div className="mt-8 border-t border-ink/10 pt-6 text-left">
          <p className="eyebrow text-ink">{c.result.briefHeading}</p>
          {selected.length > 0 ? (
            <ul className="mt-4 space-y-1 text-body-sm">
              {selected.map((item) => (
                <li key={item.id}>{c.result.briefLine(item.qty, item.name)}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-body-sm">{c.result.briefEmpty}</p>
          )}
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link href={enquiryHref} className="eyebrow btn">
          {c.cta.label}
        </Link>
        <p className="mx-auto mt-6 max-w-lg text-body-sm">{c.cta.note}</p>
      </div>
    </div>
  );
}
