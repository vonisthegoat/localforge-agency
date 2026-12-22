window.LOCALFORGE_TRADES = {
  roofing: {
    label: "Roofing",
    theme: "roof",
    headline: (city) => `Roof repair and replacement in ${city}`,
    blurb: "Storm leaks, missing shingles, and full replacements. Clear pricing. Most estimates this week.",
    services: [
      ["Roof repair", "Leaks, flashing, and storm damage"],
      ["Full replacement", "Tear-off and architectural shingles"],
      ["Inspections", "Photo notes for insurance claims"],
      ["Emergency tarping", "Stop the leak before the next rain"],
    ],
    reviews: [
      ["They were on the roof the morning after the hail. Clear price, clean job.", "Marisol R."],
      ["Called from the driveway. Someone answered, and the leak was tarped the same day.", "James T."],
      ["No surprise add-ons. The crew cleaned up every nail before they left.", "Hannah P."],
    ],
  },
  plumbing: {
    label: "Plumbing",
    theme: "plumb",
    headline: (city) => `Leaks, clogs, and water heaters in ${city}`,
    blurb: "Upfront pricing. Licensed plumbers. We text when we are on the way.",
    services: [
      ["Emergency leaks", "Burst pipes, slab leaks, and shutoff help"],
      ["Drain cleaning", "Kitchen, bath, and main line clogs"],
      ["Water heaters", "Repair, replace, and tankless installs"],
      ["Fixture installs", "Faucets, toilets, and disposal swaps"],
    ],
    reviews: [
      ["Water heater died Sunday night. They were here in two hours.", "Denise K."],
      ["Explained the clog in plain English and did not try to sell a new line.", "Andre P."],
      ["Showed up in the window they promised and left the laundry room clean.", "Chris L."],
    ],
  },
  landscaping: {
    label: "Lawn Care / Landscaping",
    theme: "outdoor",
    headline: (city) => `Lawn care and landscaping in ${city}`,
    blurb: "Mowing, bed refresh, mulch, and curb appeal that looks finished.",
    services: [
      ["Lawn care", "Mowing, edging, and seasonal cleanups"],
      ["Bed refresh", "Mulch, plants, and weed control"],
      ["Landscape installs", "Simple upgrades that raise curb appeal"],
      ["Yard cleanup", "Leaves, storm debris, and haul-away"],
    ],
    reviews: [
      ["Yard was ready before the weekend cookout.", "Cole M."],
      ["They sent photos when the beds were done. Easy to hire again.", "Priya S."],
      ["On time every visit, and the edges always look sharp.", "Nate B."],
    ],
  },
  tree: {
    label: "Tree Service",
    theme: "tree",
    headline: (city) => `Tree trimming and removal in ${city}`,
    blurb: "Hazard limbs, storm damage, and clean removals without tearing up the yard.",
    services: [
      ["Tree trimming", "Clear roofs, drives, and power-line clearance"],
      ["Tree removal", "Dead, leaning, or storm-damaged trees"],
      ["Stump grinding", "Grind below grade and haul the chips"],
      ["Storm cleanup", "Fallen limbs cleared fast"],
    ],
    reviews: [
      ["The oak over the garage was taken down without a scratch on the shingles.", "Elena V."],
      ["Crew was careful around the fence and hauled every branch.", "Marcus D."],
      ["Quoted in the morning and finished before dinner.", "Riley S."],
    ],
  },
  concrete: {
    label: "Concrete / Remodeling",
    theme: "concrete",
    headline: (city) => `Concrete and remodeling in ${city}`,
    blurb: "Driveways, patios, and practical remodels with a written scope.",
    services: [
      ["Driveways & patios", "Pour, replace, and repair flatwork"],
      ["Concrete repair", "Cracks, settling, and trip hazards"],
      ["Remodeling", "Kitchens, baths, and interior updates"],
      ["Outdoor living", "Slabs for shops, pads, and walkways"],
    ],
    reviews: [
      ["New driveway looks straight and the crew kept the street clean.", "Owen H."],
      ["They walked the job with us and the final price matched the bid.", "Sara N."],
      ["Patio was ready for the weekend, and the edges are clean.", "Luis G."],
    ],
  },
  handyman: {
    label: "Handyman",
    theme: "handy",
    headline: (city) => `Reliable handyman help in ${city}`,
    blurb: "The punch list, the repair, and the odd jobs that never get done.",
    services: [
      ["Home repairs", "Doors, drywall, trim, and fixtures"],
      ["Installations", "Fans, shelves, TVs, and hardware"],
      ["Punch lists", "Move-in and rental turnover lists"],
      ["Small remodels", "Practical updates without a big crew"],
    ],
    reviews: [
      ["Fixed three things in one visit and texted photos when done.", "Amber C."],
      ["Showed up on time and did not leave a mess.", "Ben W."],
      ["Finally got the rental punch list closed out.", "Tina F."],
    ],
  },
  pressure: {
    label: "Pressure Washing",
    theme: "outdoor",
    headline: (city) => `House and concrete washing in ${city}`,
    blurb: "Soft wash, driveway cleaning, and photo quotes available.",
    services: [
      ["House wash", "Soft wash for siding, brick, and trim"],
      ["Concrete cleaning", "Driveways, patios, and walkways"],
      ["Deck & fence wash", "Brighten wood without chewing it up"],
      ["Oil stain treatment", "Driveway spots treated before the wash"],
    ],
    reviews: [
      ["Driveway looked new. They sent before-and-after photos the same day.", "Priya S."],
      ["Siding came clean without blasting the paint.", "Cole M."],
      ["Easy booking and the patio was dry before dinner.", "Janelle R."],
    ],
  },
  detailing: {
    label: "Auto Detailing",
    theme: "auto",
    headline: (city) => `Mobile auto detailing in ${city}`,
    blurb: "We come to the driveway. Interior, exterior, and full details.",
    services: [
      ["Interior detail", "Vacuum, wipe-down, and stain treatment"],
      ["Exterior detail", "Wash, clay, and spray seal"],
      ["Full detail", "Inside and out, ready for the week"],
      ["Fleet washes", "Work trucks cleaned on site"],
    ],
    reviews: [
      ["Truck looked new and they came to the job site.", "Derek A."],
      ["Kid seats were actually clean, not just wiped.", "Morgan E."],
      ["Booked from my phone and they were here the next morning.", "Sam K."],
    ],
  },
  barbershop: {
    label: "Barbershop",
    theme: "barber",
    headline: (city) => `Fresh cuts and clean fades in ${city}`,
    blurb: "Walk-ins welcome. Sharp fades, beard work, and a chair that stays on time.",
    services: [
      ["Haircuts", "Fades, tapers, and classic cuts"],
      ["Beard trim", "Line-up, shape, and hot towel finish"],
      ["Kids cuts", "Patient cuts that still look sharp"],
      ["Cut + beard", "The full cleanup in one visit"],
    ],
    reviews: [
      ["Best fade I have had in years. In and out, no waiting around.", "Malik J."],
      ["They actually listened to how I wanted the beard lined up.", "Chris D."],
      ["Took my son for his first real cut. Easy, clean, and he wants to go back.", "Alicia M."],
    ],
  },
  "hair salon": {
    label: "Hair Salon",
    theme: "salon",
    headline: (city) => `Cuts, color, and styling in ${city}`,
    blurb: "Book a chair this week. Color, cuts, and blowouts with clear pricing.",
    services: [
      ["Cuts & style", "Cuts, blowouts, and event styling"],
      ["Color", "Root touch-ups, gloss, and full color"],
      ["Treatments", "Keratin, deep condition, and repair"],
      ["Threading & brows", "Clean shape without the wait"],
    ],
    reviews: [
      ["Color matched the photo I brought in, and the cut grew out clean.", "Nina P."],
      ["Booked same week. They were on time and the blowout lasted.", "Rachel S."],
      ["Finally found a salon that does not rush the consult.", "Leah T."],
    ],
  },
  "nail salon": {
    label: "Nail Salon",
    theme: "nails",
    headline: (city) => `Manicures, pedicures, and nail art in ${city}`,
    blurb: "Clean stations, lasting sets, and appointments that start on time.",
    services: [
      ["Manicure", "Shape, cuticle care, and polish or gel"],
      ["Pedicure", "Soak, callus care, and a clean finish"],
      ["Gel & acrylic", "Full sets, fills, and repairs"],
      ["Nail art", "Simple accents or a full custom set"],
    ],
    reviews: [
      ["Gel set lasted three weeks with no chips. Booking was easy.", "Kim L."],
      ["Pedicure was thorough and the shop felt clean.", "Diana R."],
      ["They fixed a broken nail the same day I called.", "Sofia G."],
    ],
  },
  "lash studio": {
    label: "Lash & Beauty Studio",
    theme: "lash",
    headline: (city) => `Lashes, brows, and waxing in ${city}`,
    blurb: "Soft, natural sets and clean waxing. Book a fill or a first appointment this week.",
    services: [
      ["Lash extensions", "Classic, hybrid, and volume sets"],
      ["Lash fills", "Keep the set full between appointments"],
      ["Brow shaping", "Wax, tint, and lamination"],
      ["Waxing", "Face and body waxing with a gentle finish"],
    ],
    reviews: [
      ["Lashes look natural and the fill was quick.", "Jasmine W."],
      ["Best brow wax I have had. Shape lasted.", "Paige N."],
      ["Studio is calm, clean, and they never rush the appointment.", "Brooke H."],
    ],
  },
  fencing: {
    label: "Fencing",
    theme: "fence",
    headline: (city) => `Fence and gate installs in ${city}`,
    blurb: "Wood, vinyl, and chain link. Straight lines, solid posts, and a written quote.",
    services: [
      ["Fence install", "Privacy, picket, vinyl, and chain link"],
      ["Fence repair", "Leaning posts, broken panels, and storm damage"],
      ["Gates", "Walk gates, drive gates, and hardware"],
      ["Staining", "Seal and stain new or weathered wood"],
    ],
    reviews: [
      ["New privacy fence is straight and the crew cleaned every scrap.", "Hector M."],
      ["Gate swings smooth and they matched the existing run.", "Lauren B."],
      ["Quoted in two days and finished before the weekend.", "Will C."],
    ],
  },
  sprinkler: {
    label: "Sprinkler & Irrigation",
    theme: "sprinkler",
    headline: (city) => `Sprinkler repair and irrigation in ${city}`,
    blurb: "Broken heads, dry spots, and seasonal start-up. We find the leak and fix it.",
    services: [
      ["Sprinkler repair", "Heads, valves, and broken lines"],
      ["System start-up", "Spring checks, programming, and coverage"],
      ["New zones", "Add coverage for beds, lawn, and trees"],
      ["Winterization", "Blow-out before the first freeze"],
    ],
    reviews: [
      ["Found a leak under the sidewalk the same afternoon.", "Grant P."],
      ["Dry spots are gone and the timer actually makes sense now.", "Monica E."],
      ["Showed up in the window and left the yard clean.", "Drew S."],
    ],
  },
  painting: {
    label: "Painting",
    theme: "paint",
    headline: (city) => `Interior and exterior painting in ${city}`,
    blurb: "Clean prep, straight lines, and a written color plan. Most rooms done this week.",
    services: [
      ["Interior painting", "Walls, trim, ceilings, and cabinets"],
      ["Exterior painting", "Siding, brick, fascia, and doors"],
      ["Cabinet refresh", "Prep, prime, and a durable finish"],
      ["Color consult", "Samples and a simple plan before we start"],
    ],
    reviews: [
      ["House looks new. Edges are sharp and they covered the floors.", "Carmen V."],
      ["Kitchen cabinets came out smooth, not brushed-on cheap.", "Joel A."],
      ["On time, fair price, and they cleaned up every drop cloth.", "Steph K."],
    ],
  },
  "auto repair": {
    label: "Auto Repair",
    theme: "repair",
    headline: (city) => `Honest auto repair in ${city}`,
    blurb: "Diagnostics, brakes, and tires with a clear estimate before we turn a wrench.",
    services: [
      ["Diagnostics", "Check-engine lights and no-start issues"],
      ["Brakes & tires", "Pads, rotors, rotations, and replacements"],
      ["Oil & maintenance", "Oil, filters, fluids, and scheduled service"],
      ["Collision repair", "Body work and getting you back on the road"],
    ],
    reviews: [
      ["Told me what was actually wrong and did not pad the ticket.", "Andre W."],
      ["Brakes done the same day. Car stops straight again.", "Kelly N."],
      ["Fair price on tires and they had me out before lunch.", "Omar S."],
    ],
  },
  restaurant: {
    label: "Restaurant / Food Truck",
    theme: "food",
    headline: (city) => `Good food, ready when you are, in ${city}`,
    blurb: "Order ahead, catering trays, and a menu people come back for.",
    services: [
      ["Dine-in & takeout", "Hot plates, fast pickup, and family orders"],
      ["Food truck stops", "Find us around town or book the truck"],
      ["Catering", "Trays, drop-off, and office lunches"],
      ["Bakery & cafe", "Coffee, pastries, and weekend specials"],
    ],
    reviews: [
      ["Tacos were ready when they said. Easy pickup.", "Luis R."],
      ["Catered the office lunch and everyone asked who made it.", "Erin P."],
      ["Best barbecue plate nearby. Portions are honest.", "Darius M."],
    ],
  },
  fitness: {
    label: "Gym & Fitness",
    theme: "fitness",
    headline: (city) => `Training, classes, and coaching in ${city}`,
    blurb: "First session is easy to book. Strength, boxing, and coaching that fits your week.",
    services: [
      ["Gym membership", "Open gym hours and a clean floor"],
      ["Personal training", "One-on-one sessions with a written plan"],
      ["Boxing & martial arts", "Pads, bags, and beginner-friendly classes"],
      ["Small group classes", "Strength and conditioning that stays on schedule"],
    ],
    reviews: [
      ["Coach actually watches form. I am stronger in a month.", "Tasha B."],
      ["Boxing class is tough and the gym stays clean.", "Ryan F."],
      ["Easy to book a trial session from my phone.", "Megan C."],
    ],
  },
  cleaning: {
    label: "Cleaning",
    theme: "clean",
    headline: (city) => `House and office cleaning in ${city}`,
    blurb: "Recurring cleans, move-outs, and carpets. Clear checklist. We text when we are done.",
    services: [
      ["House cleaning", "Kitchens, baths, floors, and dusting"],
      ["Deep clean", "Move-in, move-out, and first-time resets"],
      ["Janitorial", "Offices, shops, and after-hours service"],
      ["Carpet cleaning", "High-traffic rooms and stain treatment"],
    ],
    reviews: [
      ["Came home to a clean kitchen and they locked up.", "Natalie G."],
      ["Move-out clean passed inspection the first time.", "Victor H."],
      ["Office looks better every Monday. Easy to keep on the calendar.", "Sharon L."],
    ],
  },
  "pet grooming": {
    label: "Pet Grooming",
    theme: "pet",
    headline: (city) => `Dog grooming and pet care in ${city}`,
    blurb: "Baths, haircuts, and nail trims. Gentle handling and pickup times you can count on.",
    services: [
      ["Bath & brush", "Wash, dry, ears, and a tidy finish"],
      ["Full groom", "Breed cut, sanitary trim, and nails"],
      ["Nail trim", "Quick visit for nails and paw tidy"],
      ["De-shed", "Undercoat blow-out for heavy shedders"],
    ],
    reviews: [
      ["My doodle came home soft and the cut matched the photo.", "Brittany A."],
      ["They were patient with a nervous rescue. Booking again.", "Jonah K."],
      ["Nails done in 20 minutes and the shop smelled clean.", "Elena P."],
    ],
  },
  general: {
    label: "Local Business",
    theme: "general",
    headline: (city) => `Local service in ${city}`,
    blurb: "Clear pricing, local service, and a fast reply. Call or send a quote request today.",
    services: [
      ["Core services", "The work customers call for most"],
      ["Estimates", "Clear pricing before the job starts"],
      ["Same-week booking", "Most appointments available this week"],
      ["Local service", "On time, easy to reach, and ready to help"],
    ],
    reviews: [
      ["Called in the morning and they got me on the schedule this week.", "Alex P."],
      ["Clear price, showed up on time, and the work was done right.", "Jordan M."],
      ["Easy to reach and they followed through. Would hire again.", "Sam R."],
    ],
  },
};

