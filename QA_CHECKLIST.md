# QA checklist

Run on the production build, 4 December 2026, in Chrome. Phone and tablet sizes were emulated, not tested on real devices.

English and Arabic home pages and the loop checking service page were tested at every size.

## Layout: 320, 375, 414, 768, 1024, 1280, 1440 and 1920 px wide

| Check | Result |
|---|---|
| No sideways scrolling, nothing outside the screen | Pass |
| No cut-off text | Pass |
| Industry cards: 6, all the same size from 768 px up | Pass |
| Section headings share one edge | Pass |
| Language switch visible, and works in both directions | Pass |
| Links and buttons at least 24 px tall | Pass |
| No broken images, missing alt text or dead page links | Pass |
| No console errors or failed requests | Pass |

## Phone actions (375 px)

| Check | Result |
|---|---|
| Menu opens, closes and jumps to the section | Pass |
| Page still scrolls after using the menu | Pass |
| Form asks for a missing subject | Pass |
| Form opens WhatsApp with the message filled in | Pass |

## Speed

| Test | Result |
|---|---|
| Lighthouse, phone | 99 performance, 100 accessibility, best practices and SEO |
| Lighthouse, desktop | 100 performance, accessibility, best practices and SEO |
| 6x slower CPU on slow 4G | Text visible in 0.9 s, scrolls at 48 fps |
| 4x slower CPU, no graphics card | Text visible in 0.3 s, scrolls at 46 fps |
| Download before the page is ready | 579 KB |

## Still to check by hand

- [ ] A real iPhone and a real Android phone
- [ ] Arabic text, read by a native speaker
- [ ] Safari, Firefox and Edge
- [ ] A test enquiry on the live site after publishing
