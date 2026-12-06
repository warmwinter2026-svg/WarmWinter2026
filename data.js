/* =====================================================================
   CAMPAIGN DATA — the only file you need to edit.
   ---------------------------------------------------------------------
   • To change the person's name, photo or video: edit the fields below.
   • To add a new person later: copy the whole { ... } block for Steven,
     paste it after it (separated by a comma), and change the details.
     The page builds a new profile for them automatically.
   ===================================================================== */

const SITE = {
  title: "Seed of Hope",
  tagline: "Hold one hand until it can hold another.",
  // Link to the shared Google Doc where friends claim items
  googleDocLink: "", // e.g. "https://docs.google.com/document/d/....."
};

const PEOPLE = [
  {
    id: "steven",
    name: "Steven",
    chapter: "Chapter 1 – Warm Winter 2026 Project",
    area: "",
    campaignStarted: "2026-12-01",    // YYYY-MM-DD
    photo: "images/steven.jpg",       // put the photo in the images folder
    // Paste the full YouTube link (unlisted is fine) or just the video ID
    youtube: "https://www.youtube.com/watch?v=bpmaYeV0R9Q",
    household: ["Steven", "His girlfriend", "Ruby 🐾", "Scooby 🐾"],
    intro:
      "Steven lives in a tent with his girlfriend and their two dogs, Ruby and Scooby. When we " +
      "met, he was looking at his torn, broken tent, trying to figure out how to fix it. I asked " +
      "if it would get fixed. He said, “Let’s hope.” Steven knows auto care and car repairs, " +
      "but without a driver’s license, finding a job is hard. He asked for only two things: a " +
      "tent and a mattress that keeps them off the ground. Seeing how they live through the " +
      "cold, we have added a few more essentials for winter.",
    quote: "Let’s hope.",

    // status: "needed" | "claimed" | "delivered" | "removed" (removed items show crossed out, with the reason in "why")
    goalsNote: "We set these goals around who Steven is: what he enjoys, what he has done before, and how willing he is to work for it.",
    goals: [
          {
                "title": "Basic needs first",
                "text": "A safe, warm place to sleep: a strong tent, a bed off the cold ground, and warm clothes.",
                "state": "now"
          },
          {
                "title": "Basic support",
                "text": "Orientation at the job center, help through social services, and a phone, so that once work begins he can always be reached.",
                "state": "now"
          },
          {
                "title": "Training",
                "text": "Hands-on training in car cleaning and mobile detailing. At the same time, we gather the best equipment used in mobile detailing.",
                "state": "next"
          },
          {
                "title": "A real job",
                "text": "We are starting a nonprofit mobile detailing company, named after Steven, because he became its inspiration. Steven will be its very first hire, and we will find the customers and bring him the work.",
                "state": "next"
          },
          {
                "title": "A home",
                "text": "His earnings cover his basic living costs, and step by step we help him into a rental apartment.",
                "state": "next"
          },
          {
                "title": "Fully independent",
                "text": "We stay by his side for a few months, or up to a year, until he fully stands on his own. Then the next person joins the project.",
                "state": "next"
          }
    ],
    needs: [
      { item: "Tent", type: "Shelter", detail: "A strong, 4-season tent that can stand up to heavy rain, wind and cold. Fully waterproof, with poles (not inflatable), straight walls and enough room for a queen bed, two people and their two dogs.", price: 125.96, status: "needed", link: "https://www.temu.com/3000mm-hot-tent-featuring-a-stove-jack--ideal-for-camping-hiking-backpacking-and-bushcraft-activities-g-601105767894576.html" },
      { item: "Ground mat", type: "Bedding", detail: "200 x 200 cm aluminum foil foam mat. Blocks cold and moisture from the ground.", price: 9.48, status: "removed", why: "When I first made this list, a mat on the ground seemed good enough. But as I kept talking with Steven day by day (those videos will be uploaded soon) and saw how they really live, I felt a mat was not enough – a metal bed frame was what they truly needed, to lift them up off the cold, wet ground. So the frame took the mat's place.", link: "https://www.temu.com/1pc-extra-large-camping-mat-200-0-x-200-0-cm-aluminum-foil--picnic-mat-foldable-moisture-proof-outdoor-ground-mat-suitable-for-camping-beach-fishing--picnics-non-food-direct-contact-g-607422072621242.html" },
      { item: "Mattress", type: "Bedding", detail: "A queen-size mattress, so they no longer sleep on the cold ground. Bought – on its way.", price: 68.06, status: "claimed", link: "https://www.temu.com/--floor-mattress-foldable-portable-floor-mattress-for-guest-bedding-rv-travel-and-everyday-floor-lounging---g-601099601406641.html" },
      { item: "Metal bed frame", type: "Bedding", detail: "A queen-size steel frame that lifts the mattress up off the cold, wet ground. Bought – arrived on December 5.", price: 49.95, status: "claimed", link: "" },
      { item: "Sleeping bag", type: "Bedding", detail: "Double cold-weather sleeping bag for two.", price: 34.82, status: "removed", why: "We didn't go ahead with the sleeping bag because Steven and his girlfriend were given a warm king-size comforter instead, which covers both of them.", link: "https://www.temu.com/2-person-double-sleeping-bag-with-pillow-suitable-for-backpacking-hiking-cold-weather-camping-lightweight-portable-compact-warm-thermoregulation-for--synthetic-for--suitable-for-cold-weather-use-g-606096135656372.html" },
      { item: "King-size comforter", type: "Bedding", detail: "A big, warm comforter that covers both of them on cold nights. Given.", price: 59.99, status: "delivered", link: "" },
      { item: "Thermal socks (for Steven)", type: "Clothing", detail: "Warm, extra-thick socks for the cold.", price: 11.32, status: "delivered", link: "https://www.temu.com/3-pairs-olive-green-velvet-velvet-socks-ultra-thick-warm-sailor-shoe-insoles--socks-g-606992273892449.html" },
      { item: "Thermal socks (for his girlfriend)", type: "Clothing", detail: "Warm, extra-thick socks for the cold.", price: 11.32, status: "delivered", link: "https://www.temu.com/3-pairs-olive-green-velvet-velvet-socks-ultra-thick-warm-sailor-shoe-insoles--socks-g-606992273892449.html" },
      { item: "Winter hat (for Steven)", type: "Clothing", detail: "A warm hat for the cold nights.", price: 15.98, status: "claimed", link: "https://www.temu.com/new-winter--versatile-imitation--thickened-warm-ear-protection-hat-cold-proof-outdoor-ear-protection-hat-g-601104924149030.html" },
      { item: "Winter hat (for his girlfriend)", type: "Clothing", detail: "A warm hat for the cold nights.", price: 11.24, status: "claimed", link: "https://www.temu.com/new-winter--versatile-imitation--thickened-warm-ear-protection-hat-cold-proof-outdoor-ear-protection-hat-g-601104924149030.html" },
      { item: "Winter coat (for his girlfriend)", type: "Clothing", detail: "A long, warm, windproof coat with a hood. Size: Medium.", price: 29.99, status: "needed", link: "https://www.temu.com/women-s-autumn-and-winter-reversible-long-hooded-coat-thickened-and-warm-loose-fitting-knee-length-reversible-with-zipper-and-a-fleece-lined-long-coat-hooded-windproof-warm-and-knee-length-g-607510052323952.html" },
      { item: "Winter jacket (for Steven)", type: "Clothing", detail: "A warm, windproof jacket with a hood. Size: Medium.", price: 36.07, status: "needed", link: "https://www.temu.com/2026-new-mens-winter-thick-warm-hooded-long-coat-fleece-lined-padded-jacket-full-zip-windproof-parka-casual-fashion-cold-weather-outerwear-g-607029418635231.html" },
      { item: "Dog bed", type: "For the dogs", detail: "One big bed for Ruby and Scooby to share.", price: 31.42, status: "removed", why: "Steven told us the big bed was too small for both dogs together. So we're returning it and getting two separate beds instead – one for Ruby and one for Scooby.", link: "https://www.temu.com/calming-orthopedic-extra-large-dog-bed-for-small-medium-large-dogs-with-removable-washable-cover-supportive-egg-crate-foam-pet-sofa--and-non-slip-base-dark-grey-g-606923151776810.html" },
      { item: "Dog beds (for Ruby and Scooby)", type: "For the dogs", detail: "Two separate warm beds – one for Ruby and one for Scooby – so each dog has its own place to rest.", price: 0, status: "needed", link: "" },
      { item: "Warm gloves (for Steven)", type: "Clothing", detail: "Lined gloves to keep his hands warm. Size: Medium.", price: 4.00, status: "needed", link: "https://www.temu.com/winter-touchscreen-lined-thermal-gloves--cold-weather-gear-unisex-design-suitable-for-outdoor-cycling-fishing-and-running-universal-holiday-gift-for-halloween-christmas-and-new-year-fishing-gear-outdoor-activities-g-606634583624845.html" },
      { item: "Warm gloves (for his girlfriend)", type: "Clothing", detail: "Lined gloves to keep her hands warm. Size: Medium.", price: 3.67, status: "needed", link: "https://www.temu.com/winter-touchscreen-lined-thermal-gloves--cold-weather-gear-unisex-design-suitable-for-outdoor-cycling-fishing-and-running-universal-holiday-gift-for-halloween-christmas-and-new-year-fishing-gear-outdoor-activities-g-606634583624845.html" },
      { item: "Winter boots (for Steven)", type: "Footwear", detail: "Waterproof boots to keep his feet warm and dry. Size: US 7.", price: 17.30, status: "needed", link: "https://www.temu.com/mens-rain-boots-snow-boots-unisex-waterproof-boots-outdoor-footwear-casual-sports-shoes-for-hiking-camping-gardening-daily-holiday-gifts-winter-wear-wear-resistant-soles-g-607277218117528.html" },
      { item: "Winter boots (for his girlfriend)", type: "Footwear", detail: "Warm, lined boots to keep her feet warm and dry. Size: US 7.", price: 20.77, status: "needed", link: "https://www.temu.com/womens-fashion--calf-winter-boots-elegant-trim-snow-boots-soft-warm-lined-casual-footwear-lightweight-comfortable-cold-weather-shoes-for-dresses-jeans-leggings--and-daily-outfits-g-607642659478972.html" },
    ],

    // Newest first. Add a new line here whenever something happens.
    updates: [
      { date: "2026-12-01", title: "Steven’s video is up", text: "Our conversation is now on this page. Watch it to hear Steven in his own words." },
      { date: "2026-12-01", title: "I went back", text: "Later the same day I visited again. Steven said, “I was wondering if she’d come back.” He told me about his car repair skills and introduced me to his dogs, Ruby and Scooby." },
      { date: "2026-12-01", title: "Campaign started", text: "I met Steven this morning and promised to do what I can. The list of needs is up, and the tent has already been claimed." },
    ],
  },

  // ---- Next person goes here, e.g. ----
  // { id: "maria", name: "Maria", area: "...", campaignStarted: "...", ... },
];
