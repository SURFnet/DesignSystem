import{i as e}from"./preload-helper-xPQekRTU.js";import{R as t,o as n}from"./iframe-DJtzIRsB.js";import{Tt as r,t as i}from"./dist-BPaRlP0H.js";import{Y as a,t as ee}from"./index.es-BCg92DIt.js";import{f as te,i as ne,m as re,n as ie,s as o}from"./combobox-DjuztquK.js";import{C as s,D as c,E as l,O as ae,S as u,T as d,_ as f,a as oe,b as p,c as se,d as ce,f as m,g as h,h as g,i as _,j as v,k as y,l as b,m as x,n as le,o as ue,p as de,r as fe,s as pe,t as S,u as me,v as C,w,x as T,y as E}from"./curve-filter-sheet-DDcmnstF.js";function D(e){return(0,P.jsx)(T,{value:e.value,count:e.count,children:e.label})}function O(e,t){for(let n of e){if(n.value===t)return n.label;let e=O(n.children??[],t);if(e)return e}}function k(){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(E,{name:`type`,children:[(0,P.jsx)(p,{children:(0,P.jsx)(c,{children:`Type`})}),(0,P.jsx)(s,{children:(0,P.jsx)(u,{items:L,showMore:(0,P.jsx)(d,{}),children:D})}),(0,P.jsx)(l,{})]}),(0,P.jsxs)(E,{name:`language`,children:[(0,P.jsx)(p,{children:`Language`}),(0,P.jsx)(u,{items:R,children:D}),(0,P.jsx)(l,{})]}),(0,P.jsxs)(E,{name:`theme`,children:[(0,P.jsx)(p,{children:(0,P.jsx)(c,{children:`Theme`})}),(0,P.jsx)(s,{children:(0,P.jsx)(u,{items:z,children:D})}),(0,P.jsx)(l,{})]})]})}function he(){let{value:e}=y();return(0,P.jsx)(h,{children:B.map(t=>{let n=e[t.name];if(!n)return null;let r=n.map(e=>O(t.options,e)??e).join(`, `);return(0,P.jsxs)(g,{name:t.name,children:[t.label,`: `,(0,P.jsx)(`strong`,{children:r})]},t.name)})})}function A(){let{count:e}=y();return`${V(Math.round(1431/(e+1)))} results`}function j(){return(0,P.jsx)(`h2`,{className:`text-xl font-semibold`,children:(0,P.jsx)(w,{children:A()})})}function M({defaultValue:e}){return(0,P.jsx)(x,{defaultValue:e,resultsId:`results`,formatCount:V,children:(0,P.jsxs)(`div`,{className:`flex items-start gap-10`,children:[(0,P.jsxs)(`aside`,{"aria-label":`Filters`,className:`flex w-80 shrink-0 flex-col gap-6`,children:[(0,P.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,P.jsxs)(`h2`,{className:`px-2 text-xl font-semibold`,children:[`Filters `,(0,P.jsx)(C,{})]}),(0,P.jsx)(f,{})]}),(0,P.jsx)(k,{})]}),(0,P.jsxs)(`section`,{id:`results`,"aria-label":`Results`,className:`flex min-w-0 flex-col gap-2`,children:[(0,P.jsx)(j,{}),(0,P.jsx)(he,{})]})]})})}function N({defaultOpen:e}){let t=A();return(0,P.jsxs)(S,{defaultOpen:e,children:[(0,P.jsxs)(pe,{children:[`Filters `,(0,P.jsx)(C,{})]}),(0,P.jsxs)(_,{children:[(0,P.jsxs)(ue,{children:[`Filters `,(0,P.jsx)(C,{})]}),(0,P.jsxs)(le,{children:[(0,P.jsx)(`div`,{className:`flex flex-col gap-6`,children:(0,P.jsx)(k,{})}),(0,P.jsx)(w,{className:`sr-only`,children:t})]}),(0,P.jsxs)(oe,{children:[(0,P.jsx)(f,{}),(0,P.jsxs)(fe,{children:[`Show `,t]})]})]})]})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{t(),ee(),i(),v(),ae(),de(),se(),P=n(),{expect:F}=__STORYBOOK_MODULE_TEST__,I={title:`Components/CurveFilter`,component:x,subcomponents:{CurveFilterGroup:E,CurveFilterLegend:p,CurveFilterTrigger:c,CurveFilterPanel:s,CurveFilterOptions:u,CurveFilterOption:T,CurveFilterShowMore:d,CurveFilterResultCount:w,CurveFilterSkipLink:l,CurveFilterChips:h,CurveFilterChip:g,CurveFilterClear:f,CurveFilterCount:C},parameters:{layout:`padded`,docs:{description:{component:r.docs.description}}}},L=[{value:`article`,label:`Article`,count:7343},{value:`video`,label:`Video`,count:4120},{value:`lesson`,label:`Lesson`,count:2210},{value:`module`,label:`Module`,count:980},{value:`course`,label:`Course`,count:410},{value:`assessment`,label:`Assessment`,count:121},{value:`curriculum`,label:`Curriculum`,count:0}],R=[{value:`nl`,label:`Dutch`,count:1203},{value:`en`,label:`English`,count:228}],z=[{value:`science`,label:`Science and technology`,children:[{value:`physics`,label:`Physics`,count:310},{value:`chemistry`,label:`Chemistry`,count:120},{value:`astronomy`,label:`Astronomy`,count:0}]},{value:`care`,label:`Health and welfare`,children:[{value:`nursing`,label:`Nursing`,count:69},{value:`social-work`,label:`Social work`,children:[{value:`youth`,label:`Youth care`,count:14},{value:`elderly`,label:`Elderly care`,count:9}]}]},{value:`other`,label:`Other`,count:40}],B=[{name:`type`,label:`Type`,options:L},{name:`language`,label:`Language`,options:R},{name:`theme`,label:`Theme`,options:z}],V=e=>e.toLocaleString(`en-GB`),H={render:()=>(0,P.jsx)(M,{})},U={render:()=>(0,P.jsx)(M,{defaultValue:{type:[`video`,`lesson`],language:[`nl`]}})},W={render:()=>(0,P.jsx)(M,{defaultValue:{type:[`assessment`]}})},G={render:()=>(0,P.jsx)(x,{defaultValue:{theme:[`physics`,`social-work`]},formatCount:V,children:(0,P.jsx)(`div`,{className:`w-80`,children:(0,P.jsxs)(E,{name:`theme`,children:[(0,P.jsx)(p,{children:`Theme`}),(0,P.jsx)(u,{items:z,children:D})]})})})},K={render:()=>(0,P.jsx)(x,{formatCount:V,children:(0,P.jsx)(`div`,{className:`w-80`,children:(0,P.jsxs)(E,{name:`theme`,children:[(0,P.jsx)(p,{children:`Theme`}),(0,P.jsx)(u,{items:z,children:D})]})})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`checkbox`,{name:`Science and technology`});await t.click(e.getByRole(`button`,{name:`Science and technology`})),await t.click(n),await F(n).toBeChecked(),await F(e.getByRole(`checkbox`,{name:`Chemistry`})).toBeChecked(),await t.click(e.getByRole(`checkbox`,{name:`Physics`})),await F(e.getByRole(`checkbox`,{name:`Physics`})).not.toBeChecked(),await F(n).toHaveAttribute(`aria-checked`,`mixed`)}},q={render:()=>(0,P.jsx)(x,{children:(0,P.jsx)(`div`,{className:`w-80`,children:(0,P.jsxs)(E,{name:`language`,defaultOpen:!1,children:[(0,P.jsx)(p,{children:(0,P.jsx)(c,{children:`Language`})}),(0,P.jsx)(s,{children:(0,P.jsx)(u,{items:R,children:D})})]})})})},J={render:()=>(0,P.jsx)(x,{children:(0,P.jsx)(`div`,{className:`w-80`,children:(0,P.jsxs)(E,{name:`language`,children:[(0,P.jsx)(p,{children:`Language`}),(0,P.jsx)(u,{items:R,children:D})]})})})},Y={render:()=>(0,P.jsxs)(x,{defaultValue:{language:[`nl`]},resultsId:`results`,formatCount:V,children:[(0,P.jsx)(N,{}),(0,P.jsx)(`section`,{id:`results`,"aria-label":`Results`})]})},X={tags:[`visual-fullpage`],parameters:{docs:{story:{inline:!1,height:640}}},render:()=>(0,P.jsxs)(x,{defaultValue:{language:[`nl`]},resultsId:`results`,formatCount:V,children:[(0,P.jsx)(N,{defaultOpen:!0}),(0,P.jsx)(`section`,{id:`results`,"aria-label":`Results`})]})},Z=[`Anna de Jong`,`Bram Jansen`,`Daan de Vries`,`Eva van Dijk`,`Fleur Bakker`,`Jan Visser`,`Lotte Smit`,`Noah Mulder`].map((e,t)=>({value:`author-${t+1}`,label:e,count:40-t*5})),Q={parameters:{a11y:{config:{rules:[{id:`scrollable-region-focusable`,enabled:!1}]}}},render:()=>(0,P.jsx)(x,{defaultValue:{author:[`author-2`]},formatCount:V,children:(0,P.jsx)(`div`,{className:`w-80`,children:(0,P.jsxs)(E,{name:`author`,children:[(0,P.jsx)(p,{children:`Author`}),(0,P.jsxs)(b,{items:Z,children:[(0,P.jsxs)(ce,{icon:(0,P.jsx)(a,{}),children:[(0,P.jsx)(re,{children:e=>e.map(e=>(0,P.jsx)(ie,{children:e.label},e.value))}),(0,P.jsx)(ne,{placeholder:`Search authors…`,"aria-label":`Author`})]}),(0,P.jsxs)(me,{children:[(0,P.jsx)(o,{children:`No authors found`}),(0,P.jsx)(te,{"aria-label":`Authors`,children:e=>(0,P.jsx)(m,{value:e},e.value)})]})]})]})})})},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...H.parameters?.docs?.source},description:{story:"Filter groups that share one state with the chips above the results. `CurveFilterCount` shows\nthe number of selected values, and `CurveFilterResultCount` in the heading of the results lets\nscreen readers announce the number of results when a filter changes it.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <Example defaultValue={{
    type: ['video', 'lesson'],
    language: ['nl']
  }} />
}`,...U.parameters?.docs?.source},description:{story:`With selected values: a chip per group, and a clear button.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <Example defaultValue={{
    type: ['assessment']
  }} />
}`,...W.parameters?.docs?.source},description:{story:"A selected option beyond `visibleCount` stays visible below the Show more button.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <CurveFilter defaultValue={{
    theme: ['physics', 'social-work']
  }} formatCount={formatCount}>
      <div className="w-80">
        <CurveFilterGroup name="theme">
          <CurveFilterLegend>Theme</CurveFilterLegend>
          <CurveFilterOptions items={themes}>{renderOption}</CurveFilterOptions>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
}`,...G.parameters?.docs?.source},description:{story:"Items with `children` make a tree, of any depth. A branch is checked when everything under it\nis, and mixed when some is. A selected branch is one value, and covers everything under it.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <CurveFilter formatCount={formatCount}>
      <div className="w-80">
        <CurveFilterGroup name="theme">
          <CurveFilterLegend>Theme</CurveFilterLegend>
          <CurveFilterOptions items={themes}>{renderOption}</CurveFilterOptions>
        </CurveFilterGroup>
      </div>
    </CurveFilter>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const parent = canvas.getByRole('checkbox', {
      name: 'Science and technology'
    });
    await userEvent.click(canvas.getByRole('button', {
      name: 'Science and technology'
    }));
    await userEvent.click(parent);
    await expect(parent).toBeChecked();
    await expect(canvas.getByRole('checkbox', {
      name: 'Chemistry'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Physics'
    }));
    await expect(canvas.getByRole('checkbox', {
      name: 'Physics'
    })).not.toBeChecked();
    await expect(parent).toHaveAttribute('aria-checked', 'mixed');
  }
}`,...K.parameters?.docs?.source},description:{story:`Checking a parent checks everything under it. Unchecking one of its children then makes the
parent mixed: it shows a dash, and screen readers hear "mixed".`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <CurveFilter>
      <div className="w-80">
        <CurveFilterGroup name="language" defaultOpen={false}>
          <CurveFilterLegend>
            <CurveFilterTrigger>Language</CurveFilterTrigger>
          </CurveFilterLegend>
          <CurveFilterPanel>
            <CurveFilterOptions items={languages}>{renderOption}</CurveFilterOptions>
          </CurveFilterPanel>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
}`,...q.parameters?.docs?.source},description:{story:"A group with `CurveFilterTrigger` in its legend and its options in `CurveFilterPanel` can be\ncollapsed. Use `onOpenChange` to load the options only when the group opens.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <CurveFilter>
      <div className="w-80">
        <CurveFilterGroup name="language">
          <CurveFilterLegend>Language</CurveFilterLegend>
          <CurveFilterOptions items={languages}>{renderOption}</CurveFilterOptions>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
}`,...J.parameters?.docs?.source},description:{story:"Without `CurveFilterTrigger` and `CurveFilterPanel`, a group's options are always shown.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <CurveFilter defaultValue={{
    language: ['nl']
  }} resultsId="results" formatCount={formatCount}>
      <SheetExample />
      <section id="results" aria-label="Results" />
    </CurveFilter>
}`,...Y.parameters?.docs?.source},description:{story:"For small screens: the same groups in a sheet. Changes apply right away, so closing the sheet is\nenough to see the results. Screen readers ignore the page behind the sheet, so add a\n`CurveFilterResultCount` in the sheet too, visually hidden with `sr-only`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  tags: ['visual-fullpage'],
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 640
      }
    }
  },
  render: () => <CurveFilter defaultValue={{
    language: ['nl']
  }} resultsId="results" formatCount={formatCount}>
      <SheetExample defaultOpen />
      <section id="results" aria-label="Results" />
    </CurveFilter>
}`,...X.parameters?.docs?.source},description:{story:`The sheet, open.`,...X.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    // Focus stays in the input, and the arrow keys scroll its list, so the list needn't be focusable
    a11y: {
      config: {
        rules: [{
          id: 'scrollable-region-focusable',
          enabled: false
        }]
      }
    }
  },
  render: () => <CurveFilter defaultValue={{
    author: ['author-2']
  }} formatCount={formatCount}>
      <div className="w-80">
        <CurveFilterGroup name="author">
          <CurveFilterLegend>Author</CurveFilterLegend>
          <CurveFilterSearch items={authors}>
            <CurveFilterSearchField icon={<MagnifyingGlassIcon />}>
              <ComboboxValue>
                {(selected: CurveFilterItem[]) => selected.map(item => <ComboboxChip key={item.value}>{item.label}</ComboboxChip>)}
              </ComboboxValue>
              <ComboboxChipsInput placeholder="Search authors…" aria-label="Author" />
            </CurveFilterSearchField>
            <CurveFilterSearchContent>
              <ComboboxEmpty>No authors found</ComboboxEmpty>
              <ComboboxList aria-label="Authors">
                {(item: CurveFilterItem) => <CurveFilterSearchOption key={item.value} value={item} />}
              </ComboboxList>
            </CurveFilterSearchContent>
          </CurveFilterSearch>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
}`,...Q.parameters?.docs?.source},description:{story:`For long lists, like authors. Move through the matches with the arrow keys while typing and
select them with Enter. The selection shows as chips in the field.`,...Q.parameters?.docs?.description}}},$=[`Default`,`WithSelection`,`SelectedHiddenOption`,`Tree`,`TreeSelection`,`CollapsibleGroup`,`FixedGroup`,`Sheet`,`SheetOpen`,`Search`]}))();export{q as CollapsibleGroup,H as Default,J as FixedGroup,Q as Search,W as SelectedHiddenOption,Y as Sheet,X as SheetOpen,G as Tree,K as TreeSelection,U as WithSelection,$ as __namedExportsOrder,I as default};