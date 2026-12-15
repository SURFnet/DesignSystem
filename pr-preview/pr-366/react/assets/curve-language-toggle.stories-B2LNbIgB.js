import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{R as n,o as r}from"./iframe-B4NPqIbu.js";import{Tt as i,t as a}from"./dist-C0ZS-q57.js";import{r as o}from"./native-select-DmFAkev5.js";import{a as s,i as c,n as l,r as u,t as d}from"./curve-language-toggle-B6nkXVc-.js";var f,p,m,h,g,_,v,y,b;e((()=>{f=t(n(),1),a(),s(),c(),p=r(),m={title:`Components/CurveLanguageToggle`,component:d,parameters:{docs:{description:{component:i.docs.description}}}},h={render:()=>(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{href:`#nl`,lang:`nl`,hrefLang:`nl`,children:`NL`}),(0,p.jsx)(l,{href:`#en`,lang:`en`,hrefLang:`en`,active:!0,children:`EN`})]})},g={render:()=>(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{href:`#nl`,lang:`nl`,hrefLang:`nl`,active:!0,children:`Nederlands`}),(0,p.jsx)(l,{href:`#en`,lang:`en`,hrefLang:`en`,children:`English`})]})},_={render:()=>(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{href:`#nl`,lang:`nl`,hrefLang:`nl`,active:!0,children:`NL`}),(0,p.jsx)(l,{href:`#en`,lang:`en`,hrefLang:`en`,children:`EN`}),(0,p.jsx)(l,{href:`#de`,lang:`de`,hrefLang:`de`,children:`DE`}),(0,p.jsx)(l,{href:`#fr`,lang:`fr`,hrefLang:`fr`,children:`FR`})]})},v={render:function(){let[e,t]=f.useState(`nl`);return(0,p.jsx)(d,{children:[{code:`nl`,label:`NL`},{code:`en`,label:`EN`}].map(({code:n,label:r})=>(0,p.jsx)(l,{render:(0,p.jsx)(`button`,{type:`button`}),lang:n,active:e===n,onClick:()=>t(n),children:r},n))})}},y={render:function(){let[e,t]=f.useState(`nl`);return(0,p.jsx)(d,{variant:`select`,children:(0,p.jsxs)(u,{value:e,onChange:e=>t(e.target.value),children:[(0,p.jsx)(o,{value:`nl`,lang:`nl`,children:`Nederlands`}),(0,p.jsx)(o,{value:`en`,lang:`en`,children:`English`}),(0,p.jsx)(o,{value:`de`,lang:`de`,children:`Deutsch`}),(0,p.jsx)(o,{value:`fr`,lang:`fr`,children:`Français`})]})})}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <CurveLanguageToggle>
      <CurveLanguageToggleItem href="#nl" lang="nl" hrefLang="nl">
        NL
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#en" lang="en" hrefLang="en" active>
        EN
      </CurveLanguageToggleItem>
    </CurveLanguageToggle>
}`,...h.parameters?.docs?.source},description:{story:`Dutch and English as short codes. Each link goes to the same page in that language.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <CurveLanguageToggle>
      <CurveLanguageToggleItem href="#nl" lang="nl" hrefLang="nl" active>
        Nederlands
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#en" lang="en" hrefLang="en">
        English
      </CurveLanguageToggleItem>
    </CurveLanguageToggle>
}`,...g.parameters?.docs?.source},description:{story:`Each language written in that language itself.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <CurveLanguageToggle>
      <CurveLanguageToggleItem href="#nl" lang="nl" hrefLang="nl" active>
        NL
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#en" lang="en" hrefLang="en">
        EN
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#de" lang="de" hrefLang="de">
        DE
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#fr" lang="fr" hrefLang="fr">
        FR
      </CurveLanguageToggleItem>
    </CurveLanguageToggle>
}`,..._.parameters?.docs?.source},description:{story:`The same row works for more than two languages.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [language, setLanguage] = React.useState('nl');
    const languages = [{
      code: 'nl',
      label: 'NL'
    }, {
      code: 'en',
      label: 'EN'
    }];
    return <CurveLanguageToggle>
        {languages.map(({
        code,
        label
      }) => <CurveLanguageToggleItem key={code} render={<button type="button" />} lang={code} active={language === code} onClick={() => setLanguage(code)}>
            {label}
          </CurveLanguageToggleItem>)}
      </CurveLanguageToggle>;
  }
}`,...v.parameters?.docs?.source},description:{story:`Buttons instead of links, for an app that switches language without loading a new page.
Click a language to make it the current one.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [language, setLanguage] = React.useState('nl');
    return <CurveLanguageToggle variant="select">
        <CurveLanguageToggleSelect value={language} onChange={event => setLanguage(event.target.value)}>
          <NativeSelectOption value="nl" lang="nl">
            Nederlands
          </NativeSelectOption>
          <NativeSelectOption value="en" lang="en">
            English
          </NativeSelectOption>
          <NativeSelectOption value="de" lang="de">
            Deutsch
          </NativeSelectOption>
          <NativeSelectOption value="fr" lang="fr">
            Français
          </NativeSelectOption>
        </CurveLanguageToggleSelect>
      </CurveLanguageToggle>;
  }
}`,...y.parameters?.docs?.source},description:{story:`The select variant, for more than two languages. Each option is written in its own
language. Switch the language (or go to that page) when the value changes.`,...y.parameters?.docs?.description}}},b=[`Default`,`FullNames`,`MoreLanguages`,`Buttons`,`Select`]}))();export{v as Buttons,h as Default,g as FullNames,_ as MoreLanguages,y as Select,b as __namedExportsOrder,m as default};