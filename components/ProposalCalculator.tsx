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

/**
 * Proposal calculator.
 *
 * Item prices live in content/calculator.ts. The calculator totals the selected
 * pieces, adds the 25% design, delivery, setup and labour fee only once the
 * floral subtotal reaches the full-service minimum, and builds the estimate
 * that the email form sends.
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
  const feeApplies = floralLo >= c.fee.threshold;
  const feeLo = feeApplies ? Math.round(floralLo * c.fee.percent) : 0;
  const feeHi = feeApplies ? Math.round(floralHi * c.fee.percent) : 0;
  const totalLo = floralLo + feeLo;
  const totalHi = floralHi + feeHi;
  const belowMinimum = floralLo > 0 && floralLo < c.fee.threshold;

  const estimate = [
    c.estimate.heading,
    "",
    c.estimate.itemsHeading,
    ...(selected.length > 0
      ? selected.map((item) => c.estimate.itemLine(item.qty, item.name))
      : [c.estimate.empty]),
    "",
    c.estimate.floralLine(formatRange(floralLo, floralHi)),
    c.estimate.feeLine(formatRange(feeLo, feeHi)),
    c.estimate.totalLine(formatRange(totalLo, totalHi)),
  ].join("\n");

  return (
    <div className="border border-ink/10 px-6 py-10 md:px-12 md:py-14">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow text-evergreen">{c.brief.eyebrow}</p>
        <h2 className="mt-7 text-display-xs">{c.brief.title}</h2>
        <p className="mt-6 text-body-sm">{c.brief.body}</p>
        <div className="mt-4 space-y-1 text-body-sm">
          {c.brief.minimums.map((minimum) => (
            <p key={minimum.label}>
              <strong>{minimum.label}</strong> {minimum.value}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {groups.map((group) => (
          <div
            key={group.id}
            className="mt-10 first:mt-0"
            role="group"
            aria-labelledby={`calculator-group-${group.id}`}
          >
            <p
              id={`calculator-group-${group.id}`}
              className="eyebrow border-b border-ink/15 pb-3 text-evergreen"
            >
              {group.label}
            </p>
            <ul>
              {group.items.map((item) => {
                const qty = quantities[item.id] ?? 0;
                const min = item.min ?? 1;
                const max = item.max ?? MAX_QUANTITY;
                const removesWholeItem = qty === min && min > 1;

                return (
                  <li
                    key={item.id}
                    className="flex flex-col gap-3 border-b border-ink/10 py-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0">
                      <p>{item.name}</p>
                      {item.description && (
                        <p className="mt-1 text-body-sm">{item.description}</p>
                      )}
                      <p className="mt-1 text-body-sm text-mauve-tx">{priceLabel(item)}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 self-end sm:self-center">
                      <button
                        type="button"
                        aria-label={
                          removesWholeItem
                            ? c.labels.remove(item.name)
                            : c.labels.decrease(item.name)
                        }
                        disabled={qty === 0}
                        onClick={() => changeQuantity(item, -1)}
                        className="grid size-11 place-items-center rounded-full border border-ink/30 leading-none transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-linen disabled:pointer-events-none disabled:opacity-30"
                      >
                        <span aria-hidden>{c.labels.minus}</span>
                      </button>
                      <output
                        aria-label={c.labels.quantity(item.name, item.quantityLabel)}
                        className="w-9 text-center tabular-nums"
                      >
                        {qty}
                      </output>
                      <button
                        type="button"
                        aria-label={c.labels.increase(item.name)}
                        disabled={qty >= max}
                        onClick={() => changeQuantity(item, 1)}
                        className="grid size-11 place-items-center rounded-full border border-ink/30 leading-none transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-linen disabled:pointer-events-none disabled:opacity-30"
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

      <div className="mt-14 border border-ink/15 p-6 md:p-10">
        <dl className="space-y-3 text-body-sm">
          <div className="flex justify-between gap-6">
            <dt>{c.result.subtotalLabel}</dt>
            <dd className="tabular-nums">{formatRange(floralLo, floralHi)}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt>{c.fee.label}</dt>
            <dd className="tabular-nums">{formatRange(feeLo, feeHi)}</dd>
          </div>
        </dl>

        {floralLo > 0 && !feeApplies && (
          <p className="mt-2 text-body-sm">{c.fee.hint}</p>
        )}

        <div className="mt-8 border-t border-ink/10 pt-6 text-center">
          <p className="eyebrow text-evergreen">{c.result.eyebrow}</p>
          <div aria-live="polite">
            <p className="mt-4 text-display-xs text-mauve-tx">
              {formatRange(totalLo, totalHi)}
            </p>
          </div>
          <p className="mx-auto mt-6 max-w-lg text-body-sm">{c.result.note}</p>
          {belowMinimum && (
            <p className="mx-auto mt-4 max-w-lg text-body-sm">
              {c.result.belowMinimumNote}
            </p>
          )}
        </div>
      </div>

      <div className="mt-14 border-t border-ink/10 pt-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-evergreen">{c.lead.eyebrow}</p>
          <h3 className="mt-7 text-display-2xs">{c.lead.title}</h3>
          <p className="mt-6 text-body-sm">{c.lead.body}</p>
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
