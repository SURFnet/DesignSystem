import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BgcRm-H4.js";import{bt as n}from"./esm-BfAp5B9s.js";import{n as r,t as i}from"./blocks-8AKE43sm.js";import{t as a}from"./mdx-react-shim-suUiADuL.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Components/Link`}),`
`,(0,c.jsx)(`style`,{children:`
/* Example styles for this page only. Curve's base CSS resets <a> to plain text, so the
   examples carry their own rules; they match the CSS snippet at the end of the page. */
.curve-link-example {
  padding: 1rem 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-md, 0.5rem);
  background-color: var(--bg-panel);
  color: var(--fg);
  font-size: 1rem;
  line-height: 1.5rem;
}
.curve-link-example p { margin: 0; }
.curve-link-example p + p { margin-top: 0.75rem; }
.curve-link-example a {
  color: var(--theme-fg-primary);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
  border-radius: 2px;
}
.curve-link-example a:hover { text-decoration-thickness: 2px; }
.curve-link-example a:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
.curve-link-example a[data-state='hover'] { text-decoration-thickness: 2px; }
.curve-link-example a[data-state='focus'] {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
/* A copy of Button's link variant (size default), to show it inside running text.
   Keep in sync with packages/angular/src/lib/ui/button/src/lib/hlm-button.css. */
.curve-link-example a.curve-link-example-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.25rem;
  padding-inline: 0.625rem;
  border: 1px solid transparent;
  border-radius: var(--radius-md, 0.5rem);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
  white-space: nowrap;
  text-decoration: none;
  text-underline-offset: 4px;
}
.curve-link-example a.curve-link-example-button:hover { text-decoration: underline; }
.curve-link-example-label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--fg-danger, var(--fg));
}
.curve-link-example-narrow { max-width: 28rem; }
`}),`
`,(0,c.jsx)(t.h1,{id:`link`,children:`Link`}),`
`,(0,c.jsxs)(t.p,{children:[`A link takes the user somewhere: another page, a place on the same page, a file or another site. This page is about links inside running text: a sentence, a paragraph, a list, a description. For a link or action that stands on its own next to buttons, see `,(0,c.jsx)(t.a,{href:`#when-to-use-buttons-link-variant`,children:`when to use Button's link variant`}),`, further down this page.`]}),`
`,(0,c.jsx)(t.p,{children:`This is a link example:`}),`
`,(0,c.jsx)(`div`,{className:`curve-link-example`,children:(0,c.jsxs)(`p`,{children:[`Read how SURF handles your data in the `,(0,c.jsx)(`a`,{href:`#link`,children:`privacy statement`}),`, or`,` `,(0,c.jsx)(`a`,{href:`#link`,children:`contact the service desk`}),` if you have a question.`]})}),`
`,(0,c.jsx)(t.h2,{id:`what-a-link-looks-like`,children:`What a link looks like`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Color: `,(0,c.jsx)(t.code,{children:`--theme-fg-primary`}),`, the theme's primary text colour. It follows the theme, so a link is green in `,(0,c.jsx)(t.code,{children:`theme-surf-green`}),` and blue in the default theme.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Always underlined. Colour alone is not enough: people with colour blindness, low vision or a grey-scale screen cannot see that a word in another colour is a link (`,(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html`,rel:`nofollow`,children:`WCAG 1.4.1: Use of Color`}),`). The underline sits a little below the text (`,(0,c.jsx)(t.code,{children:`text-underline-offset: 0.2em`}),`) so it does not cut
through letters like g and p.`]}),`
`,(0,c.jsx)(t.li,{children:`Same font, size and weight as the text around it. A link is not bold.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`how-a-link-behaves`,children:`How a link behaves`}),`
`,(0,c.jsxs)(`div`,{className:`curve-link-example`,children:[(0,c.jsxs)(`p`,{children:[`Default: `,(0,c.jsx)(`a`,{href:`#link`,children:`privacy statement`})]}),(0,c.jsxs)(`p`,{children:[`Hover:`,` `,(0,c.jsx)(`a`,{href:`#link`,"data-state":`hover`,children:`privacy statement`})]}),(0,c.jsxs)(`p`,{children:[`Keyboard focus:`,` `,(0,c.jsx)(`a`,{href:`#link`,"data-state":`focus`,children:`privacy statement`})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Hover: the underline gets thicker. The colour stays the same, so the link stays readable.`}),`
`,(0,c.jsxs)(t.li,{children:[`Keyboard focus: a 2px `,(0,c.jsx)(t.code,{children:`--border-focus`}),` outline, 2px away from the text. Only on keyboard focus (`,(0,c.jsx)(t.code,{children:`:focus-visible`}),`), not on a mouse click.`]}),`
`,(0,c.jsx)(t.li,{children:`Visited links look the same as other links. In an application most links are visited over and over, so a different colour adds noise, not information.`}),`
`,(0,c.jsxs)(t.li,{children:[`Opens in the same tab. Only open a new tab when leaving the page would lose work, for example a help link inside a form. Then say so in the link text, "(opens in a new tab)", and add `,(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/noopener`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`rel="noopener"`})}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Links to a file say the type and size: "Annual report (PDF, 2 MB)". Add the attribute "download" if the link should immediately download the file instead of opening it in the browser.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`writing-link-text`,children:`Writing link text`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Say where the link goes. "Read the privacy statement", not "click here" or "read more". Screen
reader users often jump from link to link and hear only the link text.`}),`
`,(0,c.jsx)(t.li,{children:`Make the link the words that matter, not the whole sentence and not a single letter.`}),`
`,(0,c.jsx)(t.li,{children:`Same text, same place. Two links with the same text go to the same page.`}),`
`,(0,c.jsxs)(t.li,{children:[`Another language? Set `,(0,c.jsx)(t.code,{children:`lang`}),` (and `,(0,c.jsx)(t.code,{children:`hreflang`}),` for the target page) on the link, so a screen
reader pronounces it correctly. See `,(0,c.jsx)(t.a,{href:`?path=/docs/curve-voor-developers-wat-vaak-mis-gaat--taalwissels-zonder-markering`,children:`Taalwissels zonder markering`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`when-to-use-buttons-link-variant`,children:`When to use Button's link variant`}),`
`,(0,c.jsxs)(t.p,{children:[`A link `,(0,c.jsx)(t.em,{children:`goes somewhere`}),`. A button `,(0,c.jsx)(t.em,{children:`does`}),` something. Pick the element by what happens, and the style by where it sits.`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`You need`}),(0,c.jsx)(t.th,{children:`Use`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A link inside a sentence or paragraph`}),(0,c.jsxs)(t.td,{children:[`A plain `,(0,c.jsx)(t.code,{children:`<a href>`}),` with the link style on this page`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`An action that should look light, such as "Show more" or "Clear filters"`}),(0,c.jsxs)(t.td,{children:[`The Button curve component with `,(0,c.jsx)(t.code,{children:`variant="link"`}),`: it is a real `,(0,c.jsx)(t.code,{children:`<button>`}),` because the url or the page does not change`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A link that stands on its own in a row of buttons, such as "Cancel"`}),(0,c.jsxs)(t.td,{children:[`The Button curve component with `,(0,c.jsx)(t.code,{children:`variant="link"`}),`. It will be rendered as an `,(0,c.jsx)(t.code,{children:`<a href>`}),` (see the `,(0,c.jsxs)(t.a,{href:`?path=/story/components-button--as-link`,children:[(0,c.jsx)(t.code,{children:`AsLink`}),` story`]}),`)`]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Don't use the button link variant inside running text. It is a button-shaped box with the button's
height, padding and font size, and it only shows its underline on hover. See the
`,(0,c.jsx)(t.a,{href:`?path=/docs/components-button--docs`,children:`Button docs`}),` and the
`,(0,c.jsx)(t.a,{href:`?path=/story/components-button--link`,children:`Link variant`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`This is what goes wrong when you do:`}),`
`,(0,c.jsxs)(`div`,{className:`curve-link-example curve-link-example-narrow`,children:[(0,c.jsx)(`span`,{className:`curve-link-example-label`,children:`Don't`}),(0,c.jsxs)(`p`,{children:[`Read how SURF handles your data in the`,` `,(0,c.jsx)(`a`,{href:`#link`,className:`curve-link-example-button`,children:`privacy statement`}),`, or`,` `,(0,c.jsx)(`a`,{href:`#link`,className:`curve-link-example-button`,children:`contact the service desk`}),` `,`if you have a question about your account or your data.`]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`The lines around the button are pushed apart: it is taller than a line of text.`}),`
`,(0,c.jsx)(t.li,{children:`The padding adds a gap before and after the link text.`}),`
`,(0,c.jsx)(t.li,{children:`The text is smaller and bolder than the sentence.`}),`
`,(0,c.jsx)(t.li,{children:`There is no underline until you hover, so the link is hard to spot.`}),`
`,(0,c.jsx)(t.li,{children:`The link text never wraps, so a long link sticks out or jumps to the next line as a whole.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`css-for-links-in-your-app`,children:`CSS for links in your app`}),`
`,(0,c.jsxs)(t.p,{children:[`Curve's base CSS resets `,(0,c.jsx)(t.code,{children:`<a>`}),` to plain text, so components can style their own links (tabs,
breadcrumbs, pagination). In this example, the `,(0,c.jsx)(t.code,{children:`.content`}),` class marks the container for your app's content. You can use the same CSS in your app, or adapt it to your needs:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`.content a {
  color: var(--theme-fg-primary);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
  border-radius: 2px;
}

.content a:hover {
  text-decoration-thickness: 2px;
}

.content a:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
`})})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),r()}))();export{s as default};