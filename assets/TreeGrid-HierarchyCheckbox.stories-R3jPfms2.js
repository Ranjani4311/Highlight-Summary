import{j as e}from"./index-Uoq9UM72.js";import{r as i}from"./index-D5jfS-9e.js";import{u as p,G as g,a as b,C as y,b as d}from"./useGridTheme-2eb3idKp.js";import{u as x,a as f}from"./useEdit-lS0mUYUH.js";import{u as v}from"./useToolbar-DghEdeuy.js";import"./client-Spw3EFno.js";import{u as k}from"./usePager-cp9TZV1E.js";const w=[{id:1,name:"Root 1",value:100,children:[{id:11,name:"Child 1.1",value:10,children:[{id:111,name:"Grandchild 1.1.1",value:1},{id:112,name:"Grandchild 1.1.2",value:2}]},{id:12,name:"Child 1.2",value:20,children:[{id:121,name:"Grandchild 1.2.1",value:3},{id:122,name:"Grandchild 1.2.2",value:4}]},{id:13,name:"Child 1.3",value:30,children:[{id:131,name:"Grandchild 1.3.1",value:5},{id:132,name:"Grandchild 1.3.2",value:6}]}]},{id:2,name:"Root 2",value:200,children:[{id:21,name:"Child 2.1",value:40,children:[{id:211,name:"Grandchild 2.1.1",value:7},{id:212,name:"Grandchild 2.1.2",value:8}]},{id:22,name:"Child 2.2",value:50,children:[{id:221,name:"Grandchild 2.2.1",value:9},{id:222,name:"Grandchild 2.2.2",value:10}]},{id:23,name:"Child 2.3",value:60,children:[{id:231,name:"Grandchild 2.3.1",value:11},{id:232,name:"Grandchild 2.3.2",value:12}]}]},{id:3,name:"Root 3",value:300,children:[{id:31,name:"Child 3.1",value:70,children:[{id:311,name:"Grandchild 3.1.1",value:13},{id:312,name:"Grandchild 3.1.2",value:14}]}]}],C=[{value:"Hierarchy",label:"Hierarchy"},{value:"FilteredHierarchy",label:"Filtered Hierarchy"},{value:"Self",label:"Self"}],t=()=>{p("material");const h=i.useRef(null),[u]=i.useState(()=>JSON.parse(JSON.stringify(w))),[a,m]=i.useState("Hierarchy");return e.jsxs("div",{style:{padding:"20px"},children:[e.jsx("h1",{children:"TreeGrid - Hierarchy Checkbox Modes"}),e.jsxs("p",{children:["Use the buttons to switch the ",e.jsx("code",{children:"treeHierarchyCheckboxMode"})," of the tree-data grid. The hierarchy checkbox in the ",e.jsx("strong",{children:"Name"})," ","column is independent of row selection: it marks records as checked in a persistent set, never modifies row selection, and never fires row-selection events."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Try this:"})," in ",e.jsx("em",{children:"Hierarchy"})," mode, check a parent - all descendants cascade. Navigate to another page and back; the state persists. Compare with ",e.jsx("em",{children:"Self"}),", where only the targeted row toggles."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Delete checked:"})," click ",e.jsx("em",{children:"Delete"})," in the toolbar with records checked. The checked records and all their descendants are removed, even when they are on other pages. Row selection is ignored while records are checked."]}),e.jsx("div",{role:"group","aria-label":"Hierarchy checkbox mode",style:{display:"flex",gap:"8px"},children:C.map(r=>e.jsx("button",{type:"button","aria-pressed":a===r.value,onClick:()=>m(r.value),style:{padding:"6px 14px",cursor:"pointer",border:"1px solid #3f51b5",borderRadius:"4px",background:a===r.value?"#3f51b5":"#fff",color:a===r.value?"#fff":"#3f51b5"},children:r.label},r.value))}),e.jsxs("p",{children:["Current mode: ",e.jsx("strong",{children:a})]}),e.jsx(g,{ref:h,dataSource:u,rowHeight:50,isTreeMode:!0,treeColumnIndex:1,treeDataChildrenField:"children",treeHierarchyCheckboxMode:a,height:"400px",style:{marginTop:"8px"},filterSettings:{enabled:!0},pageSettings:{enabled:!0,pageSize:8,pageCount:3},editSettings:{allowDelete:!0,confirmOnDelete:!0},toolbar:["Delete"],modules:{TreeDataModule:b,PagerModule:k,FilterModule:f,EditModule:x,ToolbarModule:v},children:e.jsxs(y,{children:[e.jsx(d,{field:"id",headerText:"ID",width:"80",type:"number"}),e.jsx(d,{field:"name",headerText:"Name",width:"240",showCheckbox:!0}),e.jsx(d,{field:"value",headerText:"Value",width:"100",type:"number"})]})})]})},D={title:"TreeGrid/Hierarchy Checkbox Modes",component:t};var n,o,s,l,c;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`(): React.ReactElement => {
  useGridTheme('material');
  const gridRef: React.RefObject<GridRef<TreeNode>> = useRef<GridRef<TreeNode>>(null);
  // Delete mutates the source collection, so the story works on its own copy of the sample data.
  const [dataSource] = useState<TreeNode[]>(() => JSON.parse(JSON.stringify(hierarchyCheckboxData)) as TreeNode[]);
  const [mode, setMode] = useState<HierarchyMode>('Hierarchy');
  return <div style={{
    padding: '20px'
  }}>\r
            <h1>TreeGrid - Hierarchy Checkbox Modes</h1>\r
            <p>\r
                Use the buttons to switch the <code>treeHierarchyCheckboxMode</code> of\r
                the tree-data grid. The hierarchy checkbox in the <strong>Name</strong>{' '}\r
                column is independent of row selection: it marks records as checked in\r
                a persistent set, never modifies row selection, and never fires\r
                row-selection events.\r
            </p>\r
            <p>\r
                <strong>Try this:</strong> in <em>Hierarchy</em> mode, check a parent -\r
                all descendants cascade. Navigate to another page and back; the state\r
                persists. Compare with <em>Self</em>, where only the targeted row toggles.\r
            </p>\r
            <p>\r
                <strong>Delete checked:</strong> click <em>Delete</em> in the toolbar with\r
                records checked. The checked records and all their descendants are removed,\r
                even when they are on other pages. Row selection is ignored while records are checked.\r
            </p>\r
\r
            <div role="group" aria-label="Hierarchy checkbox mode" style={{
      display: 'flex',
      gap: '8px'
    }}>\r
                {modes.map((item: {
        value: HierarchyMode;
        label: string;
      }) => <button key={item.value} type="button" aria-pressed={mode === item.value} onClick={() => setMode(item.value)} style={{
        padding: '6px 14px',
        cursor: 'pointer',
        border: '1px solid #3f51b5',
        borderRadius: '4px',
        background: mode === item.value ? '#3f51b5' : '#fff',
        color: mode === item.value ? '#fff' : '#3f51b5'
      }}>\r
                        {item.label}\r
                    </button>)}\r
            </div>\r
            <p>Current mode: <strong>{mode}</strong></p>\r
\r
            <Grid ref={gridRef as unknown as React.RefObject<GridRef<unknown>>} dataSource={dataSource as unknown as object[]} rowHeight={50} isTreeMode={true} treeColumnIndex={1} treeDataChildrenField="children" treeHierarchyCheckboxMode={mode} height="400px" style={{
      marginTop: '8px'
    }} filterSettings={{
      enabled: true
    }} pageSettings={{
      enabled: true,
      pageSize: 8,
      pageCount: 3
    }} editSettings={{
      allowDelete: true,
      confirmOnDelete: true
    }} toolbar={['Delete']} modules={{
      TreeDataModule,
      PagerModule,
      FilterModule,
      EditModule,
      ToolbarModule
    }}>\r
                <Columns>\r
                    <Column field="id" headerText="ID" width="80" type="number" />\r
                    <Column field="name" headerText="Name" width="240" showCheckbox />\r
                    <Column field="value" headerText="Value" width="100" type="number" />\r
                </Columns>\r
            </Grid>\r
        </div>;
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source},description:{story:`Story: TreeGrid - Hierarchy Checkbox Modes.\r

