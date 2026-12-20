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
};

window.normalizeTrade = function normalizeTrade(value) {
  const text = String(value || "").toLowerCase();
  if (text.includes("roof")) return "roofing";
  if (text.includes("plumb")) return "plumbing";
  if (text.includes("tree")) return "tree";
  if (text.includes("concrete") || text.includes("remodel") || text.includes("paving")) return "concrete";
  if (text.includes("handy")) return "handyman";
  if (text.includes("pressure") || text.includes("wash")) return "pressure";
  if (text.includes("detail") || text.includes("auto")) return "detailing";
  if (text.includes("lawn") || text.includes("landscap")) return "landscaping";
  return window.LOCALFORGE_TRADES[text] ? text : "roofing";
};
