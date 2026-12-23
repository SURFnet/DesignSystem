import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BgcRm-H4.js";import{bt as n}from"./esm-BfAp5B9s.js";import{n as r,t as i}from"./blocks-8AKE43sm.js";import{t as a}from"./mdx-react-shim-suUiADuL.js";function o(e){let t={a:`a`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Curve/Voor designers`,name:`Validatie van formulieren`}),`
`,(0,c.jsx)(t.h1,{id:`fouten-toestaan`,children:`Fouten toestaan`}),`
`,(0,c.jsx)(t.p,{children:`Mensen maken typefouten, kiezen de verkeerde optie, of sturen een formulier te vroeg in. Een
toegankelijk product straft dat niet af. Daarom is het belangrijk om de gebruiker te helpen bij het invullen van formulieren:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Toon de eisen `,(0,c.jsx)(t.em,{children:`vóór`}),` het versturen: het datumformaat, de minimale lengte, wat niet verplicht is. Velden zijn standaard verplicht; markeer de uitzonderingen met "(optioneel)", zie `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--verplichte-en-optionele-velden`,children:`Verplichte en optionele velden`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Laat iemand een destructieve actie bevestigen ("Factuur 2026-104 verwijderen?"), en bied daarna een manier om terug te gaan als dat nog kan.`}),`
`,(0,c.jsx)(t.li,{children:`Bewaar wat er al is ingevuld als er iets misgaat. "Begin opnieuw" is geen herstel, het is straf.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`een-formulier-ontwerpen`,children:`Een formulier ontwerpen`}),`
`,(0,c.jsxs)(t.p,{children:[`Hieronder staat waar een toegankelijk formulier uit bestaat, en waarom. De technische uitwerking voor
developers staat bij
`,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers--formulieren-bouwen`,children:`Formulieren bouwen`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`een-titel`,children:`Een titel`}),`
`,(0,c.jsx)(t.p,{children:`Geef het formulier een kop die zegt waar het voor is: "Aanmelden voor de nieuwsbrief", niet
"Formulier". Blinde gebruikers navigeren via koppen, dus de titel is vaak het eerste wat ze van je
formulier horen.`}),`
`,(0,c.jsx)(t.h3,{id:`groepen-velden`,children:`Groepen velden`}),`
`,(0,c.jsx)(t.p,{children:`Zet velden die bij elkaar horen in een groep met een eigen titel: "Over jou", "Factuuradres",
"Verzendadres". Wat jij met witruimte en een lijntje groepeert, moet ook in de code een groep worden.
Teken het dus duidelijk als groep, met een titel, zodat een developer weet dat het er een is.`}),`
`,(0,c.jsx)(t.p,{children:`Een groep kan ook in- en uitklappen. Doe dat alleen als het formulier lang is, en zorg dat de titel
zegt wat erin zit.`}),`
`,(0,c.jsx)(t.h3,{id:`elk-veld-bestaat-uit-vier-delen`,children:`Elk veld bestaat uit vier delen`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Onderdeel`}),(0,c.jsx)(t.th,{children:`Wat het doet`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.strong,{children:`Label`})}),(0,c.jsx)(t.td,{children:`Zegt welke informatie gevraagd wordt. Altijd zichtbaar, boven of naast het veld. Elk veld heeft er een.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.strong,{children:`Uitleg`})}),(0,c.jsx)(t.td,{children:`Optioneel. Vertelt wat je verwacht, vóórdat iemand begint: "Vul je volledige naam in", "Minimaal 12 tekens", "DD-MM-JJJJ".`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.strong,{children:`Invoerveld`})}),(0,c.jsx)(t.td,{children:`Waar de gebruiker typt of kiest. De placeholder (de grijze tekst erin) mag een voorbeeld geven, maar is nooit de enige uitleg.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.strong,{children:`Foutmelding`})}),(0,c.jsx)(t.td,{children:`Verschijnt pas als er iets mis is, direct bij het veld. Zegt wat er fout ging én hoe het wél moet.`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Waarom de placeholder niet genoeg is: hij verdwijnt zodra iemand begint te typen, en dan is de uitleg
weg. Hij heeft vaak te weinig contrast om goed te lezen. En sommige screenreaders lezen hem niet voor.
Zet alles wat iemand nodig heeft in het label of de uitleg.`}),`
`,(0,c.jsx)(t.p,{children:`Ontwerp elk veld in al zijn states: leeg, ingevuld, met focus, uitgeschakeld en met foutmelding.`}),`
`,(0,c.jsx)(t.h3,{id:`als-er-iets-misgaat`,children:`Als er iets misgaat`}),`
`,(0,c.jsx)(t.p,{children:`Wanneer iemand op versturen drukt en er klopt iets niet, toon je de fouten op twee plekken:`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Een samenvatting bovenaan het formulier.`}),` "Er zijn fouten in het formulier", met een lijst van
wat er mis is. Elke fout is een link die direct naar het juiste veld springt. Zo hoeft iemand die
het toetsenbord of een screenreader gebruikt niet het hele formulier opnieuw door te lopen.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Een melding bij elk veld met een fout.`}),` Direct onder of bij het veld, zodat je ziet welk veld
het is.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Na het versturen springt de focus naar de samenvatting. Ook als de pagina opnieuw laadt met fouten,
begint de gebruiker daar. Zo hoort een screenreadergebruiker meteen dat er iets mis is, en ziet
iemand die het toetsenbord gebruikt waar het verder gaat. Teken daarom ook hoe de samenvatting eruitziet
mét focus: hij krijgt een zichtbare focusrand, net als een knop.`}),`
`,(0,c.jsx)(t.p,{children:`Staat de samenvatting buiten beeld, dan scrollt de pagina er vanzelf naartoe. Zet hem dus direct
boven het formulier, niet ergens anders op de pagina.`}),`
`,(0,c.jsx)(t.p,{children:`Laat een fout nooit alleen uit kleur bestaan. Een rode rand ziet niet iedereen. Combineer kleur altijd
met een icoon en een zin die uitlegt wat er moet gebeuren.`}),`
`,(0,c.jsx)(t.p,{children:`Houd de verzendknop altijd klikbaar. Een uitgeschakelde knop zonder uitleg is een doodlopende weg: je
kunt niet verder en je weet niet waarom. Laat iemand versturen, en toon dan wat er mis is.`}),`
`,(0,c.jsx)(t.h3,{id:`de-tekst-is-het-belangrijkste`,children:`De tekst is het belangrijkste`}),`
`,(0,c.jsx)(t.p,{children:`Maak zo duidelijk mogelijk wat er van de gebruiker verwacht wordt. Geef uitleg vóór het invullen, en
feedback als er iets fout gaat.`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`In plaats van`}),(0,c.jsx)(t.th,{children:`Schrijf`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Ongeldige invoer`}),(0,c.jsxs)(t.td,{children:[`Voer hier een geldig e-mailadres in, zoals `,(0,c.jsx)(t.a,{href:`mailto:jan.smit@example.com`,children:`jan.smit@example.com`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Verplicht veld`}),(0,c.jsx)(t.td,{children:`Voer hier je voor- en achternaam (of naam en familienaam) in`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Fout`}),(0,c.jsx)(t.td,{children:`Dit wachtwoord is te kort. Gebruik minimaal 12 tekens`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Meer voorbeelden staan bij `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-designers--microcopy`,children:`Microcopy`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`checklist-is-dit-formulier-klaar-voor-een-developer`,children:`Checklist: is dit formulier klaar voor een developer?`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Het formulier heeft een titel die zegt waar het voor is.`}),`
`,(0,c.jsx)(t.li,{children:`Velden die bij elkaar horen, zijn gegroepeerd en de groep heeft een titel.`}),`
`,(0,c.jsx)(t.li,{children:`Elk veld heeft een zichtbaar label.`}),`
`,(0,c.jsx)(t.li,{children:`Waar nodig staat er uitleg bij het veld, vóórdat iemand begint met invullen.`}),`
`,(0,c.jsx)(t.li,{children:`De placeholder bevat geen informatie die nergens anders staat.`}),`
`,(0,c.jsx)(t.li,{children:`Elk veld is getekend met een foutmelding, en de tekst van die foutmelding is uitgeschreven.`}),`
`,(0,c.jsx)(t.li,{children:`Er is een foutsamenvatting bovenaan het formulier ontworpen, ook in de state mét focus.`}),`
`,(0,c.jsx)(t.li,{children:`Fouten zijn te herkennen zonder kleur: met een icoon en tekst.`}),`
`,(0,c.jsx)(t.li,{children:`De verzendknop is altijd bruikbaar.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};