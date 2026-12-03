/*
  ZA & Imani Auto Parts: product list
  -----------------------------------
  To add a part, copy one block and change it.
    id        unique, used in links (letters, numbers, dashes)
    category  headlights | tail-lights | bumpers | grilles | bonnets | front-ends | mirrors | cooling | other
    brand     car brand shown in bold under the photo
    model     model and years, shown under the brand
    title     what the part is
    text      short description of the part
    note      optional; the client's own text for this part.
              If left out, SITE.defaultNote (below) is shown instead.
    images    file names in images/products (first one is the cover)
    check     true = identification still needs confirming with the client
*/

const SITE = {
  name: "ZA & Imani Auto Parts",
  // Sample contact details, replace with the client's real ones
  phoneDisplay: "000 000 0000",
  whatsapp: "27000000000", // international format, no + or spaces
  email: "sales@example.com",
  address: "Address to be added",
  hours: "Mon–Fri 08:00–17:00 · Sat 08:00–13:00",
  // Text shown under every description until the client's own text is added
  defaultNote: "Contact us for price and availability."
};

const PRODUCTS = [
  // ---------- Headlights ----------
  {
    id: "vw-polo-gti-headlight", category: "headlights",
    brand: "Volkswagen", model: "Polo GTI (AW) · 2018–2021",
    title: "LED headlight",
    text: "LED headlight for the sixth-generation Polo GTI, with the signature red GTI accent line and integrated LED daytime running light.",
    images: ["vw-polo-gti-headlight-1.jpg", "vw-polo-gti-headlight-2.jpg"]
  },
  {
    id: "range-rover-sport-headlight", category: "headlights",
    brand: "Land Rover", model: "Range Rover Sport (L494) facelift · 2018–2022",
    title: "LED headlight",
    text: "Land Rover LED headlight for the facelifted Range Rover Sport, with the distinctive slatted LED signature.",
    images: ["range-rover-sport-headlight-1.jpg", "range-rover-sport-headlight-2.jpg"]
  },
  {
    id: "mercedes-gle-headlights", category: "headlights",
    brand: "Mercedes-Benz", model: "GLE (W166) · 2015–2019",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights for the GLE SUV, with twin projectors and the swept LED daytime running light.",
    images: ["mercedes-gle-headlights-1.jpg", "mercedes-gle-headlights-2.jpg"]
  },
  {
    id: "mercedes-c-class-headlight", category: "headlights",
    brand: "Mercedes-Benz", model: "C-Class (W205) facelift · 2018–2021",
    title: "LED High Performance headlight",
    text: "LED High Performance headlight for the facelifted C-Class, with the multi-reflector LED array and full-length LED eyebrow.",
    images: ["mercedes-c-class-headlight.jpg"]
  },
  {
    id: "mercedes-a-class-headlights", category: "headlights",
    brand: "Mercedes-Benz", model: "A-Class (W177) · 2018 onwards",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights for the current A-Class, with the slim torch-style daytime running light.",
    images: ["mercedes-a-class-headlights.jpg"]
  },
  {
    id: "mercedes-cls-headlight", category: "headlights",
    brand: "Mercedes-Benz", model: "CLS (W218) facelift · 2014–2017",
    title: "Multibeam LED headlight",
    text: "Multibeam LED headlight for the facelifted CLS, with the individually controlled LED strip and double eyebrow light.",
    images: ["mercedes-cls-headlight.jpg", "mercedes-cls-headlight-2.jpg"]
  },
  {
    id: "mercedes-e-class-headlights", category: "headlights",
    brand: "Mercedes-Benz", model: "E-Class (W213) · 2016–2020",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights for the E-Class, with the double-curve LED daytime running light.",
    images: ["mercedes-e-class-headlights.jpg"], check: true
  },
  {
    id: "bmw-x3-g01-headlight", category: "headlights",
    brand: "BMW", model: "X3 (G01) / X4 (G02) · 2017–2021",
    title: "Adaptive LED headlight",
    text: "Adaptive LED headlight for the X3 and X4, with the hexagonal LED daytime running rings.",
    images: ["bmw-x3-g01-headlight.jpg"]
  },
  {
    id: "bmw-5-series-g30-headlight", category: "headlights",
    brand: "BMW", model: "5 Series (G30/G31) · 2017–2020",
    title: "LED headlight",
    text: "LED headlight for the 5 Series sedan and Touring, with the hexagonal LED rings that run into the kidney grille.",
    images: ["bmw-5-series-g30-headlight.jpg"]
  },
  {
    id: "bmw-4-series-headlight", category: "headlights",
    brand: "BMW", model: "4 Series (F32/F33/F36) LCI · 2017–2020",
    title: "Full LED headlight",
    text: "Full LED headlight for the facelifted 4 Series Coupé, Convertible and Gran Coupé, with hexagonal LED daytime running light.",
    images: ["bmw-4-series-headlight.jpg"]
  },
  {
    id: "bmw-3-series-headlight", category: "headlights",
    brand: "BMW", model: "3 Series (F30/F31/F34 GT)",
    title: "LED headlight",
    text: "LED headlight for the F-generation 3 Series, with twin LED rings under the full-width eyebrow.",
    images: ["bmw-3-series-headlight.jpg"], check: true
  },
  {
    id: "bmw-2-series-headlight", category: "headlights",
    brand: "BMW", model: "2 Series Coupé / Convertible (F22/F23)",
    title: "LED headlight",
    text: "BMW LED headlight for the 2 Series Coupé and Convertible, with twin LED rings and LED eyebrow.",
    images: ["bmw-2-series-headlight.jpg"]
  },
  {
    id: "bmw-1-series-f40-headlights", category: "headlights",
    brand: "BMW", model: "1 Series (F40) · 2019 onwards",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights for the current 1 Series hatch, with the angular twin LED daytime running lights.",
    images: ["bmw-1-series-f40-headlights.jpg", "bmw-1-series-f40-headlights-2.jpg"]
  },
  {
    id: "bmw-x1-f48-headlight", category: "headlights",
    brand: "BMW", model: "X1 (F48) · 2015–2019",
    title: "LED headlight",
    text: "LED headlight for the X1, with hexagonal LED daytime running rings and LED indicator.",
    images: ["bmw-x1-f48-headlight.jpg"]
  },
  {
    id: "bmw-x1-lci-headlight", category: "headlights",
    brand: "BMW", model: "X1 (F48) LCI · 2019–2022",
    title: "LED headlight",
    text: "LED headlight for the facelifted X1, with the sharper twin LED daytime running light.",
    images: ["bmw-x1-lci-headlight.jpg", "bmw-x1-lci-headlight-2.jpg"], check: true
  },
  {
    id: "vw-led-headlight-2gn", category: "headlights",
    brand: "Volkswagen", model: "Part no. 2GN 941 036 B",
    title: "LED headlight (right-hand)",
    text: "Valeo-made Volkswagen LED headlight for the right-hand side, built in 2022. Send us your VIN and we'll confirm it fits your car.",
    images: ["vw-led-headlight-2gn-1.jpg", "vw-led-headlight-2gn-2.jpg"], check: true
  },
  {
    id: "headlight-unidentified", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with chrome trim. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-unidentified.jpg"], check: true
  },

  // ---------- Bumpers ----------
  {
    id: "bmw-1-series-f40-m-sport-bumper", category: "bumpers",
    brand: "BMW", model: "1 Series (F40) M Sport · 2019 onwards",
    title: "Front bumper with kidney grille",
    text: "M Sport front bumper for the current 1 Series, supplied with the chrome kidney grille. Shown in blue.",
    images: ["bmw-1-series-f40-m-sport-bumper.jpg"]
  },
  {
    id: "bmw-2-series-m-sport-bumper", category: "bumpers",
    brand: "BMW", model: "2 Series (F22/F23) M Sport",
    title: "Front bumper",
    text: "M Sport front bumper for the 2 Series Coupé and Convertible, with parking-sensor holes and large side air intakes.",
    images: ["bmw-2-series-m-sport-bumper-1.jpg", "bmw-2-series-m-sport-bumper-2.jpg", "bmw-2-series-m-sport-bumper-3.jpg", "bmw-2-series-m-sport-bumper-4.jpg", "bmw-2-series-m-sport-bumper-5.jpg"]
  },
  {
    id: "front-bumper-black", category: "bumpers",
    brand: "Front bumper", model: "Ask us about fitment",
    title: "Front bumper (black)",
    text: "Black front bumper with lower grille trim. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["front-bumper-black.jpg"], check: true
  },
  {
    id: "front-bumper-and-fender-black", category: "bumpers",
    brand: "Front bumper & fender", model: "Ask us about fitment",
    title: "Front bumper and fender (black)",
    text: "Black front bumper with matching front fender. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["front-bumper-and-fender-black.jpg", "front-bumper-and-fender-black-2.jpg"], check: true
  },

  // ---------- Grilles ----------
  {
    id: "audi-grille", category: "grilles",
    brand: "Audi", model: "Q-series SUV · ask us about fitment",
    title: "Front grille with Audi rings",
    text: "Audi Singleframe front grille with chrome surround, number-plate mount and the four-ring badge.",
    images: ["audi-grille-1.jpg", "audi-grille-2.jpg"], check: true
  },

  // ---------- Front-ends ----------
  {
    id: "mercedes-v-class-front-end", category: "front-ends",
    brand: "Mercedes-Benz", model: "V-Class (W447) · 2014–2019",
    title: "Complete front-end (nose cut)",
    text: "Complete front-end for the V-Class: bonnet, diamond grille, front bumper and LED headlights.",
    images: ["mercedes-v-class-front-end.jpg"]
  },

  // ---------- Bonnets ----------
  {
    id: "bonnet-silver", category: "bonnets",
    brand: "Bonnet", model: "Ask us about fitment",
    title: "Bonnet (silver)",
    text: "Silver bonnet. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["bonnet-silver.jpg"], check: true
  },
  {
    id: "bonnet-new", category: "bonnets",
    brand: "Bonnet", model: "Ask us about fitment",
    title: "Bonnet (new, boxed)",
    text: "New bonnet, still in protective packaging. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["bonnet-new.jpg", "bonnet-new-2.jpg", "bonnet-new-3.jpg"], check: true
  },

  // ---------- Other ----------
  {
    id: "aluminium-mounting-bracket", category: "other",
    brand: "Mounting bracket", model: "Ask us about fitment",
    title: "Aluminium mounting bracket",
    text: "Cast aluminium mounting bracket. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["aluminium-mounting-bracket.jpg"], check: true
  },
  // ---------- Headlights (batch 3) ----------
  {
    id: "bmw-led-headlights-pair", category: "headlights",
    brand: "BMW", model: "Ask us about fitment",
    title: "LED headlights (pair)",
    text: "Left and right BMW LED headlights with blue accents in the daytime running lights. \"BMW LED\" is printed on the lens. Send us your VIN and we'll confirm it fits your car.",
    images: ["bmw-led-headlights-pair-1.jpg", "bmw-led-headlights-pair-2.jpg"]
  },
  {
    id: "bmw-led-headlight", category: "headlights",
    brand: "BMW", model: "Ask us about fitment",
    title: "LED headlight",
    text: "BMW LED headlight. The BMW label is on the housing and \"BMW LED\" is printed on the lens. Send us your VIN and we'll confirm it fits your car.",
    images: ["bmw-led-headlight.jpg"]
  },
  {
    id: "porsche-four-point-led-headlights", category: "headlights",
    brand: "Porsche", model: "Ask us about fitment",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights with tinted lenses and the four-point LED daytime running light. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["porsche-four-point-led-headlights-1.jpg", "porsche-four-point-led-headlights-2.jpg"], check: true
  },
  {
    id: "headlight-teardrop-led", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "Teardrop-shaped LED headlight with a tinted lens. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-teardrop-led-1.jpg", "headlight-teardrop-led-2.jpg"], check: true
  },
  {
    id: "headlight-twin-projector", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "Headlight with twin projectors",
    text: "Teardrop-shaped headlight with two round projector lenses. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-twin-projector-1.jpg", "headlight-twin-projector-2.jpg"], check: true
  },
  {
    id: "headlight-twin-projector-b", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "Headlight with twin projectors",
    text: "Teardrop-shaped headlight with two round projector lenses. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-twin-projector-b.jpg"], check: true
  },
  {
    id: "headlights-pair-curved-drl", category: "headlights",
    brand: "Headlights", model: "Ask us about fitment",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights with a curved daytime running light strip. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlights-pair-curved-drl-1.jpg", "headlights-pair-curved-drl-2.jpg"], check: true
  },
  {
    id: "headlights-pair-led-strip", category: "headlights",
    brand: "Headlights", model: "Ask us about fitment",
    title: "LED headlights (pair)",
    text: "Left and right headlights with a segmented LED daytime running light strip. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlights-pair-led-strip.jpg"], check: true
  },
  {
    id: "headlights-pair-angular-drl", category: "headlights",
    brand: "Headlights", model: "Ask us about fitment",
    title: "LED headlights (pair)",
    text: "Left and right LED headlights with an angular daytime running light. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlights-pair-angular-drl-1.jpg", "headlights-pair-angular-drl-2.jpg", "headlights-pair-angular-drl-3.jpg"], check: true
  },
  {
    id: "headlight-led-strip", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "Headlight with a curved LED daytime running light strip and projector lens. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-strip-1.jpg", "headlight-led-strip-2.jpg"], check: true
  },
  {
    id: "headlight-dark-lens", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "Headlight with a black housing and clear lens. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-dark-lens-1.jpg", "headlight-dark-lens-2.jpg"], check: true
  },
  {
    id: "headlight-split-drl", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a full-width daytime running light and a separate lower LED element. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-split-drl-1.jpg", "headlight-split-drl-2.jpg"], check: true
  },
  {
    id: "headlight-led-thin-drl", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a thin daytime running light along the top edge. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-thin-drl-1.jpg", "headlight-led-thin-drl-2.jpg"], check: true
  },
  {
    id: "headlight-led-vertical", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a daytime running light around the outer edge. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-vertical.jpg"], check: true
  },
  {
    id: "headlight-led-loop-drl", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a looped daytime running light. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-loop-drl.jpg"], check: true
  },
  {
    id: "headlight-dark-housing", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "Headlight",
    text: "Headlight with a dark inner housing. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-dark-housing.jpg"], check: true
  },
  {
    id: "headlight-led-slim-drl", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a slim daytime running light along the lower edge. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-slim-drl.jpg"], check: true
  },
  {
    id: "headlight-led-wide", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "Wide LED headlight with a full-length daytime running light along the top. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-wide-1.jpg", "headlight-led-wide-2.jpg"], check: true
  },
  {
    id: "headlight-led-angular", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a tinted lens and angular shape. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-angular.jpg"], check: true
  },

  {
    id: "headlight-led-top-strip", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with a full-length LED strip along the top edge and twin LED projectors. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-led-top-strip.jpg"], check: true
  },
  {
    id: "headlight-layered-strips", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "LED headlight",
    text: "LED headlight with layered light strips along the top edge and a daytime running light along the bottom. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-layered-strips-1.jpg", "headlight-layered-strips-2.jpg"], check: true
  },
  {
    id: "headlight-silver-trim", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "Headlight",
    text: "Headlight with a silver trim strip along one edge and a projector lens. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-silver-trim.jpg"], check: true
  },
  {
    id: "headlight-chrome-projector", category: "headlights",
    brand: "Headlight", model: "Ask us about fitment",
    title: "Headlight",
    text: "Headlight with a chrome interior, a round projector lens and a separate lower lamp. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["headlight-chrome-projector.jpg"], check: true
  },
  // ---------- Tail lights ----------
  {
    id: "tail-light-red-black", category: "tail-lights",
    brand: "Tail light", model: "Ask us about fitment",
    title: "LED tail light",
    text: "LED tail light in red and black. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["tail-light-red-black-1.jpg", "tail-light-red-black-2.jpg"], check: true
  },
  {
    id: "tail-light-vertical", category: "tail-lights",
    brand: "Tail light", model: "Ask us about fitment",
    title: "LED tail light",
    text: "Tall LED tail light with angled light bars. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["tail-light-vertical-1.jpg", "tail-light-vertical-2.jpg"], check: true
  },
  {
    id: "tail-light-horizontal", category: "tail-lights",
    brand: "Tail light", model: "Ask us about fitment",
    title: "LED tail light",
    text: "Horizontal LED tail light with segmented light bars. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["tail-light-horizontal-1.jpg", "tail-light-horizontal-2.jpg"], check: true
  },

  // ---------- Bumpers (batch 3) ----------
  {
    id: "range-rover-sport-svr-front-bumper", category: "bumpers",
    brand: "Land Rover", model: "Range Rover Sport (L494) · SVR style",
    title: "Front bumper",
    text: "SVR-style front bumper with large mesh side intakes and a lower grille, in light grey. Contact us to confirm it fits your car.",
    images: ["range-rover-sport-svr-front-bumper-1.jpg", "range-rover-sport-svr-front-bumper-2.jpg"], check: true
  },
  {
    id: "mercedes-c-class-w205-amg-front-bumper", category: "bumpers",
    brand: "Mercedes-Benz", model: "C-Class (W205) · AMG Line",
    title: "Front bumper (white)",
    text: "White AMG Line front bumper with the wide grille opening and side air intakes. Contact us to confirm it fits your car.",
    images: ["mercedes-c-class-w205-amg-front-bumper-1.jpg", "mercedes-c-class-w205-amg-front-bumper-2.jpg"], check: true
  },
  {
    id: "front-bumper-white-three-intakes", category: "bumpers",
    brand: "Front bumper", model: "Ask us about fitment",
    title: "Front bumper (white)",
    text: "White front bumper with a large centre air intake and two side intakes. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["front-bumper-white-three-intakes.jpg"], check: true
  },
  {
    id: "front-bumper-primer", category: "bumpers",
    brand: "Front bumper", model: "Ask us about fitment",
    title: "Front bumper (unpainted)",
    text: "Unpainted front bumper in dark primer, ready for paint, with a large centre air intake and two side intakes. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["front-bumper-primer-1.jpg", "front-bumper-primer-2.jpg"], check: true
  },
  {
    id: "front-bumper-white-light-strips", category: "bumpers",
    brand: "Front bumper", model: "Ask us about fitment",
    title: "Front bumper (white)",
    text: "White front bumper with side air intakes and light-strip openings. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["front-bumper-white-light-strips.jpg"], check: true
  },
  {
    id: "front-bumper-white-twin-openings", category: "bumpers",
    brand: "Front bumper", model: "Ask us about fitment",
    title: "Front bumper (white)",
    text: "White front bumper with two large openings and parking-sensor holes. Photo shows the inside of the bumper. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["front-bumper-white-twin-openings.jpg"], check: true
  },
  {
    id: "bumper-silver", category: "bumpers",
    brand: "Bumper", model: "Ask us about fitment",
    title: "Bumper (silver)",
    text: "Silver bumper with side vents. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["bumper-silver-1.jpg", "bumper-silver-2.jpg"], check: true
  },

  // ---------- Grilles (batch 3) ----------
  {
    id: "audi-a3-grille", category: "grilles",
    brand: "Audi", model: "A3 · ask us about the year",
    title: "Front grille (black honeycomb)",
    text: "Black honeycomb Singleframe grille with the four rings. \"A3 Audi\" is marked on the frame. Send us your car's year and we'll confirm it fits.",
    images: ["audi-a3-grille.jpg"]
  },
  {
    id: "audi-quattro-grille", category: "grilles",
    brand: "Audi", model: "Ask us about fitment",
    title: "Front grille with quattro badge",
    text: "Audi grille with chrome vertical bars, chrome surround, the four rings and a quattro badge. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["audi-quattro-grille.jpg"], check: true
  },

  // ---------- Bonnets (batch 3) ----------
  {
    id: "bmw-bonnet-white", category: "bonnets",
    brand: "BMW", model: "Ask us about fitment",
    title: "Bonnet (white)",
    text: "White BMW bonnet with the BMW badge fitted. Send us your car's model and year and we'll confirm it fits.",
    images: ["bmw-bonnet-white.jpg"]
  },
  {
    id: "bonnet-white", category: "bonnets",
    brand: "Bonnet", model: "Ask us about fitment",
    title: "Bonnet (white)",
    text: "White bonnet. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["bonnet-white-1.jpg", "bonnet-white-2.jpg"], check: true
  },

  // ---------- Mirrors ----------
  {
    id: "door-mirror-left", category: "mirrors",
    brand: "Door mirror", model: "Ask us about fitment",
    title: "Door mirror (left-hand side)",
    text: "Black left-hand side door mirror with the mirror glass in place. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["door-mirror-left-1.jpg", "door-mirror-left-2.jpg"], check: true
  },

  // ---------- Radiator & cooling ----------
  {
    id: "radiator-fan", category: "cooling",
    brand: "Radiator fan", model: "Ask us about fitment",
    title: "Radiator cooling fan with shroud",
    text: "Electric radiator cooling fan in its shroud. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["radiator-fan-1.jpg", "radiator-fan-2.jpg"], check: true
  },
  {
    id: "radiator-support-a", category: "cooling",
    brand: "Radiator support", model: "Ask us about fitment",
    title: "Radiator support (front panel)",
    text: "Black front panel that carries the radiator and front-end parts. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["radiator-support-a-1.jpg", "radiator-support-a-2.jpg"], check: true
  },
  {
    id: "radiator-support-b", category: "cooling",
    brand: "Radiator support", model: "Ask us about fitment",
    title: "Radiator support (front panel)",
    text: "Black front panel that carries the radiator and front-end parts. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["radiator-support-b-1.jpg", "radiator-support-b-2.jpg"], check: true
  },
  {
    id: "radiator-support-c", category: "cooling",
    brand: "Radiator support", model: "Ask us about fitment",
    title: "Radiator support (front-end carrier)",
    text: "Black front-end carrier frame. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["radiator-support-c-1.jpg", "radiator-support-c-2.jpg"], check: true
  },

  // ---------- Other (batch 3) ----------
  {
    id: "differential-new", category: "other",
    brand: "Differential", model: "Ask us about fitment",
    title: "Differential (new)",
    text: "New differential in an aluminium housing, still in its packaging. Send us the part number from your old unit and we'll confirm it matches.",
    images: ["differential-new-1.jpg", "differential-new-2.jpg"], check: true
  }
];
