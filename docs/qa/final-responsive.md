# Final responsive visual QA

Method: Chrome (puppeteer) on `next start` port 3197. Widths 320/360/390/768/1024/1440/1920 and 844x390, in dark with uz and ru, for the overflow measurement. 76 PNGs and `metrics.json` are in `/tmp/claude-1000/s/717803979323/scratchpad/final-visual/`, named `<w>-<theme>-<lang>-<section>.png` and `season-<name>-<w>-header|footer.png`.

Note: section shots are taken at exact `scrollTo(section top)`, which ignores the CSS `scroll-margin-top`. The header therefore overlaps the first line of each section in the PNGs. This is a harness artifact and not a bug, because real anchor jumps now use `--header-offset`.

Viewed: about 12 of the 76 PNGs (360 home/portfolio/process, 390 light services, 1024 ru home/portfolio, 1440 ru services, all season header/footer montages). The rest were checked by metrics only.

## Horizontal overflow
`scrollWidth` equals the viewport width minus the 8px scrollbar at all 8 sizes in both uz and ru, and no element protrudes outside a non-clipping ancestor (0 offenders everywhere). No horizontal scroll. The header fits at 1024 in ru (width 984, scrollWidth 982, no wrap, the nav sits next to the lang switch and CTA).

## Old items (docs/qa/responsive.md)
| # | Old issue | Status |
|---|---|---|
| 1 | Floating dock covers content | FIXED (no dock is visible on any screenshot) |
| 2 | Portfolio meta line truncated at 1024 | FIXED (meta wraps; the tag drops to a second line in ru) |
| 3 | Large process-to-faq gap at 768 | NOT RE-CHECKED visually (768 was metrics-only; spacing is now uniform `py-14 sm:py-24`, process uses `lg:py-24`). Treat as likely FIXED |
| 4 | Empty space under hero CTAs | STILL OPEN (about 150-200px at 1440 and 1024) |
| 5 | Fixed header covers anchor targets | FIXED (`html section[id] { scroll-margin-top }` in `src/app/liquid.css`) |
| 6 | Landscape 844x390 header | NOT RE-CHECKED visually (header is now 50px tall, was about 80px). Likely FIXED |
| 7 | Duplicate controls in footer and dock | FIXED (dock gone) |
| 8 | Orphan last words in headings | PARTLY OPEN (see N5) |
| 9 | Filter chips cut at the edge without a hint | STILL OPEN (see N4) |
| 10 | 1920 container is narrow | STILL OPEN, Low and acceptable |

## New and remaining issues
| # | Issue | Width / theme / lang / season | Section | Screenshot | Likely file | Fix | Severity |
|---|---|---|---|---|---|---|---|
| N1 | The autumn leaf pile at the bottom right of the footer sits on top of the RU/EN buttons and the Telegram button | 1440 / dark / uz / autumn | footer | `final-visual/season-autumn-1440-footer.png` | `src/components/seasons/index.tsx`, `src/components/CtaAndFooter.tsx` | Add `pointer-events-none`, lower z-index below the controls, and shift or shrink the pile so it ends below the control row | Medium |
| N2 | The summer light rays cross the "NEX" letters in the footer wordmark, with a brownish haze that looks like dirt | 1440 and 360 / dark / uz / summer | footer | `final-visual/season-summer-1440-footer.png` | `src/components/seasons/index.tsx` | Lower the opacity, move the rays to the corner or behind the wordmark | Low |
| N3 | Autumn and spring leaves and petals overlap the header top edge, and at the footer stage the "Aloqa" eyebrow collides with them. Winter icicles hang over the hero eyebrow row at 1024 | 1440, 1024 / dark / uz, ru / autumn, spring, winter | header | `final-visual/season-autumn-1440-footer.png`, `final-visual/1024-dark-ru-home.png` | `src/components/seasons/index.tsx`, `Navbar.tsx` | Clip decorations to the header box or push them above it. They never cover nav text or buttons | Low |
| N4 | The portfolio filter row is cut off at the right edge at 360 (the 4th chip is hidden) with no fade or scroll hint. In ru at 1024 the "Начать проект" button sits alone on a row under the filter, which looks orphaned | 360, 1024 / dark / uz, ru | portfolio | `final-visual/360-dark-uz-portfolio.png`, `final-visual/1024-dark-ru-portfolio.png` | `src/components/PortfolioSection.tsx` | Add an edge-fade mask on the scroller. Put the CTA inline with the filter or in the heading column | Low |
| N5 | The hero leaves a large empty strip below the CTAs before the services heading. Short last words ("ishlab chiqamiz.") remain in the hero paragraph | 1440, 1024 / all | home | `final-visual/season-winter-1440-header.png`, `final-visual/1024-dark-ru-home.png` | `src/App.tsx` (#home padding) | Reduce hero `pb`, add `text-balance` to paragraphs | Low |
| N6 | The 360 footer card has a huge empty area right of the links, and the tagline wraps into 2 lines next to the arrow button. The lang/theme/Telegram controls wrap to 2 rows | 360 / dark / uz / all seasons | footer | `final-visual/m360.png` (montage) | `src/components/CtaAndFooter.tsx` | Make the control row `flex-wrap` with consistent gaps or put Telegram on the same row | Low |

Contrast: the dark and light screenshots viewed were fine (the muted grey body text on black is readable; the light theme headings and green accent are readable). No squeezed or clipped buttons seen at 360 or 1024 ru.

Counts: High 0, Medium 1, Low 5 (new) plus 3 old items still open (Low).
