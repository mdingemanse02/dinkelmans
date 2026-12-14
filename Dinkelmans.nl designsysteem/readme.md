# Dinkelmans design system

Merk en interface voor **dinkelmans.nl**, een persoonlijk portal: één startpagina voor mail, agenda, geldzaken, notities en vaak gebruikte links. Gebruikers: de familie Dinkelmans zelf.

Bronnen: geen. Het merk is vanaf nul bedacht op basis van de brief: "ik houd van oranje, een beetje Cloudflare-achtig, fris, duidelijk, vlot en modern maar niet techie". Er was geen bestaand logo; het woordmerk is puur typografisch (zie Brand).

## Index
- `styles.css` — enige ingang; alleen @imports
- `tokens/` — colors, typography, spacing, effects, fonts, base
- `components/components.css` — alle `dk-*` klassen (hover/press/focus)
- `components/core` Button, IconButton, Badge, Tag
- `components/forms` Input, Select, Checkbox, Radio, Switch
- `components/layout` Card, Tabs, NavItem
- `components/overlay` Dialog, Toast, Tooltip
- `components/brand` Wordmark, AppTile, Avatar
- `guidelines/` — specimen-kaarten (kleur, type, ruimte, merk)
- `ui_kits/portal/` — klikbaar portal (inloggen, overzicht, links, notities, instellingen)
- `SKILL.md`

Intentionele toevoegingen bovenop de standaardset: **AppTile** (de kern van een portal), **NavItem** (zijbalk), **Wordmark** en **Avatar** (merk/identiteit).

## CONTENT FUNDAMENTALS
- Nederlands, informeel: **je/jij**, nooit u. Het portal praat als een behulpzame huisgenoot.
- Kort en concreet. "Link opgeslagen." in plaats van "Je link is succesvol toegevoegd aan je verzameling!".
- Zinnen eindigen graag op een punt, ook groeten: "Goedemorgen." De punt is oranje in koppen; dat is de merksignatuur.
- Sentence case overal (knoppen, koppen, menu's). Geen hoofdletters-voor-elk-woord.
- Eyebrows (kleine kapitalen-labels) alleen voor datum/context: "MAANDAG 14 DECEMBER".
- Geen emoji, geen uitroeptekens, geen jargon (geen "dashboard", "resource", "request"). Foutmeldingen zeggen wat er gebeurde en wat je kunt doen: "Niet gelukt. Probeer het zo nog eens."
- Knoppen zijn werkwoorden: Opslaan, Link toevoegen, Inloggen, Annuleer.

## VISUAL FOUNDATIONS
- **Kleur.** Dinkel-oranje (`--orange-500` #F7700F) is het merk; knoppen gebruiken `--brand` (= orange-600) zodat witte tekst leesbaar blijft. Neutrals zijn *warme inkt* (bruinig grijs), nooit koud blauwgrijs. Ondersteunend: zon, lucht, munt, rood — alleen voor icoontegels en status, altijd in de 100-tint met 700-tekst. Oranje blijft dominant.
- **Type.** Bricolage Grotesque voor display/koppen (700–800, strak gespatieerd, -0.035em) — eigenzinnig en warm, niet technisch. Figtree voor alle tekst en UI (400/600). Geen monospace: het portal is niet techie.
- **Achtergrond.** Warm gebroken wit (`--bg-page`), witte oppervlakken. Geen foto's als vlak, geen texturen, geen gradients. Het enige decoratieve motief is **de zon**: drie concentrische, deels afgesneden cirkels (orange-100 / 300 / 500) die rechtsonder of onderaan "opkomen" achter een kop. Max één zon per scherm.
- **Afronding.** Royaal: inputs 14px, kaarten/tegels 20px, dialogen en hero 28px, knoppen en tabs volledig pil. Beeldmerk 30%.
- **Kaarten.** Wit, 1px rand `--border-1`, `--shadow-sm`, 24px padding. Varianten: soft (oranje-50, geen rand), sunken (ink-100), brand (vol oranje, één keer per scherm). Geen gekleurde linkerranden.
- **Schaduw.** Warm getint (bruin, niet zwart). sm voor rust, md bij hover, lg voor dialogen/toasts, `--shadow-brand` (oranje gloed) alleen onder primaire knop bij hover.
- **Ruimte.** 4px-basis; lucht is ruim: secties 40px uit elkaar, pagina-padding 40px, zijbalk 248px.
- **Hover.** Tegels/kaarten tillen 2px op + shadow-md + oranje-200 rand; ghost-elementen krijgen een oranje-50 vlak; primaire knop wordt een stap donkerder.
- **Press.** 1px omlaag en schaal 0.98 (knoppen) / 0.94 (icoonknoppen).
- **Focus.** 2px oranje outline met 2px offset; inputs krijgen oranje rand + 4px oranje-100 ring.
- **Beweging.** Snel en vriendelijk: 120ms voor kleur, 200ms voor lift, 360ms spring (`--ease-spring`) voor dialoog en toast. Switch-knop veert. Geen lange of decoratieve animaties.
- **Transparantie/blur.** Alleen de dialoog-backdrop (inkt 42% + 4px blur).
- **Beeld.** Geen eigen fotografie aangeleverd. Als er foto's komen: warm, daglicht, huiselijk; liever ronde hoeken (20px) dan full-bleed.
- **Layout.** Vaste zijbalk links, topbalk met zoeken, inhoud max ~1120px, links uitgelijnd. Tegels in een auto-fill grid.

## ICONOGRAPHY
- **Phosphor Icons** via CDN (unpkg, @phosphor-icons/web 2.1.1, gekoppeld in styles.css).
- **Duotone** voor tegels, navigatie en toasts (de tweede laag pakt vanzelf een lichtere tint van de kleur). **Bold** in knoppen, icoonknoppen en kleine UI.
- Gebruik: `<i class="ph-duotone ph-house"></i>` / `<i class="ph-bold ph-plus"></i>`. Componenten nemen alleen de naam (`icon="house"`).
- In tegels staat het icoon in een 44px blok met 14px radius in een `dk-tone--*` tint.
- Geen emoji, geen unicode-symbolen als icoon.

## Brand
- **Woordmerk:** "dinkelmans" in kleine letters, Bricolage Grotesque 800, -0.045em, met ".nl" in oranje. Op donker: wit + oranje.
- **Beeldmerk:** oranje blok, witte "d", inktzwarte punt ("d."). Voor favicon, app-icoon.
- Dit is een typografisch merk, er is (nog) geen getekend logo.
