import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BgcRm-H4.js";import{bt as n}from"./esm-BfAp5B9s.js";import{n as r,t as i}from"./blocks-8AKE43sm.js";import{t as a}from"./mdx-react-shim-suUiADuL.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Curve/Voor developers/Wat vaak mis gaat`,name:`Naamloze knoppen`}),`
`,(0,c.jsx)(t.h1,{id:`naamloze-knoppen`,children:`Naamloze knoppen`}),`
`,(0,c.jsxs)(t.p,{children:[`Een `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers--toegankelijk-bouwen`,children:`screenreadergebruiker`}),`
navigeert onder meer via een lijst met knoppen. Zonder toegankelijke naam blijft daar alleen de rol
over: "knop".`]}),`
`,(0,c.jsx)(t.h2,{id:`het-probleem`,children:`Het probleem`}),`
`,(0,c.jsx)(t.p,{children:`Een icoonknop is visueel volstrekt duidelijk: een prullenbak, een kruis, een potlood. Voor wie de
pagina beluistert, is er geen prullenbak. Er is een bedienbaar element zonder naam.`}),`
`,(0,c.jsxs)(t.p,{children:[`Hetzelfde gebeurt bij een invoerveld zonder `,(0,c.jsx)(t.code,{children:`<label>`}),`, een link die alleen een icoon is, of een knop
waarvan de tekst in een `,(0,c.jsx)(t.code,{children:`svg`}),` of achtergrondafbeelding zit. De toegankelijke naam is leeg, en de
gebruiker moet gokken.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Een `,(0,c.jsx)(t.code,{children:`div`}),` met een klikafhandelaar is nóg erger: hij staat niet eens in die knoppenlijst. Dat staat
bij `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--teveel-aria`,children:`Teveel ARIA`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`de-oplossing`,children:`De oplossing`}),`
`,(0,c.jsx)(t.p,{children:`Elk bedienbaar element heeft een naam nodig. De zichtbare tekst ís de beste naam. Alleen als die er
niet is, voeg je er een toe.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!-- Niet doen: voorgelezen als "knop" -->
<button>
  <svg><!-- prullenbak --></svg>
</button>

<!-- Wel doen: benoem de knop, verberg de decoratie -->
<button type="button" aria-label="Factuur verwijderen">
  <svg aria-hidden="true" focusable="false"><!-- prullenbak --></svg>
</button>
`})}),`
`,(0,c.jsx)(t.p,{children:`Voorkeursvolgorde:`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Zichtbare tekst in de knop of link.`}),`
`,(0,c.jsxs)(t.li,{children:[`Een `,(0,c.jsx)(t.code,{children:`<label>`}),` dat aan het veld gekoppeld is.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-labelledby`}),` naar tekst die al op het scherm staat.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-label`}),` alleen bij icoon-only bediening.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Controleer in DevTools → `,(0,c.jsx)(t.strong,{children:`Elements`}),` → `,(0,c.jsx)(t.strong,{children:`Accessibility`}),` → `,(0,c.jsx)(t.strong,{children:`Name`}),`. Is Name leeg, dan is het
element naamloos. Hoe je die teksten schrijft, staat bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--microcopy`,children:`Microcopy`}),`.
Meer over benoemen bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--verkeerde-aria`,children:`Verkeerde ARIA`}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};