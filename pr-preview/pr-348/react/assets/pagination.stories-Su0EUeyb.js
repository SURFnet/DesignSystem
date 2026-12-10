import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{R as n,o as r}from"./iframe-BvIJ1ljJ.js";import{K as i,t as a}from"./dist-BPaRlP0H.js";import{a as o,c as s,i as c,l,n as u,o as d,r as f,s as p,t as m,u as h}from"./numbered-pagination-CEAqf5S8.js";function g(e){return(0,v.jsx)(`a`,{...e,onClick:e=>e.preventDefault()})}var _,v,y,b,x,S,C,w,T;e((()=>{_=t(n(),1),a(),u(),h(),v=r(),y={title:`Components/Pagination`,component:f,parameters:{docs:{description:{component:i.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=65-516`}}},b={render:e=>(0,v.jsx)(f,{...e,children:(0,v.jsxs)(c,{children:[(0,v.jsx)(d,{children:(0,v.jsx)(l,{href:`#`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,children:`1`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,isActive:!0,children:`2`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,children:`3`})}),(0,v.jsx)(d,{children:(0,v.jsx)(o,{})}),(0,v.jsx)(d,{children:(0,v.jsx)(s,{href:`#`})})]})})},x={render:e=>(0,v.jsx)(f,{...e,children:(0,v.jsxs)(c,{children:[(0,v.jsx)(d,{children:(0,v.jsx)(l,{href:`#`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,children:`1`})}),(0,v.jsx)(d,{children:(0,v.jsx)(o,{})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,children:`4`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,isActive:!0,children:`5`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,children:`6`})}),(0,v.jsx)(d,{children:(0,v.jsx)(o,{})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,children:`10`})}),(0,v.jsx)(d,{children:(0,v.jsx)(s,{href:`#`})})]})})},S={render:()=>{let[e,t]=(0,_.useState)(1);return(0,v.jsx)(f,{children:(0,v.jsxs)(c,{children:[(0,v.jsx)(d,{children:(0,v.jsx)(l,{href:`#`,"aria-disabled":e===1,className:e===1?`pointer-events-none opacity-50`:void 0,onClick:e=>{e.preventDefault(),t(e=>Math.max(1,e-1))}})}),Array.from({length:5},(e,t)=>t+1).map(n=>(0,v.jsx)(d,{children:(0,v.jsx)(p,{href:`#`,isActive:n===e,onClick:e=>{e.preventDefault(),t(n)},children:n})},n)),(0,v.jsx)(d,{children:(0,v.jsx)(s,{href:`#`,"aria-disabled":e===5,className:e===5?`pointer-events-none opacity-50`:void 0,onClick:e=>{e.preventDefault(),t(e=>Math.min(5,e+1))}})})]})})}},C={render:e=>(0,v.jsx)(f,{...e,children:(0,v.jsxs)(c,{children:[(0,v.jsx)(d,{children:(0,v.jsx)(l,{render:(0,v.jsx)(g,{href:`?page=1`})})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{render:(0,v.jsx)(g,{href:`?page=1`}),children:`1`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{render:(0,v.jsx)(g,{href:`?page=2`}),isActive:!0,children:`2`})}),(0,v.jsx)(d,{children:(0,v.jsx)(p,{render:(0,v.jsx)(g,{href:`?page=3`}),children:`3`})}),(0,v.jsx)(d,{children:(0,v.jsx)(s,{render:(0,v.jsx)(g,{href:`?page=3`})})})]})})},w={name:`NumberedPagination`,render:()=>{let[e,t]=(0,_.useState)(1),[n,r]=(0,_.useState)(10);return(0,v.jsx)(m,{currentPage:e,onCurrentPageChange:t,itemsPerPage:n,onItemsPerPageChange:r,totalItems:237})}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
}`,...b.parameters?.docs?.source},description:{story:`A typical page trail with previous/next controls and an active page.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">4</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            5
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">6</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
}`,...x.parameters?.docs?.source},description:{story:`A long page trail collapsed with ellipses on both ends.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const totalPages = 5;
    const [page, setPage] = useState(1);
    return <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" aria-disabled={page === 1} className={page === 1 ? 'pointer-events-none opacity-50' : undefined} onClick={event => {
            event.preventDefault();
            setPage(current => Math.max(1, current - 1));
          }} />
          </PaginationItem>
          {Array.from({
          length: totalPages
        }, (_, index) => index + 1).map(pageNumber => <PaginationItem key={pageNumber}>
              <PaginationLink href="#" isActive={pageNumber === page} onClick={event => {
            event.preventDefault();
            setPage(pageNumber);
          }}>
                {pageNumber}
              </PaginationLink>
            </PaginationItem>)}
          <PaginationItem>
            <PaginationNext href="#" aria-disabled={page === totalPages} className={page === totalPages ? 'pointer-events-none opacity-50' : undefined} onClick={event => {
            event.preventDefault();
            setPage(current => Math.min(totalPages, current + 1));
          }} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>;
  }
}`,...S.parameters?.docs?.source},description:{story:`A stateful trail — clicking a page or the previous/next controls updates the active page.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious render={<CustomLink href="?page=1" />} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<CustomLink href="?page=1" />}>1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<CustomLink href="?page=2" />} isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<CustomLink href="?page=3" />}>3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext render={<CustomLink href="?page=3" />} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
}`,...C.parameters?.docs?.source},description:{story:"Pass `render` to swap the `<a>` for your own link component, such as Next.js `Link`,\nso moving between pages doesn't reload the page.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'NumberedPagination',
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    return <NumberedPagination currentPage={currentPage} onCurrentPageChange={setCurrentPage} itemsPerPage={itemsPerPage} onItemsPerPageChange={setItemsPerPage} totalItems={237} />;
  }
}`,...w.parameters?.docs?.source},description:{story:"The composed numbered-pagination block: page links, previous/next controls, and a\npage-size selector, driven by `currentPage` / `itemsPerPage` state.",...w.parameters?.docs?.description}}},T=[`Default`,`ManyPages`,`Interactive`,`WithCustomLink`,`NumberedPaginationStory`]}))();export{b as Default,S as Interactive,x as ManyPages,w as NumberedPaginationStory,C as WithCustomLink,T as __namedExportsOrder,y as default};