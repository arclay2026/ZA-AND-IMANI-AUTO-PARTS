/*
  ZA & Imani Auto Parts: product list
  -----------------------------------
  To add a part, copy one block and change it.
    id        unique, used in links (letters, numbers, dashes)
    category  headlights | bumpers | grilles | bonnets | front-ends | other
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
    images: ["mercedes-cls-headlight.jpg"]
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
    images: ["bmw-1-series-f40-headlights.jpg"]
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
    images: ["bmw-x1-lci-headlight.jpg"], check: true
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
    images: ["bmw-2-series-m-sport-bumper-1.jpg", "bmw-2-series-m-sport-bumper-2.jpg"]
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
    images: ["bonnet-new.jpg"], check: true
  },

  // ---------- Other ----------
  {
    id: "aluminium-mounting-bracket", category: "other",
    brand: "Mounting bracket", model: "Ask us about fitment",
    title: "Aluminium mounting bracket",
    text: "Cast aluminium mounting bracket. Contact us with your vehicle details and we'll confirm fitment.",
    images: ["aluminium-mounting-bracket.jpg"], check: true
  }
];
