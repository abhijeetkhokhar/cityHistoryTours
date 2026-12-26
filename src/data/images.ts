/**
 * Photo library: every photo used on the site, with its alt text and size.
 */

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const img = (
  file: string,
  alt: string,
  width: number,
  height: number,
): SiteImage => ({ src: `/images/${file}.jpg`, alt, width, height });

export const images = {
  barcelonaSkyline: img(
    "barcelona-skyline-sunset",
    "Barcelona skyline at sunset with the towers of the Sagrada Familia rising above the city",
    2400, 1566,
  ),
  barcelonaPanorama: img(
    "barcelona-panorama-dusk",
    "Panoramic view over Barcelona at dusk from the hills above the city",
    2000, 1333,
  ),
  barcelonaCoast: img(
    "barcelona-coast-aerial",
    "Aerial view of Barcelona's coastline, beaches and city blocks on a sunny day",
    1800, 1201,
  ),

  sagradaFacade: img(
    "sagrada-familia-facade",
    "Sculpted Passion façade of the Sagrada Familia against a deep blue sky",
    2400, 1600,
  ),
  sagradaTowers: img(
    "sagrada-familia-towers",
    "Looking up at the spires of the Sagrada Familia from below the Passion façade",
    1600, 1067,
  ),
  sagradaInterior: img(
    "sagrada-familia-interior",
    "Interior of the Sagrada Familia with coloured light from the stained-glass windows",
    1600, 1067,
  ),
  sagradaNight: img(
    "sagrada-familia-night",
    "The Sagrada Familia illuminated at night, framed by trees and a street lamp",
    1400, 2100,
  ),
  sagradaDetail: img(
    "sagrada-familia-detail",
    "Close-up of the angular stone sculpture of the Sagrada Familia's Passion façade",
    1600, 1280,
  ),
  sagradaDoor: img(
    "sagrada-familia-door",
    "Bronze door of the Sagrada Familia covered in raised inscriptions",
    1400, 2100,
  ),

  parkGuellDragon: img(
    "park-guell-dragon",
    "The famous mosaic dragon on the main stairway of Park Güell",
    2400, 1800,
  ),
  parkGuellBench: img(
    "park-guell-bench",
    "Detail of the curving trencadís mosaic bench in Park Güell",
    1400, 2100,
  ),
  parkGuellColonnade: img(
    "park-guell-colonnade",
    "Sunlit stone colonnade with leaning columns in Park Güell",
    1400, 1867,
  ),
  parkGuellPavilion: img(
    "park-guell-pavilion",
    "Mosaic-topped entrance pavilion of Park Güell overlooking Barcelona",
    1400, 2100,
  ),
  parkGuellViaduct: img(
    "park-guell-viaduct",
    "Rustic stone viaduct among the trees of Park Güell",
    1400, 1750,
  ),

  placaSantJaume: img(
    "gothic-quarter-placa-sant-jaume",
    "Barcelona City Hall on Plaça de Sant Jaume in the Gothic Quarter",
    2400, 1600,
  ),
  gothicStreet: img(
    "gothic-quarter-street",
    "Narrow street in Barcelona's old town lined with balconies and lanterns",
    1400, 2100,
  ),
  eveningStreet: img(
    "barcelona-evening-street",
    "Evening view down a tall, narrow Barcelona street towards a church spire",
    1400, 2305,
  ),
  placaReial: img(
    "placa-reial",
    "Fountain and arcaded façades of Plaça Reial in Barcelona",
    1600, 1067,
  ),
  arcDeTriomf: img(
    "arc-de-triomf",
    "The red-brick Arc de Triomf in Barcelona under a clear blue sky",
    1600, 1200,
  ),
  arcDeTriomfNight: img(
    "arc-de-triomf-night",
    "The Arc de Triomf lit up at night with people walking beneath it",
    1400, 1865,
  ),

  montserratPeaks: img(
    "montserrat-monastery-peaks",
    "Montserrat monastery set beneath the jagged rock peaks of the mountain",
    2400, 1800,
  ),
  montserratMonastery: img(
    "montserrat-monastery-close",
    "Montserrat monastery buildings in front of towering rock formations",
    1600, 1067,
  ),
  montserratAbove: img(
    "montserrat-from-above",
    "Montserrat monastery seen from above, nestled in a mountain ravine",
    1600, 1067,
  ),
  montserratValley: img(
    "montserrat-valley",
    "Montserrat's rocky ridges above a wide river valley",
    1600, 1067,
  ),
  montserratMisty: img(
    "montserrat-misty",
    "Misty Montserrat mountain with the monastery at its foot",
    1600, 1067,
  ),
  montserratCliffs: img(
    "montserrat-cliffs",
    "Steep cliffs of Montserrat with the monastery complex far below",
    1400, 1750,
  ),
  montserratRidge: img(
    "montserrat-ridge",
    "Panoramic view of Montserrat's serrated ridge and surrounding hills",
    1600, 897,
  ),
} satisfies Record<string, SiteImage>;
