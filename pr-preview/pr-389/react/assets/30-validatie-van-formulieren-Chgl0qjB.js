import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{bt as n}from"./esm-DAk_KMoz.js";import{n as r,t as i}from"./blocks-Ez2b4Ao9.js";import{t as a}from"./mdx-react-shim-CBF1FGuE.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Curve/Voor developers/Wat vaak mis gaat`,name:`Onduidelijke validatie`}),`
`,(0,c.jsx)(t.h1,{id:`onduidelijke-validatie`,children:`Onduidelijke validatie`}),`
`,(0,c.jsxs)(t.p,{children:[`"Ongeldige invoer" zegt dat er iets mis is, niet wát, en niet hoe het wél moet. Wie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers--toegankelijk-bouwen`,children:`onder druk staat of de vorige stap is vergeten`}),`
heeft beide nodig, bij het veld waar het misging, in een vorm die ook voorgelezen wordt.`]}),`
`,(0,c.jsx)(t.h2,{id:`het-probleem`,children:`Het probleem`}),`
`,(0,c.jsxs)(t.p,{children:[`Een rood veld zonder zin, een `,(0,c.jsx)(t.code,{children:`disabled`}),` verzendknop zonder uitleg, of een melding bovenin de
pagina terwijl de fout onderin zit: de gebruiker moet gokken. Verwijzen naar "het rode veld" of
"hierboven" valt weg voor wie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--status-alleen-in-kleur`,children:`geen kleur ziet`}),`
of de pagina beluistert.`]}),`
`,(0,c.jsx)(t.p,{children:`Technisch gaat het nóg vaker mis. De melding staat ernaast maar is niet gekoppeld, dus een
screenreader leest het veld voor als geldig. Na een mislukte verzending blijft de focus op de
knop. Wat al was ingevuld, is weg. WCAG 3.3.1 en 3.3.3 vragen dat fouten geïdentificeerd worden
én dat je een suggestie krijgt.`}),`
`,(0,c.jsx)(t.h2,{id:`de-oplossing`,children:`De oplossing`}),`
`,(0,c.jsx)(t.p,{children:`Noem het probleem én de oplossing, in gewone taal, bij het veld. Koppel de melding, markeer het
veld, en verplaats de focus.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!-- Niet doen: alleen een rode rand, knop uitgeschakeld, niks gekoppeld -->
<input type="email" class="border-red-600" />
<button type="submit" disabled>Versturen</button>

<!-- Wel doen: label, melding, invalid, beschrijving -->
<label for="email">E-mailadres</label>
<input id="email" type="email" aria-invalid="true" aria-describedby="email-fout" />
<p id="email-fout">Vul een geldig e-mailadres in, bijvoorbeeld naam@instelling.nl</p>
<button type="submit">Versturen</button>
`})}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`In plaats van`}),(0,c.jsx)(t.th,{children:`Schrijf`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Ongeldige invoer`}),(0,c.jsx)(t.td,{children:`Vul een datum in als DD-MM-JJJJ, bijvoorbeeld 04-09-2026`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Verplicht veld`}),(0,c.jsx)(t.td,{children:`Vul een e-mailadres in`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Fout`}),(0,c.jsx)(t.td,{children:`Dit wachtwoord is te kort. Gebruik minimaal 12 tekens`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Probeer het opnieuw`}),(0,c.jsx)(t.td,{children:`We konden niet opslaan. Controleer je verbinding en probeer het nog eens`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Zeg wat er wél mag, niet alleen wat er fout is. Kleur mag, nooit alleen. De zinnen zelf zijn
copywerk: zie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--vage-foutmeldingen`,children:`Vage foutmeldingen`}),`
en, voor wie de teksten schrijft,
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--validatie-van-formulieren`,children:`Validatie van formulieren`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Technisch, allemaal nodig:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Een `,(0,c.jsx)(t.code,{children:`<label>`}),` dat aan het veld gekoppeld is.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-invalid="true"`}),` op het afgekeurde veld.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-describedby`}),` naar de zichtbare melding (en eventueel naar de hulptekst).`]}),`
`,(0,c.jsx)(t.li,{children:`Een foutsamenvatting boven het formulier, met links naar de velden. Na een mislukte verzending,
en bij het laden van een pagina met fouten, gaat de focus naar die samenvatting.`}),`
`,(0,c.jsxs)(t.li,{children:[`Geen `,(0,c.jsx)(t.code,{children:`role="alert"`}),` op de meldingen bij de velden: bij meerdere fouten onderbreekt de
screenreader zichzelf steeds opnieuw.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Hoe je dat allemaal bouwt, ook met Curve-componenten, staat bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers--formulieren-bouwen`,children:`Formulieren bouwen`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Mensen maken typefouten, kiezen de verkeerde optie, of sturen een formulier te vroeg in. Een
toegankelijk product straft dat niet af.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Toon de eisen `,(0,c.jsx)(t.em,{children:`vóór`}),` het versturen: het datumformaat, de minimale lengte, wat optioneel is.
Curve-velden zijn standaard verplicht en krijgen `,(0,c.jsx)(t.code,{children:`aria-required`}),`; dat wordt voorgelezen maar
valideert niets. Je hebt nog steeds `,(0,c.jsx)(t.code,{children:`Validators.required`}),` of je schema nodig. Zie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--verplichte-en-optionele-velden`,children:`Verplichte en optionele velden`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Houd de verzendknop bruikbaar. Een `,(0,c.jsx)(t.code,{children:`disabled`}),` knop zonder uitleg is een doodlopende weg.`]}),`
`,(0,c.jsx)(t.li,{children:`Laat iemand een destructieve actie bevestigen ("Factuur 2026-104 verwijderen?"), en bied
daarna een manier om terug te gaan als dat nog kan.`}),`
`,(0,c.jsx)(t.li,{children:`Bewaar wat al is ingevuld als er iets misgaat. "Begin opnieuw" is geen herstel, het is straf.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};