# Unslop notes

Pass made with the unslop skill by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

## Audit (first build)

Level: light. Built against the skill from the start, so the first render showed a few real signs rather than a pile:

- Hero: headline at 66px over five lines pushed the actions below the fold on laptops and left a dead band under the illustration
- Hero: the first screen didn't fill the viewport, so the next section's edge sat awkwardly at the bottom
- Recent work: images were lazy-loaded and showed as empty cards until scrolled into view
- Price guide on phones: price ranges wrapped mid-figure ("$780 to" then "$1,150")
- Screenshots taken during smooth scrolling caught the page mid-motion (fixed in the capture, the page itself was fine)

None of: gradients, glows, gradient text, emoji, uppercase tracked labels, pill badges, greeting headline, hover scale, transition-all, looping motion, hype words, italic emphasis.

## Direction

- Product: a one page site for a two-person upholstery workshop that wants quote requests from photos
- Character: patient, tactile, a little dry
- World: the workshop bench, fabric swatch books, brass nailheads, an old corn store with a green door
- Moments: the ochre boucle wingback in the hero and the three finished pieces in Recent work, each in its real fabric
- Signature: a fabric swatch chip with pinked edges, used for the logo mark and every fabric caption, nowhere else

## Fixes

- Spacing: hero centered in the first screen (min height of the viewport less the header), sections on 96px (64px on phones), cards share 20/24px padding
- Color: warm paper ramp, one madder red accent for actions and links, the dark band reserved for Visit; rich color only inside the illustrations
- Copy: headline names what they do and where; labels and buttons without periods; prices as ranges with what they cover
- Type: Gloock 400 for headings only, Karla for everything else, tabular figures in the price table, headline down to 58px max
- Layout: split hero, services as a ruled two-column list instead of equal cards, work grid 2:1:1, prices and about as text-beside-detail splits
- Details and motion: 10/16px radii, nested; color transitions only, a 0.98 press, smooth scrolling only without reduced motion; images load eagerly (they're small SVGs); price figures never wrap on phones

## Screenshots

- screenshot-2: Recent work (sofa, dining chair and bench with fabric captions)
- screenshot-3: How it works, with the price guide starting below

UK rewrite (17 December 2026): Thornbury, South Gloucestershire; prices in pounds including VAT, fabric in metres, UK phone and postcode, UK spelling (labour, colour, autumn).
