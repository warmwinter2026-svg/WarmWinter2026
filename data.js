/* =====================================================================
   CAMPAIGN DATA — the only file you need to edit.
   ---------------------------------------------------------------------
   • To change the person's name, photo or video: edit the fields below.
   • To add a new person later: copy the whole { ... } block for Steven,
     paste it after it (separated by a comma), and change the details.
     The page builds a new profile for them automatically.
   ===================================================================== */

const SITE = {
  title: "Many Hands, One Warm Winter",
  tagline: "A circle of friends bringing warmth to our neighbors in Vancouver, WA.",
  organizer: "Dimpy",
  // Link to the shared Google Doc where friends claim items
  googleDocLink: "", // e.g. "https://docs.google.com/document/d/....."
};

const PEOPLE = [
  {
    id: "steven",
    name: "Steven",
    area: "Vancouver, WA",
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

    // status: "needed" | "claimed" | "delivered"
    needs: [
      { item: "Tent", type: "Shelter", detail: "4-season hot tent, 3000 mm waterproof. Room for two people and two dogs.", price: 125.96, status: "claimed", link: "https://www.temu.com/3000mm-hot-tent-featuring-a-stove-jack--ideal-for-camping-hiking-backpacking-and-bushcraft-activities-g-601105767894576.html" },
      { item: "Ground mat", type: "Bedding", detail: "200 x 200 cm aluminum foil foam mat. Blocks cold and moisture from the ground.", price: 9.48, status: "needed", link: "https://www.temu.com/1pc-extra-large-camping-mat-200-0-x-200-0-cm-aluminum-foil--picnic-mat-foldable-moisture-proof-outdoor-ground-mat-suitable-for-camping-beach-fishing--picnics-non-food-direct-contact-g-607422072621242.html" },
      { item: "Mattress", type: "Bedding", detail: "Foldable foam floor mattress, 80 x 54 in, fits two. Keeps them off the cold ground.", price: 68.06, status: "needed", link: "https://www.temu.com/--floor-mattress-foldable-portable-floor-mattress-for-guest-bedding-rv-travel-and-everyday-floor-lounging---g-601099601406641.html" },
      { item: "Sleeping bag", type: "Bedding", detail: "Double cold-weather sleeping bag for two.", price: 34.82, status: "needed", link: "https://www.temu.com/2-person-double-sleeping-bag-with-pillow-suitable-for-backpacking-hiking-cold-weather-camping-lightweight-portable-compact-warm-thermoregulation-for--synthetic-for--suitable-for-cold-weather-use-g-606096135656372.html" },
      { item: "Thermal socks (men)", type: "Clothing", detail: "Extra-thick velvet thermal socks, 3 pairs. Size Large.", price: 11.32, status: "needed", link: "https://www.temu.com/3-pairs-olive-green-velvet-velvet-socks-ultra-thick-warm-sailor-shoe-insoles--socks-g-606992273892449.html" },
      { item: "Thermal socks (women)", type: "Clothing", detail: "Extra-thick velvet thermal socks, 3 pairs. Size Medium.", price: 11.32, status: "needed", link: "https://www.temu.com/3-pairs-olive-green-velvet-velvet-socks-ultra-thick-warm-sailor-shoe-insoles--socks-g-606992273892449.html" },
      { item: "Winter hat (black)", type: "Clothing", detail: "Thick hat with ear protection, adult size.", price: 15.98, status: "needed", link: "https://www.temu.com/new-winter--versatile-imitation--thickened-warm-ear-protection-hat-cold-proof-outdoor-ear-protection-hat-g-601104924149030.html" },
      { item: "Winter hat (brown)", type: "Clothing", detail: "Thick hat with ear protection, adult size. Select Brown.", price: 11.24, status: "needed", link: "https://www.temu.com/new-winter--versatile-imitation--thickened-warm-ear-protection-hat-cold-proof-outdoor-ear-protection-hat-g-601104924149030.html" },
      { item: "Women's winter coat", type: "Clothing", detail: "Knee-length, fleece-lined, windproof hooded coat. Size Large.", price: 29.99, status: "needed", link: "https://www.temu.com/women-s-autumn-and-winter-reversible-long-hooded-coat-thickened-and-warm-loose-fitting-knee-length-reversible-with-zipper-and-a-fleece-lined-long-coat-hooded-windproof-warm-and-knee-length-g-607510052323952.html" },
      { item: "Men's winter jacket", type: "Clothing", detail: "Fleece-lined hooded parka, windproof. Coffee, size Medium.", price: 36.07, status: "needed", link: "https://www.temu.com/2026-new-mens-winter-thick-warm-hooded-long-coat-fleece-lined-padded-jacket-full-zip-windproof-parka-casual-fashion-cold-weather-outerwear-g-607029418635231.html" },
      { item: "Dog bed", type: "For the dogs", detail: "Orthopedic bed, 36 x 33 in, for Ruby and Scooby to share. Size Large.", price: 31.42, status: "needed", link: "https://www.temu.com/calming-orthopedic-extra-large-dog-bed-for-small-medium-large-dogs-with-removable-washable-cover-supportive-egg-crate-foam-pet-sofa--and-non-slip-base-dark-grey-g-606923151776810.html" },
      { item: "Thermal gloves (men)", type: "Clothing", detail: "Touchscreen thermal lined gloves. Size Large.", price: 4.00, status: "needed", link: "https://www.temu.com/winter-touchscreen-lined-thermal-gloves--cold-weather-gear-unisex-design-suitable-for-outdoor-cycling-fishing-and-running-universal-holiday-gift-for-halloween-christmas-and-new-year-fishing-gear-outdoor-activities-g-606634583624845.html" },
      { item: "Thermal gloves (women)", type: "Clothing", detail: "Touchscreen thermal lined gloves. Size Medium.", price: 3.67, status: "needed", link: "https://www.temu.com/winter-touchscreen-lined-thermal-gloves--cold-weather-gear-unisex-design-suitable-for-outdoor-cycling-fishing-and-running-universal-holiday-gift-for-halloween-christmas-and-new-year-fishing-gear-outdoor-activities-g-606634583624845.html" },
      { item: "Snow boots (men)", type: "Footwear", detail: "Waterproof rain and snow boots. US size 10.", price: 17.30, status: "needed", link: "https://www.temu.com/mens-rain-boots-snow-boots-unisex-waterproof-boots-outdoor-footwear-casual-sports-shoes-for-hiking-camping-gardening-daily-holiday-gifts-winter-wear-wear-resistant-soles-g-607277218117528.html" },
      { item: "Winter boots (women)", type: "Footwear", detail: "Mid-calf boots with warm lining. Black, US size 8.", price: 20.77, status: "needed", link: "https://www.temu.com/womens-fashion--calf-winter-boots-elegant-trim-snow-boots-soft-warm-lined-casual-footwear-lightweight-comfortable-cold-weather-shoes-for-dresses-jeans-leggings--and-daily-outfits-g-607642659478972.html" },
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