window.capitalizeTrade = function capitalizeTrade(value) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (!text) return "Local Business";
  return text
    .split(" ")
    .map((word) => {
      if (!word) return word;
      if (word === word.toUpperCase() && /[A-Z]/.test(word) && word.length <= 5) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
};

window.normalizeTrade = function normalizeTrade(value) {
  const text = String(value || "")
    .toLowerCase()
    .replace(/[+_/,&-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return "general";
  if (window.LOCALFORGE_TRADES[text]) return text;

  const rules = [
    ["roofing", ["roof"]],
    ["plumbing", ["plumb"]],
    ["tree", ["tree"]],
    ["painting", ["paint"]],
    ["concrete", ["concrete", "remodel", "paving"]],
    ["handyman", ["handy"]],
    ["pressure", ["pressure", "wash"]],
    ["detailing", ["detail"]],
    ["auto repair", ["auto repair", "mechanic", "auto shop", "tire", "collision", "auto"]],
    ["landscaping", ["lawn", "landscap"]],
    ["barbershop", ["barber", "cuts"]],
    ["hair salon", ["hair"]],
    ["nail salon", ["nail", "manicure"]],
    ["lash studio", ["lash", "wax", "brow", "esthetic", "spa"]],
    ["hair salon", ["salon", "stylist", "threading"]],
    ["lash studio", ["beauty"]],
    ["fencing", ["fenc", "gate"]],
    ["sprinkler", ["sprinkler", "irrigation"]],
    ["restaurant", ["restaurant", "food truck", "catering", "bakery", "cafe", "bbq", "taco"]],
    ["fitness", ["fitness", "gym", "personal trainer", "boxing", "martial"]],
    ["cleaning", ["clean", "janitor", "maid"]],
    ["pet grooming", ["groom", "pet care", "pet"]],
  ];

  for (const [key, needles] of rules) {
    if (needles.some((needle) => text.includes(needle))) return key;
  }
  return "general";
};

window.getTradeTemplate = function getTradeTemplate(value) {
  const key = window.normalizeTrade(value);
  const template = window.LOCALFORGE_TRADES[key] || window.LOCALFORGE_TRADES.general;
  if (key !== "general") return template;

  const label = window.capitalizeTrade(value);
  return {
    ...template,
    label,
    headline: (city) => `${label} in ${city}`,
  };
};
