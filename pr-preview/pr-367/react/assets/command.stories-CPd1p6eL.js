import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{B as n,o as r}from"./iframe-CyJvNLXK.js";import{Ft as i,t as a}from"./dist-Cien0occ.js";import{N as o,Pt as s,Rt as c,p as l,st as u,t as d,vt as f}from"./index.es-DYqN0u04.js";import{t as p}from"./button-BP9aAi18.js";import{t as m}from"./button-M-iB-Cdf.js";import{t as h}from"./kbd-CYGNsWE8.js";import{t as g}from"./kbd-B0gjSqmI.js";import{a as _,c as v,i as y,l as b,n as x,o as S,r as C,s as w,t as T,u as E}from"./command-Ct-90AmA.js";var D,O,k,A,j,M,N,P;e((()=>{D=t(n(),1),a(),d(),m(),g(),E(),O=r(),k={title:`Components/Command`,component:T,parameters:{docs:{description:{component:i.docs.description}}},argTypes:{loop:{control:`boolean`,description:`Whether arrow-key navigation wraps around from the last item back to the first.`},shouldFilter:{control:`boolean`,description:`Whether items are automatically filtered and sorted based on the search query.`}},args:{loop:!1,shouldFilter:!0}},A={render:e=>(0,O.jsxs)(T,{...e,className:`w-[320px] rounded-lg border shadow-md`,children:[(0,O.jsx)(_,{placeholder:`Type a command or search…`}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No results found.`}),(0,O.jsxs)(y,{heading:`Suggestions`,children:[(0,O.jsxs)(S,{value:`calendar`,children:[(0,O.jsx)(s,{}),`Calendar`]}),(0,O.jsxs)(S,{value:`search-emoji`,children:[(0,O.jsx)(o,{}),`Search Emoji`]}),(0,O.jsxs)(S,{value:`calculator`,children:[(0,O.jsx)(c,{}),`Calculator`]})]}),(0,O.jsx)(v,{}),(0,O.jsxs)(y,{heading:`Settings`,children:[(0,O.jsxs)(S,{value:`profile`,children:[(0,O.jsx)(l,{}),`Profile`,(0,O.jsx)(b,{children:`⌘P`})]}),(0,O.jsxs)(S,{value:`billing`,children:[(0,O.jsx)(f,{}),`Billing`,(0,O.jsx)(b,{children:`⌘B`})]}),(0,O.jsxs)(S,{value:`settings`,children:[(0,O.jsx)(u,{}),`Settings`,(0,O.jsx)(b,{children:`⌘S`})]})]})]})]})},j={render:function(){let[e,t]=D.useState(`xyz`);return(0,O.jsxs)(T,{className:`w-[320px] rounded-lg border shadow-md`,children:[(0,O.jsx)(_,{placeholder:`Search for something that doesn't exist…`,value:e,onValueChange:t}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No results found.`}),(0,O.jsx)(y,{heading:`Suggestions`,children:(0,O.jsxs)(S,{value:`calendar`,children:[(0,O.jsx)(s,{}),`Calendar`]})})]})]})}},M={render:()=>(0,O.jsxs)(T,{className:`w-[320px] rounded-lg border shadow-md`,children:[(0,O.jsx)(_,{placeholder:`Type a command or search…`}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No results found.`}),(0,O.jsxs)(y,{heading:`Settings`,children:[(0,O.jsxs)(S,{value:`profile`,children:[(0,O.jsx)(l,{}),`Profile`]}),(0,O.jsxs)(S,{value:`billing`,disabled:!0,children:[(0,O.jsx)(f,{}),`Billing`]}),(0,O.jsxs)(S,{value:`settings`,children:[(0,O.jsx)(u,{}),`Settings`]})]})]})]})},N={render:function(){let[e,t]=D.useState(!1);return D.useEffect(()=>{let e=e=>{e.key===`k`&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),t(e=>!e))};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(p,{variant:`outline`,onClick:()=>t(!0),className:`gap-2`,children:[`Open command menu`,(0,O.jsx)(h,{children:`⌘K`})]}),(0,O.jsx)(x,{open:e,onOpenChange:t,children:(0,O.jsxs)(T,{children:[(0,O.jsx)(_,{placeholder:`Type a command or search…`}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No results found.`}),(0,O.jsxs)(y,{heading:`Suggestions`,children:[(0,O.jsxs)(S,{value:`calendar`,children:[(0,O.jsx)(s,{}),`Calendar`]}),(0,O.jsxs)(S,{value:`search-emoji`,children:[(0,O.jsx)(o,{}),`Search Emoji`]}),(0,O.jsxs)(S,{value:`calculator`,children:[(0,O.jsx)(c,{}),`Calculator`]})]}),(0,O.jsx)(v,{}),(0,O.jsxs)(y,{heading:`Settings`,children:[(0,O.jsxs)(S,{value:`profile`,onSelect:()=>t(!1),children:[(0,O.jsx)(l,{}),`Profile`,(0,O.jsx)(b,{children:`⌘P`})]}),(0,O.jsxs)(S,{value:`billing`,onSelect:()=>t(!1),children:[(0,O.jsx)(f,{}),`Billing`,(0,O.jsx)(b,{children:`⌘B`})]}),(0,O.jsxs)(S,{value:`settings`,onSelect:()=>t(!1),children:[(0,O.jsx)(u,{}),`Settings`,(0,O.jsx)(b,{children:`⌘S`})]})]})]})]})})]})}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <Command {...args} className="w-[320px] rounded-lg border shadow-md">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="calendar">
            <CalendarIcon />
            Calendar
          </CommandItem>
          <CommandItem value="search-emoji">
            <SmileyIcon />
            Search Emoji
          </CommandItem>
          <CommandItem value="calculator">
            <CalculatorIcon />
            Calculator
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem value="profile">
            <UserIcon />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem value="billing">
            <CreditCardIcon />
            Billing
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem value="settings">
            <GearIcon />
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
}`,...A.parameters?.docs?.source},description:{story:"A command palette with grouped suggestions and settings — tweak `loop` and `shouldFilter` via the controls.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function CommandEmptyDemo() {
    const [search, setSearch] = React.useState('xyz');
    return <Command className="w-[320px] rounded-lg border shadow-md">
        <CommandInput placeholder="Search for something that doesn't exist…" value={search} onValueChange={setSearch} />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem value="calendar">
              <CalendarIcon />
              Calendar
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>;
  }
}`,...j.parameters?.docs?.source},description:{story:"When no item matches the search query, `CommandEmpty` renders in its place.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <Command className="w-[320px] rounded-lg border shadow-md">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Settings">
          <CommandItem value="profile">
            <UserIcon />
            Profile
          </CommandItem>
          <CommandItem value="billing" disabled>
            <CreditCardIcon />
            Billing
          </CommandItem>
          <CommandItem value="settings">
            <GearIcon />
            Settings
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
}`,...M.parameters?.docs?.source},description:{story:"Individual items can opt out of selection via `disabled`, independent of the rest of the list.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function CommandDialogDemo() {
    const [open, setOpen] = React.useState(false);
    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          setOpen(value => !value);
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);
    return <>
        <Button variant="outline" onClick={() => setOpen(true)} className="gap-2">
          Open command menu
          <Kbd>⌘K</Kbd>
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="Type a command or search…" />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem value="calendar">
                  <CalendarIcon />
                  Calendar
                </CommandItem>
                <CommandItem value="search-emoji">
                  <SmileyIcon />
                  Search Emoji
                </CommandItem>
                <CommandItem value="calculator">
                  <CalculatorIcon />
                  Calculator
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem value="profile" onSelect={() => setOpen(false)}>
                  <UserIcon />
                  Profile
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem value="billing" onSelect={() => setOpen(false)}>
                  <CreditCardIcon />
                  Billing
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem value="settings" onSelect={() => setOpen(false)}>
                  <GearIcon />
                  Settings
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>;
  }
}`,...N.parameters?.docs?.source},description:{story:"`CommandDialog` renders the same palette inside a modal, toggled from a trigger button\n(or the `⌘K` shortcut) — the pattern most apps use for a global command menu.",...N.parameters?.docs?.description}}},P=[`Default`,`Empty`,`DisabledItem`,`InDialog`]}))();export{A as Default,M as DisabledItem,j as Empty,N as InDialog,P as __namedExportsOrder,k as default};