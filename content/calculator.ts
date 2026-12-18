import { pricing } from "./services";

/**
 * PROPOSAL CALCULATOR
 *
 * Every price shown here comes from `pricing` in content/services.ts. Those
 * published bands are set by guest count only, so the calculator does not
 * invent per-piece prices. The piece list collects the shape of the day for
 * the enquiry, and those details are quoted individually in the written
 * proposal.
 *
 * Adding per-piece ranges later means adding them only after Anastasia
 * supplies her real rules (tracked in docs/questions-for-anastasia.md).
 */

export type CalculatorItem = {
  id: string;
  name: string;
};

export type CalculatorGroup = {
  label: string;
  items: readonly CalculatorItem[];
};

export const proposalCalculator = {
  eyebrow: "Your estimate",
  title: "Start with your guest count",
  body: `Published ranges for full-service wedding florals are set by guest count. Choose your band, then add the pieces you are envisioning. Those details shape your written proposal and are quoted individually.`,

  guestCount: {
    legend: "Guest count",
    hint: `Choose the count closest to your day. These ranges cover full-service wedding florals; for a different guest count, every wedding is quoted individually.`,
  },

  brief: {
    eyebrow: "Your brief",
    title: "What are you envisioning?",
    body: `Add quantities for the pieces you have in mind. They do not change the published range above; Anastasia prices each detail in your written proposal.`,
  },

  groups: [
    {
      label: "Personal flowers",
      items: [
        { id: "bridal-bouquet", name: "Bridal bouquet" },
        { id: "bridesmaid-bouquets", name: "Bridesmaid bouquets" },
        { id: "boutonnieres", name: "Boutonnieres" },
        { id: "corsages", name: "Corsages" },
      ],
    },
    {
      label: "Ceremony",
      items: [
        { id: "ceremony-florals", name: "Ceremony florals" },
        { id: "ceremony-installation", name: "Ceremony installation" },
      ],
    },
    {
      label: "Reception & cocktail hour",
      items: [
        { id: "cocktail-arrangements", name: "Cocktail hour arrangements" },
        { id: "reception-tables", name: "Reception table arrangements" },
        { id: "statement-pieces", name: "Statement pieces" },
      ],
    },
  ] satisfies readonly CalculatorGroup[],

  result: {
    eyebrow: "Published starting range",
    amountDefault: pricing.minimum,
    captionDefault: "Minimum for full-service wedding florals",
    captionForGuests: (guests: string) => `For ${guests}`,
    note: `This is a published starting range, not a quote. The final figure depends on your flower varieties, arrangement sizes, palette, venue, ceremony installation and table count.`,
    briefHeading: "Your brief",
    briefEmpty: `No pieces added yet.`,
    briefLine: (qty: number, name: string) => `${qty} × ${name}`,
  },

  cta: {
    label: "Start an enquiry",
    note: `Your guest count and brief will be filled in on the contact form. Add your date and venue there, and Anastasia will reply within two business days.`,
  },

  labels: {
    minus: `−`,
    plus: `+`,
    decrease: (name: string) => `Remove one ${name}`,
    increase: (name: string) => `Add one ${name}`,
    quantity: (name: string) => `${name} quantity`,
  },

  briefUrl: {
    heading: `Proposal brief from the website calculator`,
    guestLine: (guests: string) => `Guest count: ${guests}`,
    rangeLine: (range: string) => `Published starting range: ${range}`,
    itemLine: (qty: number, name: string) => `${qty} x ${name}`,
  },
} as const;
