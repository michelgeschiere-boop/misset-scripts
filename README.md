# misset-scripts

Scripts voor de Webflow-site van **Misset** (misset.com), gebouwd door Michel Geschiere in opdracht van Jaaf.

## Laden

In Webflow → Site settings → Custom code → **Footer code** (altijd `defer`, in deze volgorde):

```html
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/gh/michelgeschiere-boop/misset-scripts@<commit>/misset-v1.min.js"></script>
```

- `misset-v1.js` is de bron; jsDelivr levert automatisch een geminificeerde versie via `misset-v1.min.js`.
- Gebruik altijd een **korte commit-hash** in de URL, nooit `@main` (jsDelivr cachet `@main` tot 12 uur). Na een wijziging: commit, nieuwe hash in de footer zetten, site publiceren.
- Swiper (11.2.6) laadt het script zelf pas als er een slider in beeld komt.
- Bij `prefers-reduced-motion` staan alle animaties uit; content blijft zichtbaar.

## Data-attributen

| Attribuut | Waar | Wat |
|---|---|---|
| `data-hero` | hero-secties | Parallax op de herofoto (7,5% desktop, 5% mobiel). Home: boer (`.home-hero_image.is-front`) beweegt minimaal trager dan de achtergrond. |
| `data-parallax` | sectie met foto | Zelfde parallax buiten een hero. |
| `data-focus-mobile` | Page Hero | Horizontale focus van de herofoto op mobiel (%). |
| `data-load` | elementen in de eerste sectie | Doen mee in de laadanimatie. |
| `data-reveal-group` (+ `data-reveal-group-nested`, `data-stagger`, `data-distance`, `data-start`, `data-ignore`) | sectie-wrappers | Elementen faden gestaffeld in bij scrollen. |
| `data-count` | getallen (stats) | Telt op tot het getal zodra het in beeld komt. |
| `data-navbar`, `data-nav-dropdown`, `data-nav-trigger`, `data-nav-panel` | navbar | Dropdowns en mobiel menu (`data-state="open"`). |
| `data-lang="nl|en"` | taalkeuze navbar | Roept `Localize.setLanguage()` aan zodra Localize op de site staat. |
| `data-popup="naam"`, `data-popup-panel`, `data-popup-close`, `data-popup-subject` | formulier-popups (footer) | Openen via een link `#naam` of `#naam:voorinstelling` (bericht, offerte, sollicitatie). |
| `data-multiselect` (+ `-toggle`, `-list`, `-text`) | offerte-popup | Meerkeuze titels. |
| `data-accordion`, `data-accordion-item`, `data-accordion-toggle` | accordeons | Eén tegelijk open. |
| `data-usp` | USP-tegels | Uitklappen. |
| `data-filter`, `data-filter-chip`, `data-filter-item`, `data-filter-list` | merkenoverzicht | Filter op doelgroep. |
| `data-sales-carousel`, `data-sales-slide`, `data-sales-prev`, `data-sales-next` | adviseurstegel (Direct Contact) | Carrousel, willekeurige start. Knop: afspraaklink → anders mailto (`data-mail`) → anders naar het formulier. |
| `data-advisor-filter`, `data-advisor-name` | Merken-template (verborgen lijst) | Toont in de adviseurstegel alleen de adviseurs uit het CMS-veld *Adviseurs* van dat merk. |
| `data-slider`, `data-slider-prev`, `data-slider-next` | sliders | Swiper met pijlen (grijs aan begin/eind). |
| `data-slider="marquee"` / `data-marquee` | logo-rijen | Doorlopende band, pauzeert bij hover (alleen muis). |
| `data-split-tags`, `data-layout-option`, `data-placeholder` | diverse | Hulpfuncties (tags splitsen, ongebruikte layout verwijderen, placeholders). |

## Versies

De site gebruikte tot 14 dec 2026 losse bestanden in de Webflow-assets (`misset-v1-xx.min.js`). Sindsdien staat de code hier.

## Aanleverspecificaties (`specs-cards`)
Rich text in `.specs_rich-text` wordt omgezet naar kaarten: `h3` gevolgd door `figure` (formaatafbeelding) en/of `p` die begint met `<em>label</em>` = één `.specs-card`; opeenvolgende kaarten komen in `.specs-cards[data-count]`, opeenvolgende `blockquote`s in `.specs-infos`. Daarna krijgt de rich text `is-cards-ready`.

## Merktegels (`brand-links`)
Brands Grid-prop *Kaarten linken naar* zet `data-brand-links` op de sectie. Bij `website` krijgen de tegels de externe URL van het merk uit het Abonneren-menu (navbar-links met `target="_blank"`, gekoppeld op merknaam) en openen ze in een nieuw tabblad. Pijl → voor interne links, ↗ voor externe (Global CSS sectie J).
