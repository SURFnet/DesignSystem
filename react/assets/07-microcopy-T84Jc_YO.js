import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-FrF1MlCK.js";import{bt as n}from"./esm-BqHhzPRq.js";import{n as r,t as i}from"./blocks-CHvWovrJ.js";import{t as a}from"./mdx-react-shim-D3xoYtV2.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Curve/Voor developers`,name:`Microcopy`}),`
`,(0,c.jsx)(t.h1,{id:`microcopy`,children:`Microcopy`}),`
`,(0,c.jsx)(t.p,{children:`Curve's componenten hebben soms kleine tekstsnippets ingebouwd: een knop "Previous", een sluitknop die "Close" voorleest, een foutmelding "This field is required." Elke tekst bestaat in het Engels (de standaard) en het Nederlands. Soms zijn deze teksten voor het blote oog onzichtbaar en ondersteunend voor screenreaders.`}),`
`,(0,c.jsxs)(t.p,{children:[`Om mogelijk te maken om componenten vertaalbaar te maken (Engels/Nederlands) en om de teksten te kunnen aanpassen, hebben we een microcopy-systeem gebouwd. Dat werkt in React en Angular, en is ook beschikbaar voor designers in Figma. In een apart pakket `,(0,c.jsx)(t.code,{children:`@surfnet/curve-microcopy`}),` staan de teksten in een centraal JSON-bestand, en de componenten lezen die teksten in. Je kunt ze vervangen met een prop (React) of input (Angular).`]}),`
`,(0,c.jsxs)(t.p,{children:[`In Storybook kun je ze vinden bij `,(0,c.jsx)(t.a,{href:`?path=/docs/foundations-microcopy--docs`,children:`Foundations › Microcopy`}),`. Daar staat per component de key, wanneer je de tekst ziet of hoort, Engels en Nederlands, en hoe je één tekst vervangt.`]}),`
`,(0,c.jsx)(t.p,{children:`Wil je een component in het Nederlands zien? Klik in de werkbalk boven elke story op 'English' om van taal te wisselen, naast de knop voor licht en donker.`}),`
`,(0,c.jsxs)(t.p,{children:[`Hoe je zelf goede microcopy schrijft, staat bij `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--microcopy`,children:`Microcopy voor designers`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`een-taal-kiezen`,children:`Een taal kiezen`}),`
`,(0,c.jsxs)(t.p,{children:[`Standaard zijn alle microcopy teksten in het Engels. Wil je dat voor je hele app anders, dan zet je de taal in de provider (React) of in de `,(0,c.jsx)(t.code,{children:`providers`}),` van je app-config (Angular). De taal is een `,(0,c.jsx)(t.em,{children:`locale`}),`, bijvoorbeeld `,(0,c.jsx)(t.code,{children:`"en"`}),` of `,(0,c.jsx)(t.code,{children:`"nl"`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`// React: om je app heen
import { CurveMicrocopyProvider } from '@surfnet/curve-react';

<CurveMicrocopyProvider locale="nl">
  <App />
</CurveMicrocopyProvider>;
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// Angular: app.config.ts
import { provideCurveMicrocopy } from '@surfnet/curve-angular';

export const appConfig = {
  providers: [provideCurveMicrocopy('nl')],
};
`})}),`
`,(0,c.jsx)(t.h2,{id:`teksten-aanpassen`,children:`Teksten aanpassen`}),`
`,(0,c.jsx)(t.p,{children:`Soms past een standaardtekst niet bij je app. Je kunt een tekst op drie manieren aanpassen. Hoe 'dichter' bij het component, hoe hoger de prioriteit (bijvoorbeeld handig als je een blok hebt dat Engelstalig moet zijn binnen een Nederlandse app of site).`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Wat`}),(0,c.jsx)(t.th,{children:`Waar`}),(0,c.jsx)(t.th,{children:`Voorbeeld`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Taal van de applicatie aanpassen`}),(0,c.jsxs)(t.td,{children:[`De taal (`,(0,c.jsx)(t.code,{children:`locale`}),`)`]}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`locale="nl"`}),` of `,(0,c.jsx)(t.code,{children:`provideCurveMicrocopy('nl')`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Terugkerende microcopy teksten aanpassen`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`messages`}),`, als object binnen de provider`]}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`messages={{ 'dialog.close': 'Venster sluiten' }}`})})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Een uitzondering op een specifiek component op een bepaalde plek`}),(0,c.jsx)(t.td,{children:`Een prop of input`}),(0,c.jsxs)(t.td,{children:[`Zie de tabel bij `,(0,c.jsx)(t.a,{href:`?path=/docs/foundations-microcopy--docs`,children:`Foundations › Microcopy`}),` bij "Waar pas je de tekst aan"`]})]})]})]}),`
`,(0,c.jsx)(t.h3,{id:`overschrijven-van-teksten-op-alle-plekken-binnen-de-applicatie`,children:`Overschrijven van teksten op alle plekken binnen de applicatie`}),`
`,(0,c.jsxs)(t.p,{children:[`Geef de teksten mee die je door de app heen anders wil, elk met zijn `,(0,c.jsx)(t.em,{children:`key`}),`. De key codes vind je bij `,(0,c.jsx)(t.a,{href:`?path=/docs/foundations-microcopy--docs`,children:`Foundations › Microcopy`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Stel dat je de tekst "(optioneel)" wil vervangen door "(niet verplicht)":`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`// React
<CurveMicrocopyProvider
  locale="nl"
  messages={{
    'field.label.optional': '(niet verplicht)',
  }}
>
  <App />
</CurveMicrocopyProvider>
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// Angular: app.config.ts
providers: [
  provideCurveMicrocopy('nl', {
    'field.label.optional': '(niet verplicht)',
  }),
];
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Laat je de taal weg (De `,(0,c.jsx)(t.code,{children:`<CurveMicrocopyProvider messages={…}>`}),` wrapper in React, of
`,(0,c.jsx)(t.code,{children:`provideCurveMicrocopy(undefined, { … })`}),` in Angular), dan blijft de taal overal Engels.`]}),`
`,(0,c.jsx)(t.p,{children:`Typ je een key verkeerd, dan geeft TypeScript een fout.`}),`
`,(0,c.jsx)(t.h3,{id:`aanpassen-van-een-tekst-op-een-specifieke-plek`,children:`Aanpassen van een tekst op een specifieke plek`}),`
`,(0,c.jsxs)(t.p,{children:[`Moet op alleen één plek een andere tekst komen, gebruik dan de prop (React) of input (Angular) van die component. Welke dat is, staat bij elke tekst in de kolom `,(0,c.jsx)(t.strong,{children:`Waar pas je de tekst aan`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`// React
<DialogContent closeLabel="Annuleren">…</DialogContent>
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!-- Angular -->
<hlm-dialog-content closeLabel="Annuleren">…</hlm-dialog-content>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Een prop of input gaat altijd voor, ook als je `,(0,c.jsx)(t.code,{children:`messages`}),` of een taal hebt ingesteld.`]}),`
`,(0,c.jsx)(t.h3,{id:`voor-een-deel-van-je-app`,children:`Voor een deel van je app`}),`
`,(0,c.jsxs)(t.p,{children:[`Je kunt de provider ook om een deel van je app zetten, bijvoorbeeld een Engelstalige pagina in een
Nederlandse app. Binnen dat deel gelden dan die taal en teksten. In React zet je een tweede
`,(0,c.jsx)(t.code,{children:`<CurveMicrocopyProvider>`}),` om dat deel. In Angular zet je `,(0,c.jsx)(t.code,{children:`provideCurveMicrocopy()`}),` in de `,(0,c.jsx)(t.code,{children:`providers`}),`
van die component.`]}),`
`,(0,c.jsx)(t.h2,{id:`react-en-client-components`,children:`React en client components`}),`
`,(0,c.jsxs)(t.p,{children:[`In React lezen de componenten de taal via React context. Ze zijn daarom client components
(`,(0,c.jsx)(t.code,{children:`'use client'`}),`); in een Next.js-app werkt dat gewoon, ook vanuit een server component.`]}),`
`,(0,c.jsx)(t.h2,{id:`foutmeldingen-aanpassen-angular`,children:`Foutmeldingen aanpassen (Angular)`}),`
`,(0,c.jsxs)(t.p,{children:[`Een lege `,(0,c.jsx)(t.code,{children:`<hlm-field-error />`}),` toont automatisch een melding bij de fout van het veld. De keys `,(0,c.jsx)(t.code,{children:`field.error.*`}),` hieronder horen bij de validators van Angular: `,(0,c.jsx)(t.code,{children:`field.error.minlength`}),` is de melding voor `,(0,c.jsx)(t.code,{children:`Validators.minLength`}),`. Vervang ze voor je hele app met `,(0,c.jsx)(t.code,{children:`provideHlmFieldErrorMessages`}),`, met hetzelfde laatste deel van de key:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// app.config.ts
import { provideHlmFieldErrorMessages } from '@surfnet/curve-angular';

export const appConfig = {
  providers: [
    provideHlmFieldErrorMessages({
      required: 'Vul dit veld in.', // field.error.required
      minlength: ({ requiredLength }) => \`Gebruik minimaal \${requiredLength} tekens.\`, // field.error.minlength
    }),
  ],
};
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Wat je niet noemt, houdt de tekst in de gekozen taal. Een `,(0,c.jsx)(t.code,{children:`{placeholder}`}),` in de tekst zoals `,(0,c.jsx)(t.code,{children:`{requiredLength}`}),` komt uit de fout van de validator; geef dan een functie in plaats van een tekst. Tekst die je zelf in `,(0,c.jsx)(t.code,{children:`<hlm-field-error>`}),` zet, gaat altijd voor.`]}),`
`,(0,c.jsx)(t.h2,{id:`foutmeldingen-aanpassen-react`,children:`Foutmeldingen aanpassen (React)`}),`
`,(0,c.jsxs)(t.p,{children:[`React heeft geen standaard foutmeldingen: daar geef je de meldingen van je formulierbibliotheek mee aan `,(0,c.jsx)(t.code,{children:`<FieldError errors={…} />`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`een-tekst-toevoegen-of-wijzigen`,children:`Een tekst toevoegen of wijzigen`}),`
`,(0,c.jsxs)(t.p,{children:[`Alle teksten staan in `,(0,c.jsx)(t.code,{children:`packages/microcopy/src/microcopy.json`}),`, en de componenten halen hun
standaardteksten daar ook uit. Dat werkt net als de design tokens: de build van
`,(0,c.jsx)(t.code,{children:`@surfnet/curve-microcopy`}),` maakt van de JSON een bestand `,(0,c.jsx)(t.code,{children:`dist/index.ts`}),` met `,(0,c.jsx)(t.code,{children:`microcopy.en`}),` en
`,(0,c.jsx)(t.code,{children:`microcopy.nl`}),`. React en Angular kopiëren dat bestand naar `,(0,c.jsx)(t.code,{children:`src/lib/microcopy.generated.ts`}),` (met
`,(0,c.jsx)(t.code,{children:`scripts/copy-microcopy.ts`}),`) en bouwen de teksten zo mee in. Een tekst wijzigen doe je dus alleen in de
JSON.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Draait Storybook al terwijl je de JSON wijzigt? Start het dan opnieuw (`,(0,c.jsx)(t.code,{children:`pnpm storybook`}),`). Het kopiëren
gebeurt alleen bij het opstarten, dus tot die tijd tonen de componenten nog de oude tekst. De tabel bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/foundations-microcopy--docs`,children:`Foundations › Microcopy`}),` leest de JSON wél direct en kan de
nieuwe tekst dus al eerder tonen.`]}),`
`,(0,c.jsx)(t.p,{children:`Een nieuwe standaardtekst voeg je zo toe:`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Kies een key als `,(0,c.jsx)(t.code,{children:`<component>.<onderdeel>`}),`, bijvoorbeeld `,(0,c.jsx)(t.code,{children:`dialog.close`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Vul `,(0,c.jsx)(t.code,{children:`component`}),`, `,(0,c.jsx)(t.code,{children:`kind`}),` (`,(0,c.jsx)(t.code,{children:`zichtbaar`}),`, `,(0,c.jsx)(t.code,{children:`screenreader`}),` of `,(0,c.jsx)(t.code,{children:`foutmelding`}),`), een korte `,(0,c.jsx)(t.code,{children:`description`}),`
(wanneer ziet of hoort iemand deze tekst?) en `,(0,c.jsx)(t.code,{children:`text`}),` met `,(0,c.jsx)(t.code,{children:`en`}),` én `,(0,c.jsx)(t.code,{children:`nl`}),`. Zonder een van beide faalt
de build.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Geef per framework `,(0,c.jsx)(t.code,{children:`where`}),` (de selector of componentnaam) en `,(0,c.jsx)(t.code,{children:`change`}),` (de input of prop, of
`,(0,c.jsx)(t.code,{children:`null`}),` als hij alleen via de taal verandert). Heeft een framework de tekst niet, zet het framework
dan op `,(0,c.jsx)(t.code,{children:`null`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Gebruik hem in de component als standaardwaarde. React: `,(0,c.jsx)(t.code,{children:`const texts = useMicrocopy()`}),` en dan
`,(0,c.jsx)(t.code,{children:`closeLabel ?? texts['dialog.close']`}),`. Angular: `,(0,c.jsx)(t.code,{children:`input<string>(injectMicrocopy()['dialog.close'])`}),`.
Een key die niet bestaat, laat `,(0,c.jsx)(t.code,{children:`pnpm lint`}),` falen.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Later halen we deze teksten ook uit Figma, net als de design tokens.`})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};