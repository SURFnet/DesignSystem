import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-FrF1MlCK.js";import{bt as n}from"./esm-BqHhzPRq.js";import{n as r,t as i}from"./blocks-CHvWovrJ.js";import{t as a}from"./mdx-react-shim-D3xoYtV2.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Curve/Voor developers`,name:`Formulieren bouwen`}),`
`,(0,c.jsx)(t.h1,{id:`formulieren-bouwen`,children:`Formulieren bouwen`}),`
`,(0,c.jsxs)(t.p,{children:[`Hoe bouw je een formulier met toegankelijke foutmeldingen? Hieronder eerst het complete voorbeeld in
gewone HTML, daarna stap voor stap waarom elk onderdeel er staat. Het voorbeeld laat het formulier
zien `,(0,c.jsx)(t.em,{children:`nadat`}),` iemand op versturen heeft gedrukt en twee velden niet goed waren ingevuld.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Voor de teksten zelf (wat schrijf je in een label, een uitleg of een foutmelding), zie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--validatie-van-formulieren`,children:`Validatie van formulieren`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`het-complete-voorbeeld`,children:`Het complete voorbeeld`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<form novalidate>
  <h2>Formulier titel</h2>

  <div id="foutoverzicht" role="alert" tabindex="-1">
    <p>Er zijn fouten in het formulier.</p>
    <ul>
      <li><a href="#naam">Naam is verplicht.</a></li>
      <li><a href="#email">Een e-mailadres is verplicht.</a></li>
    </ul>
  </div>

  <fieldset>
    <legend><h3>Over jou</h3></legend>

    <div class="field-group">
      <label for="naam">Naam</label>
      <p id="naamHelp">Vul hier je volledige naam in.</p>
      <input
        id="naam"
        type="text"
        placeholder="Jan Smit"
        required
        spellcheck="false"
        autocomplete="name"
        aria-describedby="naamHelp naamError"
        aria-invalid="true"
        aria-errormessage="naamError"
      />
      <p id="naamError">Voer hier je voor- en achternaam (of naam en familienaam) in.</p>
    </div>

    <div class="field-group">
      <label for="email">E-mailadres</label>
      <p id="emailHelp">Vul hier je e-mailadres in.</p>
      <input
        id="email"
        type="email"
        placeholder="jan.smit@example.com"
        required
        spellcheck="false"
        autocomplete="email"
        aria-describedby="emailHelp emailError"
        aria-invalid="true"
        aria-errormessage="emailError"
      />
      <p id="emailError">
        Voer hier een geldig e-mailadres in. We verwachten hier een e-mailadres zoals bijvoorbeeld
        jan.smit@example.com.
      </p>
    </div>
  </fieldset>

  <button type="submit">Versturen</button>
</form>

<script>
  // Pagina geladen met fouten: zet de focus op de foutsamenvatting
  document.getElementById('foutoverzicht')?.focus();
<\/script>
`})}),`
`,(0,c.jsx)(t.h2,{id:`stap-voor-stap`,children:`Stap voor stap`}),`
`,(0,c.jsxs)(t.h3,{id:`het-formulier-novalidate`,children:[`Het formulier: `,(0,c.jsx)(t.code,{children:`novalidate`})]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<form novalidate>
  <h2>Formulier titel</h2>
</form>
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`novalidate`}),` zorgt ervoor dat de browser geen eigen validatie uitvoert. De ingebouwde
browsermeldingen verschillen per browser, verdwijnen na een paar seconden en zijn niet op te maken.
Zo regel je de validatie zelf, bijvoorbeeld met je framework. De attributen `,(0,c.jsx)(t.code,{children:`required`}),` en
`,(0,c.jsx)(t.code,{children:`type="email"`}),` op de velden blijven wel staan: die vertellen een screenreader dat een veld verplicht
is en wat voor invoer er verwacht wordt.`]}),`
`,(0,c.jsx)(t.p,{children:`Geef het formulier een kop die zegt waar het voor is.`}),`
`,(0,c.jsx)(t.h3,{id:`de-foutsamenvatting`,children:`De foutsamenvatting`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<div id="foutoverzicht" role="alert" tabindex="-1">
  <p>Er zijn fouten in het formulier.</p>
  <ul>
    <li><a href="#naam">Naam is verplicht.</a></li>
    <li><a href="#email">Een e-mailadres is verplicht.</a></li>
  </ul>
</div>
`})}),`
`,(0,c.jsx)(t.p,{children:`Gebruik altijd een foutsamenvatting boven het formulier. Toon hem alleen als er fouten zijn. Elke
fout is een link naar het veld waar het misging. Zo kan iemand met het toetsenbord in één keer naar
het juiste veld springen, in plaats van het hele formulier opnieuw door te lopen. Een klik op de link
zet de focus in het veld.`}),`
`,(0,c.jsx)(t.h4,{id:`de-focus-naar-de-samenvatting`,children:`De focus naar de samenvatting`}),`
`,(0,c.jsxs)(t.p,{children:[`Na een mislukte verzending `,(0,c.jsx)(t.strong,{children:`verplaats je de focus naar de samenvatting`}),`. Dat is de manier waarop een
screenreadergebruiker te horen krijgt dat er iets mis is. Zonder focus blijft iemand op de
verzendknop staan en gebeurt er, voor wie niet kijkt, niets.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`tabindex="-1"`}),` maakt de samenvatting focusbaar met een script, zonder dat hij in de tabvolgorde
terechtkomt.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`De pagina wordt (opnieuw) geladen met fouten`}),`, bijvoorbeeld omdat de server het formulier
valideert: zet de focus op de samenvatting zodra de pagina geladen is.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`document.getElementById('foutoverzicht')?.focus();
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Je valideert in de browser, zonder herladen:`}),` toon de samenvatting en zet er direct daarna de
focus op. In een framework doe je dat ná het renderen, anders bestaat het element nog niet.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Verstuurt iemand opnieuw en zijn er nog steeds fouten, zet de focus dan opnieuw op de samenvatting.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Verplaats de focus niet terwijl iemand typt. Valideer bij het versturen, niet bij elke toetsaanslag.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Zorg dat de focus zichtbaar is: de samenvatting krijgt een focusrand, net als een knop of veld.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Zet bij een herladen pagina ook "Fout: " voor de `,(0,c.jsx)(t.code,{children:`<title>`}),`, bijvoorbeeld "Fout: Aanmelden – SURF".
De paginatitel is het eerste dat een screenreader voorleest.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`De focus verplaatsen is de hoofdzaak. `,(0,c.jsx)(t.code,{children:`role="alert"`}),` is een vangnet: als de samenvatting verschijnt
zonder herladen, leest een screenreader hem ook voor als de focus om wat voor reden dan ook niet
verplaatst is. Bij het laden van een pagina doet `,(0,c.jsx)(t.code,{children:`role="alert"`}),` niets; daar zorgt alleen de focus
ervoor dat de fouten voorgelezen worden.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Geef de meldingen bij de velden zelf `,(0,c.jsx)(t.strong,{children:`geen`}),` `,(0,c.jsx)(t.code,{children:`role="alert"`}),`. Bij drie foutieve velden onderbreekt de
screenreader zichzelf dan drie keer achter elkaar, en blijft er niets van hangen. De samenvatting
vertelt wat er mis is; de melding bij het veld wordt voorgelezen als iemand in dat veld komt.`]}),`
`,(0,c.jsxs)(t.h3,{id:`velden-groeperen-fieldset-en-legend`,children:[`Velden groeperen: `,(0,c.jsx)(t.code,{children:`fieldset`}),` en `,(0,c.jsx)(t.code,{children:`legend`})]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<fieldset>
  <legend><h3>Over jou</h3></legend>
  ...
</fieldset>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Maak per groepje velden dat bij elkaar hoort een `,(0,c.jsx)(t.code,{children:`fieldset`}),`: adres, factuuradres, verzendadres. Zo
communiceer je wat bij elkaar hoort, ook aan wie de opmaak niet ziet. De `,(0,c.jsx)(t.code,{children:`legend`}),` is de titel van de
groep. Schrijf daar een titel die omschrijft waar dit groepje velden voor is.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Een kop in de `,(0,c.jsx)(t.code,{children:`legend`}),` mag, en zorgt ervoor dat de groep ook in de lijst met koppen staat. Kies het
niveau onder de titel van het formulier (hier `,(0,c.jsx)(t.code,{children:`h3`}),` onder `,(0,c.jsx)(t.code,{children:`h2`}),`).`]}),`
`,(0,c.jsxs)(t.p,{children:[`Alternatieven voor `,(0,c.jsx)(t.code,{children:`fieldset`}),`:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Een `,(0,c.jsx)(t.code,{children:`section`}),` met een `,(0,c.jsx)(t.code,{children:`h2`}),` of `,(0,c.jsx)(t.code,{children:`h3`}),` (een niveau onder de titel van het formulier).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Een `,(0,c.jsx)(t.code,{children:`details`}),`-element met de titel van de groep in een `,(0,c.jsx)(t.code,{children:`summary`}),`, als de groep in- en uitklapt.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`een-veld-label-beschrijving-invoer-foutmelding`,children:`Een veld: label, beschrijving, invoer, foutmelding`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<div class="field-group">
  <label for="naam">Naam</label>
  <p id="naamHelp">Vul hier je volledige naam in.</p>
  <input
    id="naam"
    type="text"
    placeholder="Jan Smit"
    required
    spellcheck="false"
    autocomplete="name"
    aria-describedby="naamHelp naamError"
    aria-invalid="true"
    aria-errormessage="naamError"
  />
  <p id="naamError">Voer hier je voor- en achternaam (of naam en familienaam) in.</p>
</div>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`De `,(0,c.jsx)(t.code,{children:`div`}),` om het veld heen houdt het label, de invoer en de meldingen bij elkaar. Handig voor de
opmaak en de positionering, maar niet nodig voor de toegankelijkheid.`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Onderdeel`}),(0,c.jsx)(t.th,{children:`Waarom`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`label for="naam"`})}),(0,c.jsxs)(t.td,{children:[`Elk veld heeft een label dat omschrijft welke informatie gevraagd wordt. `,(0,c.jsx)(t.code,{children:`for`}),` koppelt het aan de `,(0,c.jsx)(t.code,{children:`id`}),` van het veld. Een klik op het label zet de focus in het veld.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`p id="naamHelp"`})}),(0,c.jsxs)(t.td,{children:[`Een eventuele uitleg bij het veld. Wordt gekoppeld via `,(0,c.jsx)(t.code,{children:`aria-describedby`}),` op het veld, en dus voorgelezen als iemand in het veld komt.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`placeholder`})}),(0,c.jsx)(t.td,{children:`Geeft een voorbeeld, maar bevat geen cruciale informatie over hoe het veld in te vullen. Hij verdwijnt zodra je begint te typen, en het contrast is vaak laag. Het label en de uitleg doen het echte werk.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`required`})}),(0,c.jsx)(t.td,{children:`Maakt het veld verplicht, en vertelt dat aan een screenreader.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`autocomplete`})}),(0,c.jsxs)(t.td,{children:[`Laat de browser bekende gegevens invullen (`,(0,c.jsx)(t.code,{children:`name`}),`, `,(0,c.jsx)(t.code,{children:`email`}),`, `,(0,c.jsx)(t.code,{children:`street-address`}),`…). Scheelt typen voor iedereen, en veel moeite voor wie motorisch of cognitief beperkt is (WCAG 1.3.5).`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`spellcheck="false"`})}),(0,c.jsx)(t.td,{children:`Geen rode kronkels onder namen en e-mailadressen die geen woorden zijn.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`aria-invalid="true"`})}),(0,c.jsx)(t.td,{children:`Vertelt dat de waarde is afgekeurd. Zet dit pas op het veld als er een validatiefout is, niet bij het laden van de pagina.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`aria-errormessage`}),` + `,(0,c.jsx)(t.code,{children:`aria-describedby`})]}),(0,c.jsxs)(t.td,{children:[`Koppelen de foutmelding aan het veld. `,(0,c.jsx)(t.code,{children:`aria-errormessage`}),` is het attribuut dat hiervoor bedoeld is, maar wordt nog niet door elke screenreader ondersteund. Zet de `,(0,c.jsx)(t.code,{children:`id`}),` van de foutmelding daarom ook in `,(0,c.jsx)(t.code,{children:`aria-describedby`}),`.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`p id="naamError"`})}),(0,c.jsx)(t.td,{children:`De foutmelding zelf: zichtbaar, bij het veld. Toon hem alleen als er een fout is.`})]})]})]}),`
`,(0,c.jsx)(t.h3,{id:`de-verzendknop`,children:`De verzendknop`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<button type="submit">Versturen</button>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Houd de knop altijd bruikbaar. Een `,(0,c.jsx)(t.code,{children:`disabled`}),` knop zonder uitleg is een doodlopende weg: je kunt niet
versturen en je weet niet waarom. Laat iemand versturen, en toon dan wat er mis is.`]}),`
`,(0,c.jsx)(t.h2,{id:`samengevat`,children:`Samengevat`}),`
`,(0,c.jsx)(t.p,{children:`Een invoerveld heeft altijd een label, een beschrijving en een foutmelding. De tekst is belangrijk:
maak zo duidelijk mogelijk wat er van de gebruiker verwacht wordt. Geef uitleg vóór het invullen, en
geef feedback als er iets fout gaat.`}),`
`,(0,c.jsx)(t.p,{children:`Checklist:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`novalidate`}),` op het formulier, eigen validatie in je code.`]}),`
`,(0,c.jsx)(t.li,{children:`Een foutsamenvatting boven het formulier, met links naar de velden.`}),`
`,(0,c.jsx)(t.li,{children:`Na een mislukte verzending, en bij het laden van een pagina met fouten, staat de focus op die
samenvatting.`}),`
`,(0,c.jsxs)(t.li,{children:[`Velden die bij elkaar horen in een `,(0,c.jsx)(t.code,{children:`fieldset`}),` met een `,(0,c.jsx)(t.code,{children:`legend`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Elk veld een gekoppeld `,(0,c.jsx)(t.code,{children:`label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Uitleg en foutmelding gekoppeld via `,(0,c.jsx)(t.code,{children:`aria-describedby`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-invalid="true"`}),` alleen op velden met een fout.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Geen `,(0,c.jsx)(t.code,{children:`role="alert"`}),` op de meldingen bij de velden.`]}),`
`,(0,c.jsx)(t.li,{children:`Een verzendknop die altijd werkt.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Wat er daarnaast vaak misgaat, staat bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--onduidelijke-validatie`,children:`Onduidelijke validatie`}),`
en `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--vage-foutmeldingen`,children:`Vage foutmeldingen`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`hoe-maak-je-dat-met-curve`,children:`Hoe maak je dat met Curve?`}),`
`,(0,c.jsx)(t.p,{children:`Hetzelfde formulier, met Curve-componenten. Wat in HTML met de hand moest, doen de componenten deels
voor je:`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`HTML`}),(0,c.jsx)(t.th,{children:`Curve`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsxs)(t.td,{children:[`Foutsamenvatting (`,(0,c.jsx)(t.code,{children:`div role="alert"`}),`)`]}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`Alert`}),` met `,(0,c.jsx)(t.code,{children:`variant="danger"`}),` (heeft `,(0,c.jsx)(t.code,{children:`role="alert"`}),` al)`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`fieldset`}),` + `,(0,c.jsx)(t.code,{children:`legend`})]}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`FieldSet`}),` + `,(0,c.jsx)(t.code,{children:`FieldLegend`}),` / `,(0,c.jsx)(t.code,{children:`hlmFieldSet`}),` + `,(0,c.jsx)(t.code,{children:`hlmFieldLegend`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`div class="field-group"`})}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`Field`}),` / `,(0,c.jsx)(t.code,{children:`hlmField`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`label`})}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`FieldLabel`}),` / `,(0,c.jsx)(t.code,{children:`hlmFieldLabel`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Uitleg bij het veld`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`FieldDescription`}),` / `,(0,c.jsx)(t.code,{children:`hlmFieldDescription`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`input`})}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`Input`}),` / `,(0,c.jsx)(t.code,{children:`hlmInput`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Foutmelding bij het veld`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`FieldError`}),` / `,(0,c.jsx)(t.code,{children:`hlm-field-error`}),` (zonder `,(0,c.jsx)(t.code,{children:`role="alert"`}),`)`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`button type="submit"`})}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`Button`}),` / `,(0,c.jsx)(t.code,{children:`hlmBtn`})]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Het grootste verschil tussen de twee frameworks: in `,(0,c.jsx)(t.strong,{children:`Angular`}),` koppelt `,(0,c.jsx)(t.code,{children:`hlmField`}),` de uitleg en de
foutmelding zelf aan het veld (`,(0,c.jsx)(t.code,{children:`aria-describedby`}),`), en zet `,(0,c.jsx)(t.code,{children:`hlmInput`}),` zelf `,(0,c.jsx)(t.code,{children:`aria-invalid`}),` zodra het
veld is afgekeurd. In `,(0,c.jsx)(t.strong,{children:`React`}),` doe je dat met de hand, via `,(0,c.jsx)(t.code,{children:`id`}),`'s.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Het complete formulier, werkend en met de code voor jouw framework, staat bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/examples-forms--docs`,children:`Examples → Formulier met foutmeldingen`}),`.
Daar kun je het lege formulier versturen en zien waar de focus heen gaat.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};