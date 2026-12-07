import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-Ch86pCOw.js";import{t as n,y as r}from"./dist-CYGS2nmy.js";import{t as i}from"./button-Coa7idN2.js";import{t as a}from"./button-BjF2iJHV.js";import{i as o,n as s,r as c,t as l}from"./sonner-mLTsU95Y.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{n(),c(),a(),s(),u=t(),d={title:`Components/Sonner`,tags:[`a11y-minor`],component:l,parameters:{docs:{description:{component:r.docs.description},story:{height:200,inline:!1}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=118-2756`}},argTypes:{position:{control:`select`,options:[`top-left`,`top-center`,`top-right`,`bottom-left`,`bottom-center`,`bottom-right`],description:`Where toasts are rendered on screen.`},richColors:{control:`boolean`,description:`Use background colors for success/error/warning toasts.`},closeButton:{control:`boolean`,description:`Show a dismiss button on each toast.`},expand:{control:`boolean`,description:`Always expand toasts instead of stacking them.`}},args:{position:`bottom-right`,richColors:!1,closeButton:!1,expand:!1}},f=(e,t)=>n=>(0,u.jsxs)(`div`,{id:`root-of-your-app`,children:[(0,u.jsx)(l,{...n}),(0,u.jsx)(`div`,{id:`anywhere-in-your-app`,children:(0,u.jsx)(i,{variant:`outline`,onClick:t,children:e})})]}),p={render:f(`Show toast`,()=>o(`Event has been created.`))},m={tags:[`!autodocs`],render:f(`Success`,()=>o.success(`Changes saved successfully.`))},h={tags:[`!autodocs`],render:f(`Info`,()=>o.info(`A new version is available.`))},g={tags:[`!autodocs`],render:f(`Warning`,()=>o.warning(`Your session is about to expire.`))},_={tags:[`!autodocs`],render:f(`Error`,()=>o.error(`Something went wrong.`))},v={tags:[`!autodocs`],render:f(`Loading`,()=>{let e=`sonner-story-upload`;o.getToasts().find(t=>t.id===e)?o.dismiss(e):o.loading(`Uploading file…`,{id:`sonner-story-upload`})})},y={tags:[`!autodocs`],render:f(`Loading`,()=>{let e=new Promise((e,t)=>{setTimeout(()=>{Math.random()>.5?e({name:`My toast`}):t({error:`Some error`})},1e3)});o.promise(e,{loading:`Loading...`,success:e=>`${e.name} has been added`,error:e=>`An error occurred: ${e.error}`})})},b={tags:[`!autodocs`],args:{richColors:!0},render:f(`Success`,()=>o.success(`Changes saved successfully.`))},x={tags:[`!autodocs`],args:{richColors:!0},render:f(`Info`,()=>o.info(`A new version is available.`))},S={tags:[`!autodocs`],args:{richColors:!0},render:f(`Warning`,()=>o.warning(`Your session is about to expire.`))},C={tags:[`!autodocs`],args:{richColors:!0},render:f(`Error`,()=>o.error(`Something went wrong.`))},w={tags:[`!autodocs`],args:{position:`top-left`},render:f(`Top Left`,()=>o(`Event has been created.`))},T={tags:[`!autodocs`],args:{position:`top-center`},render:f(`Top Center`,()=>o(`Event has been created.`))},E={tags:[`!autodocs`],args:{position:`top-right`},render:f(`Top Right`,()=>o(`Event has been created.`))},D={tags:[`!autodocs`],args:{position:`bottom-left`},render:f(`Bottom Left`,()=>o(`Event has been created.`))},O={tags:[`!autodocs`],args:{position:`bottom-center`},render:f(`Bottom Center`,()=>o(`Event has been created.`))},k={tags:[`!autodocs`],args:{position:`bottom-right`},render:f(`Bottom Right`,()=>o(`Event has been created.`))},A={render:f(`Show toast with description`,()=>o(`Event has been created.`,{description:`Sunday, December 03, 2023 at 9:00 AM`}))},j={render:f(`Show toast with action`,()=>o(`Event has been created.`,{description:`Sunday, December 03, 2023 at 9:00 AM`,action:{label:`Undo`,onClick:()=>{}}}))},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: renderToaster('Show toast', () => toast('Event has been created.'))
}`,...p.parameters?.docs?.source},description:{story:"The toaster itself renders nothing visible — render it once in the root of\nyour app, then call `toast()` from anywhere to push a message onto it.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderToaster('Success', () => toast.success('Changes saved successfully.'))
}`,...m.parameters?.docs?.source},description:{story:"A success toast using `toast.success()`",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderToaster('Info', () => toast.info('A new version is available.'))
}`,...h.parameters?.docs?.source},description:{story:"An info toast using `toast.info()`",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderToaster('Warning', () => toast.warning('Your session is about to expire.'))
}`,...g.parameters?.docs?.source},description:{story:"A warning toast using `toast.warning()`",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderToaster('Error', () => toast.error('Something went wrong.'))
}`,..._.parameters?.docs?.source},description:{story:"An error toast using `toast.error()`",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderToaster('Loading', () => {
    const id = 'sonner-story-upload';
    toast.getToasts().find(t => t.id === id) ? toast.dismiss(id) : toast.loading('Uploading file…', {
      id: 'sonner-story-upload'
    });
  })
}`,...v.parameters?.docs?.source},description:{story:"A loading toast with a spinner using `toast.loading()`. Pass an id so you can dismiss the toast later using `toast.dismiss(id)`",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderToaster('Loading', () => {
    const myPromise = new Promise<{
      name: string;
    }>((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.5 ? resolve({
          name: 'My toast'
        }) : reject({
          error: 'Some error'
        });
      }, 1000);
    });
    toast.promise(myPromise, {
      loading: 'Loading...',
      success: data => {
        return \`\${data.name} has been added\`;
      },
      error: data => {
        return \`An error occurred: \${data.error}\`;
      }
    });
  })
}`,...y.parameters?.docs?.source},description:{story:"A loading toast with a spinner that automatically updates to a success/error toast using `toast.promise()`",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    richColors: true
  },
  render: renderToaster('Success', () => toast.success('Changes saved successfully.'))
}`,...b.parameters?.docs?.source},description:{story:"Setting the `richColors` flag gives each type a distinctive colored background. A green background for 'success'.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    richColors: true
  },
  render: renderToaster('Info', () => toast.info('A new version is available.'))
}`,...x.parameters?.docs?.source},description:{story:"Setting the `richColors` flag gives each type a distinctive colored background. A blue background for 'info'.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    richColors: true
  },
  render: renderToaster('Warning', () => toast.warning('Your session is about to expire.'))
}`,...S.parameters?.docs?.source},description:{story:"Setting the `richColors` flag gives each type a distinctive colored background. A yellow background for 'warning'.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    richColors: true
  },
  render: renderToaster('Error', () => toast.error('Something went wrong.'))
}`,...C.parameters?.docs?.source},description:{story:"Setting the `richColors` flag gives each type a distinctive colored background. A red background for 'error'.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    position: 'top-left'
  },
  render: renderToaster('Top Left', () => toast('Event has been created.'))
}`,...w.parameters?.docs?.source},description:{story:'Show it in the top-left corner by setting `position="top-left"`',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    position: 'top-center'
  },
  render: renderToaster('Top Center', () => toast('Event has been created.'))
}`,...T.parameters?.docs?.source},description:{story:'Show it in the top-center by setting `position="top-center"`',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    position: 'top-right'
  },
  render: renderToaster('Top Right', () => toast('Event has been created.'))
}`,...E.parameters?.docs?.source},description:{story:'Show it in the top-right corner by setting `position="top-right"`',...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    position: 'bottom-left'
  },
  render: renderToaster('Bottom Left', () => toast('Event has been created.'))
}`,...D.parameters?.docs?.source},description:{story:'Show it in the bottom-left corner by setting `position="bottom-left"`',...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    position: 'bottom-center'
  },
  render: renderToaster('Bottom Center', () => toast('Event has been created.'))
}`,...O.parameters?.docs?.source},description:{story:'Show it in the bottom-center by setting `position="bottom-center"`',...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    position: 'bottom-right'
  },
  render: renderToaster('Bottom Right', () => toast('Event has been created.'))
}`,...k.parameters?.docs?.source},description:{story:'Show it in the bottom-right by setting `position="bottom-right"`',...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: renderToaster('Show toast with description', () => toast('Event has been created.', {
    description: 'Sunday, December 03, 2023 at 9:00 AM'
  }))
}`,...A.parameters?.docs?.source},description:{story:`A toast with a title and a description`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: renderToaster('Show toast with action', () => toast('Event has been created.', {
    description: 'Sunday, December 03, 2023 at 9:00 AM',
    action: {
      label: 'Undo',
      onClick: () => {}
    }
  }))
}`,...j.parameters?.docs?.source},description:{story:`A toast with a title, a description, and an action button`,...j.parameters?.docs?.description}}},M=[`Default`,`Success`,`InfoToast`,`Warning`,`Error`,`Loading`,`LoadingPromise`,`RichColorsSuccess`,`RichColorsInfoToast`,`RichColorsWarning`,`RichColorsError`,`PositionTopLeft`,`PositionTopCenter`,`PositionTopRight`,`PositionBottomLeft`,`PositionBottomCenter`,`PositionBottomRight`,`WithDescription`,`WithAction`]}))();export{p as Default,_ as Error,h as InfoToast,v as Loading,y as LoadingPromise,O as PositionBottomCenter,D as PositionBottomLeft,k as PositionBottomRight,T as PositionTopCenter,w as PositionTopLeft,E as PositionTopRight,C as RichColorsError,x as RichColorsInfoToast,b as RichColorsSuccess,S as RichColorsWarning,m as Success,g as Warning,j as WithAction,A as WithDescription,M as __namedExportsOrder,d as default};