Demonstrates, in a single grid whose mode is switched by buttons, the per-column \`showCheckbox\` toggle plus the three\r
\`treeHierarchyCheckboxMode\` values:\r

  - Self              - Only the targeted row toggles.\r
  - Hierarchy         - Cascades to all descendants; ancestors recompute\r
                        (checked / indeterminate / unchecked).\r
  - FilteredHierarchy - Same as Hierarchy, but only descendants present in\r
                        the current view are affected (collapsed or\r
                        filtered-out descendants are skipped).\r

\`treeHierarchyCheckboxMode\` is the convenience top-level prop; you can\r
also pass \`treeDataSettings={{ enabled: true, hierarchyCheckboxMode: '...' }}\`\r
if you already use the consolidated \`treeDataSettings\` object for other\r
options.\r

Persistence: the hierarchy-check state is keyed by identity (\`treeKey\`)\r
and survives paging, sorting, and filtering. Try this: in the Hierarchy\r
tab, check a row, navigate to page 2, then navigate back - the state\r
is preserved.\r

Selection independence: the hierarchy checkbox never modifies the row\r
selection state and never fires row-selection events. Try clicking a\r
hierarchy checkbox and then clicking a regular row - the row selects\r
but does not toggle the hierarchy state.\r

@returns {React.ReactElement} The rendered story panel.`,...(c=(l=t.parameters)==null?void 0:l.docs)==null?void 0:c.description}}};const N=["TreeGridHierarchyCheckbox"];export{t as TreeGridHierarchyCheckbox,N as __namedExportsOrder,D as default};
