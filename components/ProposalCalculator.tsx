"use client";

import { useState } from "react";
import Link from "next/link";
import {
  proposalCalculator as c,
  type CalculatorGroup,
  type CalculatorItem,
} from "@/content/calculator";
import { EstimateForm } from "./EstimateForm";

const MAX_QUANTITY = 99;

function formatMoney(value: number) {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

function formatRange(lo: number, hi: number) {
  return lo === hi ? formatMoney(lo) : `${formatMoney(lo)}–${formatMoney(hi)}`;
}

function priceLabel(item: CalculatorItem) {
  return `${formatRange(item.lo, item.hi)}${item.suffix ? ` ${item.suffix}` : ""}`;
}

function itemLabel(item: CalculatorItem) {
  return item.qualifier ? `${item.name} ${item.qualifier}` : item.name;
}

/**
 * Proposal calculator.
 *
 * Item prices live in content/calculator.ts. The calculator totals the selected
 * pieces, adds the 25% design, delivery, setup and labour fee to any floral
 * subtotal, and builds the estimate that the email form sends.
 */
export function ProposalCalculator() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const groups: readonly CalculatorGroup[] = c.groups;
  const items = groups.flatMap((group) => group.items);
  const selected = items
    .map((item) => ({ ...item, qty: quantities[item.id] ?? 0 }))
    .filter((item) => item.qty > 0);

  function changeQuantity(item: CalculatorItem, delta: number) {
    setQuantities((previous) => {
      const current = previous[item.id] ?? 0;
      const min = item.min ?? 1;
      const max = item.max ?? MAX_QUANTITY;

      let next: number;
      if (delta > 0) {
        next = current === 0 ? min : Math.min(max, current + 1);
      } else {
        next = current <= min ? 0 : current - 1;
      }

      return { ...previous, [item.id]: next };
    });
  }

  const floralLo = selected.reduce((total, item) => total + item.lo * item.qty, 0);
  const floralHi = selected.reduce((total, item) => total + item.hi * item.qty, 0);
  const feeLo = Math.round(floralLo * c.fee.percent);
  const feeHi = Math.round(floralHi * c.fee.percent);
  const taxLo = Math.round((floralLo + feeLo) * c.tax.percent);
  const taxHi = Math.round((floralHi + feeHi) * c.tax.percent);
  const totalLo = floralLo + feeLo + taxLo;
  const totalHi = floralHi + feeHi + taxHi;

  const estimate = [
    c.estimate.heading,
    "",
    c.estimate.itemsHeading,
    ...(selected.length > 0
      ? selected.map((item) => c.estimate.itemLine(item.qty, itemLabel(item)))
      : [c.estimate.empty]),
    "",
    c.estimate.floralLine(formatRange(floralLo, floralHi)),
    c.estimate.feeLine(formatRange(feeLo, feeHi)),
    c.estimate.taxLine(formatRange(taxLo, taxHi)),
    c.estimate.totalLine(formatRange(totalLo, totalHi)),
  ].join("\n");

  return (
    <div className="border border-ink/10 border-t-2 border-t-evergreen bg-cream/60 px-5 py-10 sm:px-8 md:px-12 md:py-14">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow font-semibold text-evergreen-tx">{c.brief.eyebrow}</p>
        <h2 className="mt-6 text-display-xs">{c.brief.title}</h2>
        <p className="mt-5 text-body-sm">{c.brief.body}</p>
        <div className="mt-7 space-y-3 border-y border-evergreen/20 bg-evergreen/5 px-5 py-5 text-body-sm">
          {c.brief.minimums.map((minimum) => (
            <p key={minimum.label}>
              <strong className="font-semibold text-evergreen-tx">{minimum.label}</strong>{" "}
              <span className="font-semibold">{minimum.value}</span>
              {"note" in minimum && minimum.note && (
                <span className="mt-2 block text-detail text-evergreen-tx">
                  {minimum.note}
                </span>
              )}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-12">
        {groups.map((group) => (
          <div
            key={group.id}
            className="mt-10 first:mt-0"
            role="group"
            aria-labelledby={`calculator-group-${group.id}`}
          >
            <h3
              id={`calculator-group-${group.id}`}
              className="flex items-center gap-3 border-b border-evergreen/20 pb-4 text-display-2xs text-evergreen-tx"
            >
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-mauve" />
              {group.label}
            </h3>
            <ul>
              {group.items.map((item) => {
                const qty = quantities[item.id] ?? 0;
                const min = item.min ?? 1;
                const max = item.max ?? MAX_QUANTITY;
                const removesWholeItem = qty === min && min > 1;
                const label = itemLabel(item);

                return (
                  <li
                    key={item.id}
                    className="flex flex-col gap-4 border-b border-ink/10 py-6 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug text-ink">
                        {item.name}
                        {item.qualifier && (
                          <span className="ml-1 text-detail font-normal text-evergreen-tx">
                            {item.qualifier}
                          </span>
                        )}
                      </p>
                      {item.description && (
                        <p className="mt-1.5 max-w-lg text-detail text-evergreen-tx">
                          {item.description}
                        </p>
                      )}
                      <p className="mt-2 text-body-sm font-semibold tabular-nums text-mauve-tx">
                        {priceLabel(item)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                      <button
                        type="button"
                        aria-label={
                          removesWholeItem
                            ? c.labels.remove(label)
                            : c.labels.decrease(label)
                        }
                        disabled={qty === 0}
                        onClick={() => changeQuantity(item, -1)}
                        className="grid size-11 place-items-center rounded-full border border-evergreen/40 leading-none text-evergreen-tx transition-colors duration-300 hover:border-evergreen hover:bg-evergreen hover:text-linen disabled:pointer-events-none disabled:opacity-30"
                      >
                        <span aria-hidden>{c.labels.minus}</span>
                      </button>
                      <output
                        aria-label={c.labels.quantity(label, item.quantityLabel)}
                        className={`w-10 text-center text-body font-semibold tabular-nums ${
                          qty > 0 ? "text-mauve-tx" : "text-ink"
                        }`}
                      >
                        {qty}
                      </output>
                      <button
                        type="button"
                        aria-label={c.labels.increase(label)}
                        disabled={qty >= max}
                        onClick={() => changeQuantity(item, 1)}
                        className="grid size-11 place-items-center rounded-full border border-evergreen/40 leading-none text-evergreen-tx transition-colors duration-300 hover:border-evergreen hover:bg-evergreen hover:text-linen disabled:pointer-events-none disabled:opacity-30"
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

      <div className="mt-14 border border-mauve/25 bg-wisteria/15 p-6 md:p-10">
        <dl className="space-y-3 text-body-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <dt className="font-semibold text-evergreen-tx">{c.result.subtotalLabel}</dt>
            <dd className="font-semibold tabular-nums sm:shrink-0">{formatRange(floralLo, floralHi)}</dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <dt className="font-semibold text-evergreen-tx">{c.fee.label}</dt>
            <dd className="font-semibold tabular-nums sm:shrink-0">{formatRange(feeLo, feeHi)}</dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <dt className="font-semibold text-evergreen-tx">{c.tax.label}</dt>
            <dd className="font-semibold tabular-nums sm:shrink-0">{formatRange(taxLo, taxHi)}</dd>
          </div>
        </dl>

        <div className="mt-8 border-t border-mauve/20 pt-6 text-center">
          <p className="eyebrow font-semibold text-evergreen-tx">{c.result.eyebrow}</p>
          <div aria-live="polite">
            <p className="mt-4 text-display-xs font-semibold tabular-nums text-mauve-tx">
              {formatRange(totalLo, totalHi)}
            </p>
          </div>
          <p className="mx-auto mt-6 max-w-lg text-body-sm">{c.result.note}</p>
        </div>
      </div>

      <div className="mt-14 border-t border-evergreen/20 pt-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow font-semibold text-evergreen-tx">{c.lead.eyebrow}</p>
          <h3 className="mt-6 text-display-2xs">{c.lead.title}</h3>
          <p className="mt-5 text-body-sm">{c.lead.body}</p>
        </div>

        <EstimateForm estimate={estimate} />

        <p className="mx-auto mt-6 max-w-lg text-center text-body-sm">{c.lead.note}</p>

        <p className="mt-10 text-center text-body-sm">
          {c.lead.secondaryLead}{" "}
          <Link href="/contact" className="link-underline text-evergreen">
            {c.lead.secondaryLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
