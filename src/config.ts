// Set this to the App Store listing when LivingNotes is released.
export const APP_STORE_URL: string | null = null;

// Replace this address with the inbox used for customer support.
export const SUPPORT_EMAIL = "support@livingnotes.app";

// Replace files in public/images/ while keeping these filenames, or update the
// paths and dimensions here when exporting an asset with a different size.
export const SITE_ASSETS = {
  heroPhone: {
    src: "/images/landing/spatial-order/livingnotes-garden-iphone.png",
    width: 1206,
    height: 2622,
    alt: "LivingNotes on iPhone showing a visual garden of note collections",
  },
  heroTablet: {
    src: "/images/landing/spatial-order/livingnotes-overview-ipad.png",
    width: 2360,
    height: 1640,
    alt: "LivingNotes on iPad showing three garden sections",
  },
  heroMac: {
    src: "/images/landing/spatial-order/livingnotes-garden-mac.png",
    width: 2326,
    height: 1864,
    alt: "LivingNotes on Mac showing Ideas, Projects, and Life gardens",
  },
  decayPhone: {
    src: "/images/landing/games/livingnotes-decay-cutout.png",
    width: 917,
    height: 1715,
    alt: "LivingNotes on iPhone showing a decayed vowel ready to be repaired",
  },
  decayTabletAnimation: {
    src: "/images/landing/visible-change/livingnotes-decay-ipad.gif",
    poster: "/images/landing/visible-change/livingnotes-decay-ipad-poster.png",
    width: 944,
    height: 651,
    alt: "LivingNotes on iPad showing a center note accumulate fifteen dispersed decayed characters while two surrounding notes accumulate four each",
  },
  decayGardenAnimation: {
    src: "/images/landing/visible-change/livingnotes-decay-garden-mac.gif",
    poster: "/images/landing/visible-change/livingnotes-decay-garden-mac-poster.png",
    width: 930,
    height: 746,
    alt: "LivingNotes showing three full sections of plants changing color outward from the center before reversing back to green",
  },
  decayRepairAnimation: {
    src: "/images/landing/games/livingnotes-decay-repair-iphone.gif",
    poster: "/images/landing/games/livingnotes-decay-repair-iphone-poster.png",
    width: 420,
    height: 913,
    alt: "LivingNotes on iPhone showing several decayed characters being repaired while a yellow plant gradually becomes greener",
  },
  decayWorkflow: [
    {
      src: "/images/landing/spatial-order/livingnotes-garden-iphone.png",
      width: 1206,
      height: 2622,
      alt: "LivingNotes garden with a yellowing plant indicating a collection that needs attention",
    },
    {
      src: "/images/landing/games/livingnotes-decay-decayed-iphone.png",
      width: 1179,
      height: 2556,
      alt: "A LivingNotes card with a burnt-orange decayed vowel and instructions to press and hold it",
    },
    {
      src: "/images/landing/games/livingnotes-decay-clean-iphone.png",
      width: 1179,
      height: 2556,
      alt: "The LivingNotes card repaired with its complete text visible again",
    },
  ],
  featureCards: {
    src: "/images/landing/visual-system/livingnotes-cards-ipad.png",
    width: 2360,
    height: 1640,
    alt: "LivingNotes on iPad showing several short note cards in a horizontal rail",
  },
  featureGarden: {
    src: "/images/landing/spatial-order/livingnotes-garden-mac.png",
    width: 2326,
    height: 1864,
    alt: "LivingNotes on Mac showing three finite garden plots with open slots",
  },
  socialPreview: {
    src: "/images/social/livingnotes-preview.jpg",
    width: 1200,
    height: 630,
    alt: "LivingNotes social sharing preview",
  },
  favicon: {
    src: "/images/plants/livingnotes-plant-mark.png",
    type: "image/png",
  },
} as const;

