import { pricing } from "./services";

/**
 * PROPOSAL CALCULATOR
 *
 * Item prices supplied by Anastasia in December 2026. The calculator totals
 * the selected pieces, adds the 25% design, delivery, setup and labour fee to
 * any floral subtotal, then adds Ontario HST at 13% on that combined amount
 * (subtotal plus fee) and shows the all-in estimate. Item prices and the
 * published minimums remain before tax.
 *
 * The guest-count bands in content/services.ts are still shown on /services and
 * /faq; the calculator no longer uses them. Do not add rental lines until she
 * supplies the rental rule (see docs/questions-for-anastasia.md).
 */

export type CalculatorItem = {
  id: string;
  name: string;
  /** An option in brackets shown beside the name in smaller type. */
  qualifier?: string;
  description?: string;
  lo: number;
  hi: number;
  /** Text after the price range, exactly as supplied, for example "each". */
  suffix?: string;
  /** Accessible label for the quantity, for example "table count". */
  quantityLabel?: string;
  /** Lowest quantity when the item is first added. */
  min?: number;
  /** Highest quantity the stepper allows. */
  max?: number;
};

export type CalculatorGroup = {
  id: string;
  label: string;
  items: readonly CalculatorItem[];
};

export const proposalCalculator = {
  brief: {
    eyebrow: "Your brief",
    title: "What are you envisioning?",
    body: `Bring your floral vision to life by selecting the elements that speak to you and watching your estimate take shape. Every celebration is unique, so this is an initial investment guide rather than a formal quote.`,
    minimums: [
      {
        label: "Full-Service Wedding Florals:",
        value: `Minimum investment of ${pricing.minimum} before tax.`,
      },
      {
        label: "À La Carte Services:",
        value: `Minimum investment of ${pricing.aLaCarteMinimum} before tax.`,
        note: `Can be picked up from our studio or delivered only. Delivery cost is determined by the location of the venue.`,
      },
    ],
  },

  groups: [
    {
      id: "personal-flowers",
      label: "Personal flowers",
      items: [
        {
          id: "bridal-bouquet",
          name: "Bridal bouquet",
          lo: 250,
          hi: 325,
          suffix: "each",
        },
        {
          id: "bridesmaid-bouquets",
          name: "Bridesmaid bouquets",
          lo: 85,
          hi: 125,
          suffix: "each",
        },
        {
          id: "boutonnieres",
          name: "Boutonnieres",
          qualifier: "(groom, groomsmen, family members)",
          lo: 20,
          hi: 20,
        },
        { id: "corsages", name: "Corsages", lo: 40, hi: 40 },
      ],
    },
    {
      id: "ceremony",
      label: "Ceremony",
      items: [
        {
          id: "ground-arrangement",
          name: "Ground arrangement",
          description:
            "(Can be placed at the back of the aisle, in front of the pedestals, or tables)",
          lo: 175,
          hi: 295,
        },
        {
          id: "pedestal-arrangements",
          name: "Floral arrangements on pedestals",
          description: "(Choose 2 to 6)",
          lo: 250,
          hi: 350,
          min: 2,
          max: 6,
        },
        {
          id: "custom-ceremony-install",
          name: "Custom ceremony install",
          description: "Not sure yet? This is an average cost.",
          lo: 1200,
          hi: 1700,
        },
        {
          id: "ceremony-floral-pillars",
          name: "Ceremony floral pillars",
          qualifier: "(set of 2)",
          lo: 1500,
          hi: 2500,
        },
        {
          id: "aisle-arrangements",
          name: "Aisle arrangements",
          description: "(Can be repurposed as your table centrepieces)",
          lo: 150,
          hi: 250,
          suffix: "each",
        },
      ],
    },
    {
      id: "cocktail-hour",
      label: "Cocktail hour",
      items: [
        {
          id: "cocktail-accent-arrangements",
          name: "Cocktail hour accent arrangements",
          description: "(For the welcome table, favours table, bar, and more)",
          lo: 125,
          hi: 225,
        },
      ],
    },
    {
      id: "reception",
      label: "Reception",
      items: [
        {
          id: "round-table-centrepieces",
          name: "Round table centrepieces",
          lo: 150,
          hi: 250,
        },
        {
          id: "rectangle-table-centrepieces",
          name: "Rectangle table centrepieces",
          lo: 150,
          hi: 250,
        },
        {
          id: "bud-vases",
          name: "Bud vases per table",
          description:
            "Enter your estimated number of tables. Includes 6 to 8 bud vases per table and our vases.",
          lo: 120,
          hi: 160,
          quantityLabel: "table count",
        },
        {
          id: "petite-centrepieces",
          name: "Petite arrangements or ikebanas",
          lo: 75,
          hi: 125,
          suffix: "each",
        },
        {
          id: "elevated-arrangements",
          name: "Elevated arrangements",
          lo: 275,
          hi: 375,
          suffix: "each",
        },
        {
          id: "head-table-florals",
          name: "Head table or Sweetheart table florals",
          description:
            "A collection of bud vases, petite arrangements, or one central arrangement.",
          lo: 150,
          hi: 250,
        },
      ],
    },
    {
      id: "candles",
      label: "Candles",
      items: [
        {
          id: "round-table-candles",
          name: "Round tables candles collection",
          description:
            "(Includes 3 taper candles with a holder of your choosing and a hurricane vase, 3 pillar candles and 6 votives)",
          lo: 90,
          hi: 90,
          suffix: "per set",
          quantityLabel: "set count",
        },
        {
          id: "rectangular-table-candles",
          name: "Rectangular tables candles collection",
          description:
            "(Includes 4 taper candles with a holder of your choosing and a hurricane vase, 5 pillar candles and 8 votives)",
          lo: 125,
          hi: 125,
          suffix: "per set",
          quantityLabel: "set count",
        },
        {
          id: "custom-candle-combination",
          name: "Your choice of candle combination",
          description: "(Taper, pillar, floating)",
          lo: 8,
          hi: 12,
          suffix: "per item",
          quantityLabel: "item count",
        },
      ],
    },
  ] satisfies readonly CalculatorGroup[],

  fee: {
    percent: 0.25,
    label: "Design, delivery, setup & labour (25%)",
  },

  tax: {
    percent: 0.13,
    label: "HST (13%)",
  },

  result: {
    eyebrow: "Your estimated investment all in",
    subtotalLabel: "Floral subtotal",
    note: `Final proposals are customised to your flower varieties, arrangement sizes, palette and venue. This is an initial investment guide, not a formal quote.`,
  },

  lead: {
    eyebrow: "Save your estimate",
    title: "Want this saved?",
    body: `I'll email your estimate so you have it, and take a look at what you're dreaming of.`,
    fields: {
      name: "First name",
      email: "Email",
      eventDate: "Wedding date",
      venue: "Venue",
      pinterest: "Pinterest link (optional)",
      message: "Tell me anything: vision, colours, wants (optional)",
    },
    submit: "Email my estimate",
    submitting: "Sending…",
    note: `No spam, just your estimate.`,
    defaultMessage: `I built this estimate on the website and would like to talk it through.`,
    success: {
      title: "Thank you",
      body: `Anastasia has your estimate and will be in touch within two business days.`,
    },
    genericError: "Something went wrong.",
    secondaryLead: "Prefer to talk it through?",
    secondaryLink: "Arrange a call with Anastasia",
  },

  labels: {
    minus: `−`,
    plus: `+`,
    decrease: (name: string) => `Remove one ${name}`,
    remove: (name: string) => `Remove ${name}`,
    increase: (name: string) => `Add one ${name}`,
    quantity: (name: string, unit?: string) =>
      unit ? `${name} ${unit}` : `${name} quantity`,
  },

  estimate: {
    heading: `Floral estimate from the website calculator`,
    itemsHeading: `Items`,
    empty: `No items selected.`,
    itemLine: (qty: number, name: string) => `${qty} x ${name}`,
    floralLine: (range: string) => `Floral subtotal: ${range}`,
    feeLine: (range: string) =>
      `Design, delivery, setup & labour (25%): ${range}`,
    taxLine: (range: string) => `HST (13%): ${range}`,
    totalLine: (range: string) => `Estimated investment all in: ${range}`,
  },
} as const;
