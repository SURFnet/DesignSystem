import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{bt as n}from"./esm-DAk_KMoz.js";import{n as r,t as i}from"./blocks-Ez2b4Ao9.js";import{t as a}from"./mdx-react-shim-CBF1FGuE.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Curve/Voor designers`,name:`Verplichte en optionele velden`}),`
`,(0,c.jsx)(t.h1,{id:`verplichte-en-optionele-velden`,children:`Verplichte en optionele velden`}),`
`,(0,c.jsxs)(t.p,{children:[`In Curve is elk formulierveld `,(0,c.jsx)(t.strong,{children:`standaard verplicht`}),`. Alleen de uitzondering krijg je te zien:
een optioneel veld heeft "(optioneel)" achter het label. Zo hoeft niemand een legenda met sterretjes
te ontcijferen, en blijft het formulier rustig.`]}),`
`,(0,c.jsx)(t.h2,{id:`vraag-alleen-wat-je-nodig-hebt`,children:`Vraag alleen wat je nodig hebt`}),`
`,(0,c.jsx)(t.p,{children:`Elk veld kost tijd en aandacht, en voor iemand met een motorische beperking of een screenreader
nog meer. Twijfel je of een veld optioneel moet zijn? Kijk dan eerst of het weg kan.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Heb je het antwoord nodig om de taak af te ronden? Dan is het veld verplicht.`}),`
`,(0,c.jsx)(t.li,{children:`Is het handig maar niet nodig? Overweeg het te schrappen, of vraag het later.`}),`
`,(0,c.jsx)(t.li,{children:`Blijft het toch staan? Markeer het als optioneel en leg in een beschrijving uit waarvoor je het
gebruikt ("Alleen als we je niet per e-mail kunnen bereiken").`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`markeer-de-uitzondering-in-tekst`,children:`Markeer de uitzondering, in tekst`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Zet "(optioneel)" direct achter het label. In Curve is dat `,(0,c.jsx)(t.code,{children:`text-sm`}),`, `,(0,c.jsx)(t.code,{children:`leading-none`}),`, in
`,(0,c.jsx)(t.code,{children:`fg-subtle`}),`, met 4px afstand tot het label.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Gebruik geen sterretje (`,(0,c.jsx)(t.code,{children:`*`}),`) voor verplichte velden. Een sterretje moet uitgelegd worden, wordt
door screenreaders wisselend voorgelezen, en is voor veel mensen te klein.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Gebruik geen kleur alleen. Zie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--status-alleen-in-kleur`,children:`Status alleen in kleur`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Is `,(0,c.jsx)(t.em,{children:`elk`}),` veld in een formulier optioneel? Zeg dat dan één keer bovenaan, in plaats van achter elk
label.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`keuzevelden`,children:`Keuzevelden`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Een losse checkbox om akkoord te gaan ("Ik ga akkoord met de gebruiksvoorwaarden") is verplicht:
zonder vinkje kun je niet verder.`}),`
`,(0,c.jsx)(t.li,{children:`Een checkbox voor iets extra's ("Stuur me de nieuwsbrief") is optioneel. Markeer hem ook zo.`}),`
`,(0,c.jsx)(t.li,{children:`Bij een groep keuzes (radio's) gaat de markering op de groep, niet op elke optie.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`voorbeelden`,children:`Voorbeelden`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/components-field--optional`,children:`Optioneel veld`}),`: één veld met "(optioneel)".`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/components-field--mixed-form`,children:`Gemengd formulier`}),`: verplichte en optionele velden
door elkaar, inclusief een akkoord- en een nieuwsbrief-checkbox.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`voor-developers`,children:`Voor developers`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`optional`}),` staat op de `,(0,c.jsx)(t.code,{children:`Field`}),`. Het label krijgt dan het achtervoegsel, en het besturingselement
verliest `,(0,c.jsx)(t.code,{children:`aria-required`}),`. Zonder `,(0,c.jsx)(t.code,{children:`optional`}),` (ook buiten een `,(0,c.jsx)(t.code,{children:`Field`}),`) krijgen Input, Textarea,
NativeSelect, Select, Checkbox, Switch, RadioGroup en InputOTP `,(0,c.jsx)(t.code,{children:`aria-required="true"`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`// React
<Field optional>
  <FieldLabel htmlFor="tel">Telefoonnummer</FieldLabel>
  <Input id="tel" type="tel" />
</Field>
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!-- Angular -->
<div hlmField optional>
  <label hlmFieldLabel for="tel">Telefoonnummer</label>
  <input hlmInput id="tel" type="tel" />
</div>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Engelstalig formulier? Geef `,(0,c.jsx)(t.code,{children:`optionalText="(optional)"`}),` mee aan het label.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Een expliciete `,(0,c.jsx)(t.code,{children:`aria-required`}),` op het besturingselement gaat altijd voor. Gebruik
`,(0,c.jsx)(t.code,{children:`aria-required="false"`}),` alleen voor een los veld zonder `,(0,c.jsx)(t.code,{children:`Field`}),`; in een `,(0,c.jsx)(t.code,{children:`Field`}),` is
`,(0,c.jsx)(t.code,{children:`optional`}),` de enige juiste manier, want alleen dan krijgt het label "(optioneel)".`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-required`}),` vertelt alleen dat een veld verplicht is; het valideert niets. Controleer zelf,
met `,(0,c.jsx)(t.code,{children:`Validators.required`}),` of je schema, en geef een duidelijke foutmelding. Zie
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--onduidelijke-validatie`,children:`Onduidelijke validatie`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`De DatePicker opent met een knop, en een knop kan volgens ARIA niet verplicht zijn. Noem in de
beschrijving of foutmelding dat er een datum gekozen moet worden.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};