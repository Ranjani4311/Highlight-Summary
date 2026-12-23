import{j as a}from"./index-Uoq9UM72.js";import{r as d}from"./index-D5jfS-9e.js";import{j as v,k as R,u as vt,c as te,S as y,l as Ne,Q as Se,i as Rt,m as Le,n as Fe,o as Nt,G as Lt,p as Ft,q as kt,r as It,s as jt,t as z,v as ee,b as Ae,C as mt,w as Wt,x as zt,O as Ot,T as ke,W as Bt,U as qt,y as Ht}from"./useGridTheme-Den6iHOI.js";import"./client-Spw3EFno.js";import{m as Ut,a as Vt,u as Kt,b as Pt,c as Qt,d as $t,e as _t,f as Jt,g as Xt}from"./data-RjCbd5J-.js";import{u as Yt,a as Zt}from"./useEdit-AMhQHUqz.js";import{u as en}from"./useSearch-DuibWElC.js";import{u as tn}from"./useFind-CwhNhzD9.js";import{P as nn,u as an,a as rn,b as on}from"./usePinning-CDoLc7JD.js";import{u as ln}from"./useToolbar-DBSamVQS.js";import{u as sn}from"./usePager-CpvlkNWU.js";import{u as dn}from"./useContextMenu-BonWuQKK.js";const un=[40,80,120,200],cn=o=>{var De,Me,Ee,Ge,ve,Re;const{enableRtl:A,enableRipple:c,localDataCount:s,isTextWrapData:h,isDialogInsideGrid:S,isStrictMode:D,isMultipleChildren:N,enableDarkMode:G=!1,builtInThemes:ne="material",parentContainerHeight:St="87vh",isCustomBinding:O,isLocalDataManager:fe,serverPageSize:ae,defaultOpenGroupExpandKeys:L,isConditionalRowSelection:Te,...e}=o;((Ee=(Me=e.columns)==null?void 0:Me[((De=e.columns)==null?void 0:De.length)-1])==null?void 0:Ee.headerText)==="Command Actions"&&(e.columns[((Ge=e.columns)==null?void 0:Ge.length)-1].getCommandItems=()=>[a.jsx(v,{type:R.Edit},"Edit"),a.jsx(v,{type:R.Delete},"Delete"),a.jsx(v,{type:R.Update},"Update"),a.jsx(v,{type:R.Cancel},"Cancel")]);const C=d.useRef(null),Ce=d.useRef(null),[ye,ft]=d.useState(!0),[F,Ct]=d.useState(!1);vt(ne,e.enableDevMode);const p=d.useMemo(()=>h?Ut(s):Vt(s,e.columns),[s,(ve=e.columns)==null?void 0:ve.length]),be=d.useMemo(()=>fe?new te(p):null,[p,fe]),[yt,wt]=d.useState({result:[],count:0,hasMore:((Re=o.virtualizationSettings)==null?void 0:Re.scrollMode)===y.Infinite}),we=d.useCallback(t=>{if(!t.isComplex)return new Ne(t.field,t.operator,t.value,t.ignoreCase,t.ignoreAccent,t.matchCase);let n=null;const r=t.predicates||[],g=t.condition||"and";for(let m=0;m<r.length;m++){const u=we(t.predicates[m]);n===null?n=u:n=g.toLowerCase()==="or"?n.or(u):n.and(u)}return n||new Ne("","","")},[]),xe=d.useCallback(t=>{var g,m,u,f,M,T,k,B,q,H,U,V,K,P,Q,I,$,j,_,W,J,X,Y;const n=new te(p),r=new Se;if((g=t.where)!=null&&g.length){const i=t.where[0],l=we(i);r.where(l)}if((m=t.search)!=null&&m.length){const{fields:i,value:l}=t.search[0];r.search(l,i)}if((u=t.sort)!=null&&u.length||(f=t.groups)!=null&&f.length&&t.isInitialLoad)if(t.isInitialLoad&&((M=t.groups)!=null&&M.length)){const i=[];for(let l=t.sort.length-1;l>-1;l--)(i==null?void 0:i.find(w=>w.field===t.sort[l].field))||((T=t.groups)!=null&&T.length&&((k=t.groups)!=null&&k.includes(t.sort[l].field))?i.push({field:t.sort[l].field,direction:t.sort[l].direction}):r.sortBy(t.sort[l].field,t.sort[l].direction));i.length&&i.forEach(l=>{r.sortBy(l.field,l.direction)})}else t.sort.forEach(i=>{r.sortBy(i.field,i.direction)});if((B=t.aggregates)!=null&&B.length||(H=(q=C.current)==null?void 0:q.aggregates)!=null&&H.length){const i=(U=t.aggregates)!=null&&U.length?t.aggregates:(V=C.current)==null?void 0:V.aggregates;for(let l=0;l<(i==null?void 0:i.length);l++)if((K=i[l])!=null&&K.columns)for(let b=0;b<((P=i[l])==null?void 0:P.columns.length);b++){const w=i[l].columns[b];if(Array.isArray(w.type))for(let Z=0;Z<w.type.length;Z++)r.aggregate(($=(I=(Q=w.type)==null?void 0:Q[Z])==null?void 0:I.toLowerCase)==null?void 0:$.call(I),w.field);else r.aggregate((_=(j=w.type)==null?void 0:j.toLowerCase)==null?void 0:_.call(j),w.field)}else{const b=i[l];r.aggregate((J=(W=b.type)==null?void 0:W.toLowerCase)==null?void 0:J.call(W),b.field)}}if(t.groups&&((X=t.groups)!=null&&X.length))for(let i=0;i<t.groups.length;i++){const l=t.groups[parseInt(i.toString(),10)];r.group(l)}if(t.take&&t.skip){const i=t.skip/t.take+1,l=t.take;r.page(i,l)}else if(t.skip===0&&t.take)r.page(1,t.take);else if(!Rt(t.skip)&&!t.take&&((Y=o.virtualizationSettings)==null?void 0:Y.scrollMode)===y.Infinite){const i=t.skip/ae+1;r.page(i,ae)}t.requiresCounts&&r.requiresCount(),console.log("onDataRequest => ",t,r),n.executeQuery(r).then(i=>{if(t.requestType==="filterChoiceRequest"){const l={result:Le.distinct(i.result,t.select[0],!0),count:i.count};if(t.distinctCounts){const b=new Se;if(t.distinct){const w=t.distinct[0],Z=we(w);b.where(Z)}t.select&&b.select(t.select),console.log("onDataRequest => ",t,r),n.executeQuery(b).then(w=>{l.distinctCount=Le.distinct(w.result,t.select[0],!0).length,t.dataSource(l)})}else t.dataSource(l)}else wt({...i,hasMore:p.length>(t.skip??0)+i.result.length})})},[]),At=d.useCallback(t=>{setTimeout(()=>{if(console.log("onDataChangeRequest => ",t),Array.isArray(t.data)){t.data.forEach(n=>{const r=p.findIndex(g=>g.id===n.id);r!==-1&&(p[r]={...p[r],...n})}),t.saveDataChanges();return}if(t.action==="Add"&&p.unshift(t.data),t.action==="Edit"){for(let n=0;n<p.length;n++)if(p[n].id===t.data.id){p[n]=t.data;break}}if(t.action==="Delete"){for(let n=0;n<t.data.length;n++)for(let r=0;r<p.length;r++)if(p[r].id===t.data[n].id){p.splice(r,1);break}}t.saveDataChanges()},0)},[]),Tt=d.useMemo(()=>{var g,m;if(!O)return;const t=((g=e==null?void 0:e.aggregates)==null?void 0:g.reduce((u,f)=>{var M;return(M=f.columns)==null||M.forEach(T=>{Array.isArray(T.type)?T.type.forEach(k=>{u.push({type:k.toLowerCase(),field:T.field})}):u.push({type:T.type.toLowerCase(),field:T.field})}),u},[]))??[],n=((m=e==null?void 0:e.columns)==null?void 0:m.reduce((u,f)=>(f.groupCaptionAggregateType&&u.push(...Array.isArray(f.groupCaptionAggregateType)?f.groupCaptionAggregateType.map(M=>({type:M.toLowerCase(),field:f.field})):[{type:f.groupCaptionAggregateType.toLowerCase(),field:f.field}]),u),[]))??[],r=t==null?void 0:t.concat(n);return r!=null&&r.length?r:void 0},[O,e==null?void 0:e.aggregates,e==null?void 0:e.columns,F]);d.useEffect(()=>{var t,n,r,g,m,u,f,M,T,k,B,q,H,U,V,K,P,Q,I,$,j,_;O&&F&&xe({skip:((t=e==null?void 0:e.pageSettings)==null?void 0:t.currentPage)*((n=e==null?void 0:e.pageSettings)==null?void 0:n.pageSize)||0,...((r=e.virtualizationSettings)==null?void 0:r.scrollMode)!==y.Infinite||(g=e.pageSettings)!=null&&g.estimatedTotalRecordsCount||((m=e.pageSettings)==null?void 0:m.pageSizeControlledBy)==="client"?{take:ae??((u=e==null?void 0:e.pageSettings)==null?void 0:u.pageSize)??(((f=e.virtualizationSettings)==null?void 0:f.scrollMode)===y.Auto||!((M=e.virtualizationSettings)!=null&&M.scrollMode)?12:50)}:{take:ae},groups:(T=e==null?void 0:e.groupSettings)!=null&&T.enabled?(k=e==null?void 0:e.groupSettings)==null?void 0:k.columns:[],where:[],search:[],sort:(B=e==null?void 0:e.sortSettings)!=null&&B.enabled&&((H=(q=e==null?void 0:e.sortSettings)==null?void 0:q.columns)!=null&&H.length)&&(!((U=e==null?void 0:e.groupSettings)!=null&&U.enabled)||!((V=e==null?void 0:e.groupSettings)!=null&&V.columns))?(K=e==null?void 0:e.sortSettings)==null?void 0:K.columns:(((P=e==null?void 0:e.sortSettings)==null?void 0:P.columns)??[]).concat((Q=e==null?void 0:e.groupSettings)!=null&&Q.enabled&&((I=e==null?void 0:e.groupSettings)!=null&&I.columns)?(j=($=e==null?void 0:e.groupSettings)==null?void 0:$.columns)==null?void 0:j.map(W=>{var J,X,Y;return{field:W,direction:((Y=(X=(J=e==null?void 0:e.sortSettings)==null?void 0:J.columns)==null?void 0:X.find(i=>i.field===W))==null?void 0:Y.direction)??"Ascending"}}):[]),aggregates:Tt??[],...((_=e.virtualizationSettings)==null?void 0:_.scrollMode)!==y.Infinite?{requiresCounts:!0}:{},isInitialLoad:!0})},[F]),d.useEffect(()=>{G?document.body.classList.add("dark","sf-dark-mode"):document.body.classList.remove("dark","sf-dark-mode")},[G]);const bt=d.useCallback(t=>t.id%2===0||t.EmployeeID%2===0||t.RecordId%2===0?{selectable:!1}:!0,[Te]),xt=d.useCallback(t=>{var n;return(n=L.includes)==null?void 0:n.call(L,t==null?void 0:t.groupKey)},[L]),Dt=d.useCallback(t=>{console.error("Grid Error: ",t)},[e==null?void 0:e.onError]),Mt=d.useCallback(t=>un[t.rowIndex%4],[e==null?void 0:e.getRowHeight]),Et=d.useMemo(()=>e.children?void 0:e.columns,[e==null?void 0:e.columns,e==null?void 0:e.children]),Gt=d.useMemo(()=>e.children?void 0:e.aggregates,[e==null?void 0:e.aggregates,e==null?void 0:e.children]),re=()=>{var t;return a.jsxs(a.Fragment,{children:[a.jsxs("button",{onClick:()=>{var n,r;F&&window.localStorage.removeItem((r=(n=C==null?void 0:C.current)==null?void 0:n.getDataModule())==null?void 0:r.dataManager.guidId),Ct(!F)},children:[F?"Destroy":"Render"," Data Grid"]}),s&&!h&&a.jsxs("button",{onClick:()=>ft(!ye),children:[ye?"Uniform":"Non Uniform"," Row Height Applied"]}),(t=e==null?void 0:e.groupSettings)!=null&&t.enabled?a.jsxs(a.Fragment,{children:[a.jsx("button",{onClick:()=>{var n,r,g;(g=(n=C.current)==null?void 0:n.groupColumn)==null||g.call(n,(r=e==null?void 0:e.groupSettings)==null?void 0:r.columns,!0)},children:"Reset Grouped Columns to Default"}),a.jsx("button",{onClick:()=>{var n,r,g,m,u;(u=(n=C.current)==null?void 0:n.ungroupColumn)==null||u.call(n,[(m=(g=(r=C.current)==null?void 0:r.groupSettings)==null?void 0:g.columns)==null?void 0:m[0]])},children:"Un Group First Grouped Column"}),a.jsx("button",{onClick:()=>{var n,r;(r=(n=C.current)==null?void 0:n.expandAll)==null||r.call(n)},children:"Expand All"}),a.jsx("button",{onClick:()=>{var n,r;(r=(n=C.current)==null?void 0:n.collapseAll)==null||r.call(n)},children:"Collapse All"}),a.jsx("button",{onClick:()=>{var n,r;(r=(n=C.current)==null?void 0:n.clearGrouping)==null||r.call(n)},children:"Clear Grouping"})]}):null,a.jsx("br",{}),a.jsx("br",{}),F&&a.jsx(Nt,{dir:A?"rtl":"ltr",ripple:c,locale:e.locale,children:a.jsx(Lt,{ref:C,dataSource:O?yt:fe&&be?be:s?p:[],onDataRequest:O?xe:void 0,onDataChangeRequest:O?At:void 0,shouldExpandGroup:L!=null&&L.length?xt:void 0,onError:Dt,...e,isRowSelectable:Te?bt:void 0,columns:Et,aggregates:Gt,getRowHeight:ye?null:Mt,children:N?d.useMemo(()=>e.children.props.children,[e==null?void 0:e.children]):e.children})}),a.jsx("br",{}),a.jsx("button",{onClick:()=>{console.log(C)},children:"dummy navigation checking button with get GridRef"})]})};return a.jsx("div",{ref:Ce,style:{height:St,isolation:"isolate"},className:G?"dark sf-dark-mode":"",children:D?a.jsx(d.StrictMode,{children:S?a.jsx(Fe,{open:!0,fullScreen:!0,target:Ce.current,children:re()}):re()}):S?a.jsx(Fe,{open:!0,fullScreen:!0,target:Ce.current,children:re()}):re()})},ht={ClipboardModule:$t,FilterModule:Zt,EditModule:Yt,PagerModule:sn,GroupModule:Qt,ToolbarModule:ln,ContextMenuModule:dn,ColumnChooserModule:on,SearchModule:en,CommandColumnModule:Pt,AggregateModule:Ft,AutoFillModule:Kt,ResizeModule:rn,AutoFitModule:an,PinningModule:nn},Mn={title:"Grid/VirtualGridBase",component:cn,parameters:{layout:"fullscreen",docs:{description:{component:"A fully configurable Grid component with performance comparison capabilities."}}},argTypes:{localDataCount:{control:"select",options:["0","100","1000","10000","100000"],description:"Grid Local DataSource Count"},builtInThemes:{control:"select",options:["bootstrap","tailwind","material"],description:"Grid Built-in Themes"}}},E=_t(100,!1),gn=[{columns:Jt(E.length)}];E.unshift({type:z.Checkbox,width:50,allowFilter:!1});E.push({headerText:"Command Actions",width:200,getCommandItems:()=>[a.jsx(v,{type:R.Edit},"Edit"),a.jsx(v,{type:R.Delete},"Delete"),a.jsx(v,{type:R.Update},"Update"),a.jsx(v,{type:R.Cancel},"Cancel")]});const x=(o={})=>({modules:ht,...o}),oe={args:x({localDataCount:1e5,columns:(()=>{let o=[...E];return o.unshift({type:z.SingleGroup}),o=o.map(A=>({...A,...A.field==="sales"?{groupCaptionAggregateType:ee.Min}:{}})),o})(),aggregates:gn,groupSettings:{enabled:!1,columns:["category","product","region"],showDropArea:!0,type:zt.SingleColumn,defaultExpanded:!0},onGroupStart:()=>{console.log("onGroupStart Started")},onGroup:o=>{console.log("Group action: ",o)},onSortStart:()=>{console.log("Sort Started")},onSort:o=>{console.log("Sort action: ",o)},defaultOpenGroupExpandKeys:["Camera","Camera-South America","Gaming Chair","Gaming Chair-South Asia","Tires","Tires-East Asia","Air Conditioner","Air Conditioner-North Africa","Game Controller","Game Controller-South Asia","Mouse","Mouse-South America","Accessories","Accessories-Camera","Accessories-Camera-South America","Construction","Construction-Gaming Chair","Construction-Gaming Chair-South Asia","Energy","Energy-Tires","Energy-Tires-East Asia","Healthcare","Healthcare-Air Conditioner","Healthcare-Air Conditioner-North Africa","Logistics","Logistics-Game Controller","Logistics-Game Controller-South Asia","Peripherals","Peripherals-Mouse","Peripherals-Mouse-South America"],contextMenuSettings:{enabled:!0},pinningSettings:{enabled:!0,type:Wt.Both,allowTopPin:!0,allowBottomPin:!0},virtualizationSettings:{scrollMode:y.Virtual,enableCache:!1},editSettings:{allowEdit:!0,allowAdd:!0,allowDelete:!0,mode:"Normal"},toolbar:["Add","Edit","Delete","Update","Cancel","Search"],searchSettings:{enabled:!0},sortSettings:{enabled:!0},filterSettings:{enabled:!0,type:"Excel",enableFilterBarOperator:!0},pageSettings:{enabled:!0,pageSize:1e5},height:"100%",onRowSelect:o=>{console.log("Row Selected: ",o)}})},ie={args:x({localDataCount:2e6,isConditionalRowSelection:!0,columns:E.slice(0,11),editSettings:{allowEdit:!0,allowAdd:!0,allowDelete:!0,mode:"Normal"},toolbar:["Add","Edit","Delete","Update","Cancel","Search"],searchSettings:{enabled:!0},sortSettings:{enabled:!0},filterSettings:{enabled:!0,enableFilterBarOperator:!0},pageSettings:{enabled:!0,pageSize:2e6},height:"100%"})},le={args:x({dataSource:new te({url:"https://ej2services.syncfusion.com/js/development/api/UrlDataSource",adaptor:new qt}),query:new Se().addParams("dataCount","100000"),toolbar:["Search"],isConditionalRowSelection:!0,groupSettings:{enabled:!1,showDropArea:!0,type:"GroupRows",defaultExpanded:!0,columns:["Designation","Employees"]},onGroup:o=>{console.log("Group action: ",o)},defaultOpenGroupExpandKeys:["CFO","CFO-Kathryn Fuller","Designer","Designer-Kathryn Fuller","Developer","Developer-Kathryn Fuller","Project Lead","Project Lead-Kathryn Fuller","System Analyst","System Analyst-Kathryn Fuller"],columns:[{type:z.Checkbox,width:50,allowFilter:!1},{field:"EmployeeID",visible:!0,headerText:"Employee ID",isPrimaryKey:!0,width:"150"},{field:"Employees",headerText:"Employee Name",width:"230",clipMode:"EllipsisWithTooltip"},{field:"Designation",headerText:"Designation",width:"170",clipMode:"EllipsisWithTooltip"},{field:"Mail",headerText:"Mail",width:"230"},{field:"Location",headerText:"Location",width:"140"},{field:"Status",headerText:"Status",width:"130"},{field:"Trustworthiness",headerText:"Trustworthiness",width:"160"},{field:"Rating",headerText:"Rating",width:"220"},{field:"Software",headerText:"Software Proficiency",width:"180",format:"C2"},{field:"CurrentSalary",headerText:"Current Salary",width:"200",format:"C2"},{field:"Address",headerText:"Address",width:"240",clipMode:"EllipsisWithTooltip"}],searchSettings:{enabled:!0},sortSettings:{enabled:!0},filterSettings:{enabled:!0,type:"Excel"},pageSettings:{pageSize:50},virtualizationSettings:{enableCache:!1,scrollMode:y.Virtual},height:"100%"})},se={args:x({dataSource:new te({url:"https://ej2services.syncfusion.com/react/development/api/GridWebAPIService",adaptor:new Ht}),columns:[{type:z.Checkbox,width:50,allowFilter:!1},{field:"OrderID",headerText:"OrderID",isPrimaryKey:!0,width:"130",allowSearch:!1},{field:"CustomerID",headerText:"CustomerID",width:"230",clipMode:"EllipsisWithTooltip"},{field:"ShipCity",headerText:"ShipCity",width:"230"},{field:"EmployeeID",headerText:"EmployeeID",width:"130",clipMode:"EllipsisWithTooltip",allowSearch:!1},{field:"EmployeeName",headerText:"EmployeeName",width:"230",clipMode:"EllipsisWithTooltip",allowSearch:!1,allowFilter:!1,allowSort:!1},{field:"Designation",headerText:"Designation",width:"230",clipMode:"EllipsisWithTooltip",allowSearch:!1,allowFilter:!1,allowSort:!1},{field:"CurrentSalary",headerText:"CurrentSalary",width:"130",clipMode:"EllipsisWithTooltip",allowSearch:!1,allowFilter:!1,allowSort:!1}],isConditionalRowSelection:!0,sortSettings:{enabled:!0},filterSettings:{enabled:!0},virtualizationSettings:{scrollMode:y.Virtual},height:"100%",query:new Se().addParams("serverpagesize","50")})},de={args:x({dataSource:Xt,children:a.jsxs(mt,{children:[a.jsx(Ae,{headerText:"Employee Image",width:"180",textAlign:ke.Center,field:"EmployeeID"}),a.jsx(Ae,{headerText:"Employee Details",width:"300",textAlign:ke.Left,field:"FirstName"})]}),className:"row-template",toolbar:["Search"],selectionSettings:{mode:"Single"},searchSettings:{enabled:!0},sortSettings:{enabled:!0},filterSettings:{enabled:!0},height:"100%",rowTemplate:o=>{const A=`https://npmci-react.syncfusion.com/development-react-ui/images/grid/${o.EmployeeID}.png`;return a.jsxs("tr",{className:"templateRow",children:[a.jsx("td",{className:"photo",children:a.jsx("img",{src:A,alt:o.EmployeeID.toString()})}),a.jsx("td",{className:"details",children:a.jsxs("table",{className:"CardTable",cellPadding:3,cellSpacing:2,children:[a.jsxs("colgroup",{children:[a.jsx("col",{style:{width:"30%"}}),a.jsx("col",{style:{width:"10%"}})]}),a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{className:"CardHeader",children:"First Name"}),a.jsx("td",{children:":"}),a.jsx("td",{children:o.FirstName})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"CardHeader",children:"Last Name"}),a.jsx("td",{children:":"}),a.jsx("td",{children:o.LastName})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"CardHeader",children:"Title"}),a.jsx("td",{children:":"}),a.jsx("td",{children:o.Title})]})]})]})})]})}})},pn=[{field:"id"},{field:"username",width:150},{field:"age",width:80,type:"number"},{field:"bio",width:400}],ue={args:x({localDataCount:1e5,isTextWrapData:!0,columns:pn,height:400,textWrapSettings:{enabled:!0,wrapMode:Bt.Both}})},ce={args:x({localDataCount:1e3,columns:(()=>{let o=[...E.slice(0,11)];return o.unshift({type:z.SingleGroup,format:"C2"}),o=o.map(A=>({...A,...A.field==="sales"?{groupCaptionAggregateType:[ee.Min,ee.Max],valueAccessor:c=>{var s,h,S;return((s=c.column)!=null&&s.groupCaptionAggregateType&&((h=c.data)!=null&&h.key)?"Min & Max: ":"")+((S=c.data)==null?void 0:S[c.field])},template:c=>{var s,h,S,D,N,G;return(s=c.column)!=null&&s.groupCaptionAggregateType&&((h=c.data)!=null&&h.key)?`Min & Max: ${(D=c.data)==null?void 0:D[(S=c.column)==null?void 0:S.field]}`:((G=c.data)==null?void 0:G[(N=c.column)==null?void 0:N.field])??""},width:280,format:"C2"}:{}})),o})(),children:(()=>{let o=[...E.slice(0,11)];o.unshift({type:z.SingleGroup,format:"C2"}),o=o.map(c=>({...c,...c.field==="sales"?{groupCaptionAggregateType:[ee.Min,ee.Max],valueAccessor:s=>{var h,S,D;return((h=s.column)!=null&&h.groupCaptionAggregateType&&((S=s.data)!=null&&S.key)?"Min & Max: ":"")+((D=s.data)==null?void 0:D[s.field])},template:s=>{var h,S,D,N,G,ne;return(h=s.column)!=null&&h.groupCaptionAggregateType&&((S=s.data)!=null&&S.key)?`Min & Max: ${(N=s.data)==null?void 0:N[(D=s.column)==null?void 0:D.field]}`:((ne=s.data)==null?void 0:ne[(G=s.column)==null?void 0:G.field])??""},width:280,format:"C2"}:{}}));const A=o.map(c=>a.jsx(Ae,{...c}));return a.jsx(mt,{children:A})})(),gridLines:jt.Default,rowNumberSettings:{enabled:!0},onDataLoadStart:o=>{console.log("onDataLoadStart: ",o)},onGroupStart:()=>{console.log("onGroupStart Started")},onGroup:o=>{console.log("Group action: ",o)},onSortStart:()=>{console.log("Sort Started")},onSort:o=>{console.log("Sort action: ",o)},clipMode:It.EllipsisWithTooltip,groupSettings:{enabled:!0,columns:["category","product","region"],defaultExpanded:!0,showDropArea:!0,type:"SingleColumn",captionFormat:"verbose",groupSummaryPosition:kt.Top},sortSettings:{enabled:!0,columns:[{field:"product",direction:"Descending"}]},isCustomBinding:!0,pageSettings:{enabled:!0,pageSize:2},virtualizationSettings:{scrollMode:y.Virtual},defaultOpenGroupExpandKeys:["Camera","Camera-South America","Medical Scanner","Medical Scanner-East Asia","Gaming Chair","Gaming Chair-South Asia","Laptop","Laptop-North America","Tires","Tires-East Asia","Scanner","Scanner-Western Europe","Air Conditioner","Air Conditioner-North Africa","E-learning Tablet","E-learning Tablet-Nordics","Game Controller","Game Controller-South Asia","Whiteboard","Whiteboard-Middle East","Mouse","Mouse-South America","Microwave","Microwave-Sub-Saharan Africa","Accessories","Accessories-Camera","Accessories-Camera-South America","Agriculture","Agriculture-Medical Scanner","Agriculture-Medical Scanner-East Asia","Construction","Construction-Gaming Chair","Construction-Gaming Chair-South Asia","Electronics","Electronics-Laptop","Electronics-Laptop-North America","Energy","Energy-Tires","Energy-Tires-East Asia","Furniture","Furniture-Scanner","Furniture-Scanner-Western Europe","Healthcare","Healthcare-Air Conditioner","Healthcare-Air Conditioner-North Africa","Insurance","Insurance-E-learning Tablet","Insurance-E-learning Tablet-Nordics","Logistics","Logistics-Game Controller","Logistics-Game Controller-South Asia","Networking","Networking-Whiteboard","Networking-Whiteboard-Middle East","Peripherals","Peripherals-Mouse","Peripherals-Mouse-South America","Retail","Retail-Microwave","Retail-Microwave-Sub-Saharan Africa"],editSettings:{allowEdit:!0,allowAdd:!0,allowDelete:!0,mode:"Normal"},toolbar:["Add","Edit","Delete","Update","Cancel","Search"],searchSettings:{enabled:!0},filterSettings:{enabled:!0,enableFilterBarOperator:!0,type:"Excel"},height:"100%"})},ge={args:x({dataSource:new te({url:"https://ej2services.syncfusion.com/react/development/odata/GridInfiniteODataV4",adaptor:new Ot}),columns:[{type:z.Checkbox,width:50,allowFilter:!1},{field:"RecordId",headerText:"Record ID",isPrimaryKey:!0},{field:"AssetGroup",headerText:"Asset Group"},{field:"HourlyCost",headerText:"Hourly Cost"},{field:"EstimatedHours",headerText:"Estimated Hours"},{field:"MaintenanceCost",headerText:"Maintenance Cost"},{field:"RequestedDate",headerText:"Requested Date"},{field:"PlannedDate",headerText:"Planned Date"},{field:"CompletionDate",headerText:"Completion Date"},{field:"Status",headerText:"Status"},{field:"RequestOrigin.Division",headerText:"Request Division"}],isConditionalRowSelection:!0,virtualizationSettings:{scrollMode:y.Infinite,enableCache:!0},sortSettings:{enabled:!0},filterSettings:{enabled:!0,type:"Excel",mode:"OnEnter"},onFilterStart:()=>{console.log("Filter Started")},onFilter:o=>{console.log("Filter action: ",o)},pageSettings:{enabled:!0},searchSettings:{enabled:!0},toolbar:["Search"],height:"100%"})},pe={args:x({serverPageSize:50,localDataCount:5e3,columns:E.slice(1,11),isCustomBinding:!0,virtualizationSettings:{scrollMode:y.Infinite},sortSettings:{enabled:!0},resizeSettings:{enabled:!0},filterSettings:{enabled:!0,enableFilterBarOperator:!0},searchSettings:{enabled:!0},editSettings:{allowEdit:!0,allowAdd:!0,allowDelete:!0,mode:"Normal"},toolbar:["Search","Add","Edit","Delete","Update","Cancel"],pageSettings:{enabled:!1,pageSize:50},height:"100%"})},me={args:x({serverPageSize:50,localDataCount:5e3,columns:E.slice(0,11),isCustomBinding:!0,virtualizationSettings:{scrollMode:y.Virtual},isConditionalRowSelection:!0,sortSettings:{enabled:!0},filterSettings:{enabled:!0,enableFilterBarOperator:!0},searchSettings:{enabled:!0},editSettings:{allowEdit:!0,allowAdd:!0,allowDelete:!0,mode:"Normal"},toolbar:["Search","Add","Edit","Delete","Update","Cancel"],height:"100%"})},he={args:x({localDataCount:1e4,isLocalDataManager:!0,columns:E.slice(1,11),virtualizationSettings:{scrollMode:y.Virtual,enableCache:!1},toolbar:["Find"],findSettings:{currentPageOnly:!1,caseSensitive:!1,searchDetail:!0},modules:{...ht,FindModule:tn},height:550})};var Ie,je,We;oe.parameters={...oe.parameters,docs:{...(Ie=oe.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    localDataCount: 100000,
    columns: (() => {
      let groupingColumns = [...columns];
      groupingColumns.unshift({
        type: ColumnType.SingleGroup
      }); //, headerText: 'Product Group'
      groupingColumns = groupingColumns.map(col => {
        return {
          ...col,
          ...(col.field === 'sales' ? {
            groupCaptionAggregateType: AggregateType.Min
          } : {})
        };
      });
      return groupingColumns;
    })(),
    // for makeData purpose mandatory
    aggregates: aggregates,
    groupSettings: {
      enabled: false,
      columns: ['category', 'product', 'region'],
      // showUngroupButton: false,
      showDropArea: true,
      //type: 'groupRows',
      type: GroupType.SingleColumn,
      defaultExpanded: true
      // type: 'multipleColumns',
      // defaultExpanded: true,
    },
    onGroupStart: () => {
      console.log('onGroupStart Started');
    },
    onGroup: (args: OnGroupArgs) => {
      console.log('Group action: ', args);
    },
    onSortStart: () => {
      console.log('Sort Started');
    },
    onSort: (args: SortEvent) => {
      console.log('Sort action: ', args);
    },
    // defaultOpenGroupExpandKeys: [],
    defaultOpenGroupExpandKeys: ['Camera', 'Camera-South America',
    // 'Medical Scanner', 'Medical Scanner-East Asia',
    'Gaming Chair', 'Gaming Chair-South Asia',
    // 'Laptop', 'Laptop-North America',
    'Tires', 'Tires-East Asia',
    // 'Scanner', 'Scanner-Western Europe',
    'Air Conditioner', 'Air Conditioner-North Africa',
    // 'E-learning Tablet', 'E-learning Tablet-Nordics',
    'Game Controller', 'Game Controller-South Asia',
    // 'Whiteboard', 'Whiteboard-Middle East',
    'Mouse', 'Mouse-South America',
    // 'Microwave', 'Microwave-Sub-Saharan Africa',
    'Accessories', 'Accessories-Camera', 'Accessories-Camera-South America',
    // 'Agriculture', 'Agriculture-Medical Scanner', 'Agriculture-Medical Scanner-East Asia',
    'Construction', 'Construction-Gaming Chair', 'Construction-Gaming Chair-South Asia',
    // 'Electronics', 'Electronics-Laptop', 'Electronics-Laptop-North America',
    'Energy', 'Energy-Tires', 'Energy-Tires-East Asia',
    // 'Furniture', 'Furniture-Scanner',  'Furniture-Scanner-Western Europe',
    'Healthcare', 'Healthcare-Air Conditioner', 'Healthcare-Air Conditioner-North Africa',
    // 'Insurance', 'Insurance-E-learning Tablet', 'Insurance-E-learning Tablet-Nordics',
    'Logistics', 'Logistics-Game Controller', 'Logistics-Game Controller-South Asia',
    // 'Networking', 'Networking-Whiteboard', 'Networking-Whiteboard-Middle East',
    'Peripherals', 'Peripherals-Mouse', 'Peripherals-Mouse-South America'
    // 'Retail', 'Retail-Microwave', 'Retail-Microwave-Sub-Saharan Africa',
    ],
    contextMenuSettings: {
      enabled: true
    },
    pinningSettings: {
      enabled: true,
      type: PinScope.Both,
      allowTopPin: true,
      allowBottomPin: true
    },
    // isConditionalRowSelection: true,
    // isMultipleChildren: true,
    // children: (
    //     <>
    //         <Columns>
    //             {columns.map((col, index) => (
    //                 <Column key={index} {...col} />
    //             ))}
    //         </Columns>
    //         <Aggregates>{aggregates.map((row) => (
    //             <AggregateRow>{row.columns.map((col) => (
    //                 <AggregateColumn {...col} />
    //             ))}</AggregateRow>
    //         ))}</Aggregates>
    //     </>
    // ),
    // virtualizationSettings: { viewPortBuffer: {rows: 0} },
    virtualizationSettings: {
      scrollMode: ScrollMode.Virtual,
      enableCache: false
    },
    editSettings: {
      allowEdit: true,
      allowAdd: true,
      allowDelete: true,
      mode: 'Normal'
    },
    toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search'],
    searchSettings: {
      enabled: true
    },
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      type: 'Excel',
      enableFilterBarOperator: true
    },
    pageSettings: {
      enabled: true,
      pageSize: 100000
    },
    height: '100%',
    onRowSelect: args => {
      console.log('Row Selected: ', args);
    }
  })
}`,...(We=(je=oe.parameters)==null?void 0:je.docs)==null?void 0:We.source}}};var ze,Oe,Be;ie.parameters={...ie.parameters,docs:{...(ze=ie.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    localDataCount: 2000000,
    isConditionalRowSelection: true,
    columns: columns.slice(0, 11),
    // for makeData purpose mandatory
    editSettings: {
      allowEdit: true,
      allowAdd: true,
      allowDelete: true,
      mode: 'Normal'
    },
    toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search'],
    searchSettings: {
      enabled: true
    },
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      enableFilterBarOperator: true
    },
    pageSettings: {
      enabled: true,
      pageSize: 2000000
    },
    height: '100%'
  })
}`,...(Be=(Oe=ie.parameters)==null?void 0:Oe.docs)==null?void 0:Be.source}}};var qe,He,Ue;le.parameters={...le.parameters,docs:{...(qe=le.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    dataSource: new DataManager({
      // url: 'http://localhost:62869/api/UrlDataSource',
      // url: 'https://services.syncfusion.com/react/production/api/UrlDataSource',
      url: 'https://ej2services.syncfusion.com/js/development/api/UrlDataSource',
      adaptor: new UrlAdaptor()
    }),
    query: new Query().addParams('dataCount', '100000'),
    //.addParams('serverpagesize', '50')
    toolbar: ['Search'],
    isConditionalRowSelection: true,
    groupSettings: {
      enabled: false,
      showDropArea: true,
      type: 'GroupRows',
      defaultExpanded: true,
      // columns: ['Employees'],
      columns: ['Designation', 'Employees']
      // columns: ['EmployeeID']
    },
    onGroup: (args: OnGroupArgs) => {
      console.log('Group action: ', args);
    },
    // defaultOpenGroupExpandKeys: ['10051'],
    defaultOpenGroupExpandKeys: ['CFO', 'CFO-Kathryn Fuller', 'Designer', 'Designer-Kathryn Fuller',
    // 'Manager', 'Manager-Kathryn Fuller',
    'Developer', 'Developer-Kathryn Fuller', 'Project Lead', 'Project Lead-Kathryn Fuller', 'System Analyst', 'System Analyst-Kathryn Fuller'],
    // children: (<><Columns>
    //     <Column field='EmployeeID' visible={true} headerText='Employee ID' isPrimaryKey={true} width='130'></Column>
    //     <Column field='Employees' headerText='Employee Name' width='230' clipMode='EllipsisWithTooltip' />
    //     <Column field='Designation' headerText='Designation' width='170' clipMode='EllipsisWithTooltip' />
    //     <Column field='Mail' headerText='Mail' width='230'></Column>
    //     <Column field='Location' headerText='Location' width='140'></Column>
    //     <Column field='Status' headerText='Status' width='130'></Column>
    //     <Column field='Trustworthiness' headerText='Trustworthiness' width='160'></Column>
    //     <Column field='Rating' headerText='Rating' width='220' />
    //     <Column field='Software' headerText='Software Proficiency' width='180' format='C2' />
    //     <Column field='CurrentSalary' headerText='Current Salary' width='160' format='C2'></Column>
    //     <Column field='Address' headerText='Address' width='240' clipMode="EllipsisWithTooltip" ></Column>
    // </Columns>
    // <Aggregates>
    //     <AggregateRow>
    //         <AggregateColumn field='EmployeeID' type='Count' format='Employee Count: {Count}' />
    //         <AggregateColumn field='CurrentSalary' type='Sum' format='Total Salary: {Sum:C2}' />
    //     </AggregateRow>
    // </Aggregates>
    // </>),

    columns: [{
      type: ColumnType.Checkbox,
      width: 50,
      allowFilter: false
    }, {
      field: 'EmployeeID',
      visible: true,
      headerText: 'Employee ID',
      isPrimaryKey: true,
      width: '150'
    }, {
      field: 'Employees',
      headerText: 'Employee Name',
      width: '230',
      clipMode: 'EllipsisWithTooltip'
    }, {
      field: 'Designation',
      headerText: 'Designation',
      width: '170',
      clipMode: 'EllipsisWithTooltip'
    }, {
      field: 'Mail',
      headerText: 'Mail',
      width: '230'
    }, {
      field: 'Location',
      headerText: 'Location',
      width: '140'
    }, {
      field: 'Status',
      headerText: 'Status',
      width: '130'
    }, {
      field: 'Trustworthiness',
      headerText: 'Trustworthiness',
      width: '160'
    }, {
      field: 'Rating',
      headerText: 'Rating',
      width: '220'
    }, {
      field: 'Software',
      headerText: 'Software Proficiency',
      width: '180',
      format: 'C2'
    }, {
      field: 'CurrentSalary',
      headerText: 'Current Salary',
      width: '200',
      format: 'C2'
    }, {
      field: 'Address',
      headerText: 'Address',
      width: '240',
      clipMode: "EllipsisWithTooltip"
    }],
    // aggregates: [{ columns: [
    //     { field: 'EmployeeID', type: 'Count', footerTemplate: (args) => \`Employee Count: \${args.Count}\` },
    //     { field: 'CurrentSalary', type: 'Sum', format: 'C2', footerTemplate: (args) => \`Total Salary: \${args.Sum}\` }
    // ] }],
    //   selectionSettings: { mode: 'Single' },
    searchSettings: {
      enabled: true
    },
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      type: 'Excel'
    },
    pageSettings: {
      //enabled: true, 
      pageSize: 50
    },
    virtualizationSettings: {
      enableCache: false,
      scrollMode: ScrollMode.Virtual
    },
    height: '100%'
  })
}`,...(Ue=(He=le.parameters)==null?void 0:He.docs)==null?void 0:Ue.source}}};var Ve,Ke,Pe;se.parameters={...se.parameters,docs:{...(Ve=se.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    dataSource: new DataManager({
      url: 'https://ej2services.syncfusion.com/react/development/api/GridWebAPIService',
      adaptor: new WebApiAdaptor()
    }),
    columns: [{
      type: ColumnType.Checkbox,
      width: 50,
      allowFilter: false
    }, {
      field: 'OrderID',
      headerText: 'OrderID',
      isPrimaryKey: true,
      width: '130',
      allowSearch: false
    }, {
      field: 'CustomerID',
      headerText: 'CustomerID',
      width: '230',
      clipMode: 'EllipsisWithTooltip'
    }, {
      field: 'ShipCity',
      headerText: 'ShipCity',
      width: '230'
    }, {
      field: 'EmployeeID',
      headerText: 'EmployeeID',
      width: '130',
      clipMode: 'EllipsisWithTooltip',
      allowSearch: false
    }, {
      field: 'EmployeeName',
      headerText: 'EmployeeName',
      width: '230',
      clipMode: 'EllipsisWithTooltip',
      allowSearch: false,
      allowFilter: false,
      allowSort: false
    }, {
      field: 'Designation',
      headerText: 'Designation',
      width: '230',
      clipMode: 'EllipsisWithTooltip',
      allowSearch: false,
      allowFilter: false,
      allowSort: false
    }, {
      field: 'CurrentSalary',
      headerText: 'CurrentSalary',
      width: '130',
      clipMode: 'EllipsisWithTooltip',
      allowSearch: false,
      allowFilter: false,
      allowSort: false
    }],
    // selectionSettings: { mode: 'Single' },
    isConditionalRowSelection: true,
    // toolbar: ['Search'],
    // searchSettings: { enabled: true }, //service not handled search substring with or condition only handled and multiple filter.
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true
    },
    virtualizationSettings: {
      scrollMode: ScrollMode.Virtual
    },
    height: '100%',
    query: new Query().addParams('serverpagesize', '50')
  })
}`,...(Pe=(Ke=se.parameters)==null?void 0:Ke.docs)==null?void 0:Pe.source}}};var Qe,$e,_e;de.parameters={...de.parameters,docs:{...(Qe=de.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    dataSource: employeeData,
    children: <Columns>\r
            <Column headerText='Employee Image' width='180' textAlign={TextAlign.Center} field='EmployeeID' />\r
            <Column headerText='Employee Details' width='300' textAlign={TextAlign.Left} field='FirstName' />\r
        </Columns>,
    className: 'row-template',
    toolbar: ['Search'],
    selectionSettings: {
      mode: 'Single'
    },
    searchSettings: {
      enabled: true
    },
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true
    },
    // virtualizationSettings: { scrollMode: ScrollMode.Virtual }, // server-remote data with dynamic rowheight not supported in competitors as well.
    height: '100%',
    rowTemplate: (props: typeof employeeData[0]) => {
      // Custom row template to display employee image and details.
      const src = \`https://npmci-react.syncfusion.com/development-react-ui/images/grid/\${props['EmployeeID']}.png\`;
      return <tr className="templateRow">\r
                    <td className="photo">\r
                        <img src={src} alt={props['EmployeeID'].toString()} />\r
                    </td>\r
                    <td className="details">\r
                        <table className="CardTable" cellPadding={3} cellSpacing={2}>\r
                            <colgroup>\r
                                <col style={{
                width: "30%"
              }} />\r
                                <col style={{
                width: "10%"
              }} />\r
                            </colgroup>\r
                            <tbody>\r
                                <tr>\r
                                    <td className="CardHeader">First Name</td>\r
                                    <td>:</td>\r
                                    <td>{props.FirstName}</td>\r
                                </tr>\r
                                <tr>\r
                                    <td className="CardHeader">Last Name</td>\r
                                    <td>:</td>\r
                                    <td>{props.LastName}</td>\r
                                </tr>\r
                                <tr>\r
                                    <td className="CardHeader">Title</td>\r
                                    <td>:</td>\r
                                    <td>{props.Title}</td>\r
                                </tr>\r
                            </tbody>\r
                        </table>\r
                    </td>\r
                </tr>;
    }
  })
}`,...(_e=($e=de.parameters)==null?void 0:$e.docs)==null?void 0:_e.source}}};var Je,Xe,Ye;ue.parameters={...ue.parameters,docs:{...(Je=ue.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    localDataCount: 100000,
    isTextWrapData: true,
    columns: muicolumns,
    height: 400,
    textWrapSettings: {
      enabled: true,
      wrapMode: WrapMode.Both
    }
  })
}`,...(Ye=(Xe=ue.parameters)==null?void 0:Xe.docs)==null?void 0:Ye.source}}};var Ze,et,tt;ce.parameters={...ce.parameters,docs:{...(Ze=ce.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    localDataCount: 1000,
    columns: (() => {
      let groupingColumns = [...columns.slice(0, 11)];
      groupingColumns.unshift({
        type: ColumnType.SingleGroup,
        format: 'C2'
        // width: 180
      }); //, headerText: 'Product Group'
      groupingColumns = groupingColumns.map(col => {
        return {
          ...col,
          ...(col.field === 'sales' ? {
            groupCaptionAggregateType: [AggregateType.Min, AggregateType.Max],
            // groupCaptionAggregateType: AggregateType.Min,
            valueAccessor: (props: ValueAccessorProps) => {
              return (props.column?.groupCaptionAggregateType && (props.data as GroupedData)?.key ? 'Min & Max: ' : '') + props.data?.[props.field as string];
            },
            template: (props: ColumnTemplateProps) => {
              if (props.column?.groupCaptionAggregateType && (props.data as GroupedData)?.key) {
                return \`Min & Max: \${props.data?.[props.column?.field as string]}\`;
              } else {
                return props.data?.[props.column?.field as string] ?? '';
              }
            },
            width: 280,
            // type: ColumnType.Number,
            format: 'C2'
          } : {})
        };
      });
      // groupingColumns.unshift({ type: ColumnType.RowNumber, width: 50 });
      return groupingColumns;
      // return [
      //     { field: 'OrderID', headerText: 'Order ID', width: 100 },
      //     { field: 'CustomerID', headerText: 'Customer', width: 120 },
      //     { field: 'ProductName', headerText: 'Product', width: 120 },
      //     { field: 'Region', headerText: 'Region', width: 100 },
      //     { field: 'Country', headerText: 'Country', width: 100 },
      //     { field: 'Quantity', headerText: 'Qty', width: 80, type: 'number' },
      //     { field: 'Revenue', headerText: 'Revenue', width: 100, format: 'C2' },
      //     { field: 'Status', headerText: 'Status', width: 100 }
      // ];
    })(),
    children: (() => {
      let groupingColumns = [...columns.slice(0, 11)];
      groupingColumns.unshift({
        type: ColumnType.SingleGroup,
        format: 'C2'
        // width: 180
      }); //, headerText: 'Product Group'
      groupingColumns = groupingColumns.map(col => {
        return {
          ...col,
          ...(col.field === 'sales' ? {
            groupCaptionAggregateType: [AggregateType.Min, AggregateType.Max],
            // groupCaptionAggregateType: AggregateType.Min,
            valueAccessor: (props: ValueAccessorProps) => {
              return (props.column?.groupCaptionAggregateType && (props.data as GroupedData)?.key ? 'Min & Max: ' : '') + props.data?.[props.field as string];
            },
            template: (props: ColumnTemplateProps) => {
              if (props.column?.groupCaptionAggregateType && (props.data as GroupedData)?.key) {
                return \`Min & Max: \${props.data?.[props.column?.field as string]}\`;
              } else {
                return props.data?.[props.column?.field as string] ?? '';
              }
            },
            width: 280,
            // type: ColumnType.Number,
            format: 'C2'
          } : {})
        };
      });
      const groupingChildren = groupingColumns.map(col => <Column {...col} />);
      return <Columns>\r
                    {groupingChildren}\r
                </Columns>;
    })(),
    // aggregates: [{
    //     columns: [
    //         { field: 'qty', type: AggregateType.Sum, format: 'C0' },
    //         { field: 'price', type: AggregateType.Average, format: 'C2' },
    //         { field: 'sales', type: AggregateType.Sum, format: 'C2' }
    //     ]
    // }],
    gridLines: GridLine.Default,
    rowNumberSettings: {
      enabled: true
    },
    onDataLoadStart: args => {
      console.log('onDataLoadStart: ', args);
    },
    onGroupStart: () => {
      console.log('onGroupStart Started');
    },
    onGroup: (args: OnGroupArgs) => {
      console.log('Group action: ', args);
    },
    onSortStart: () => {
      console.log('Sort Started');
    },
    onSort: (args: SortEvent) => {
      console.log('Sort action: ', args);
    },
    clipMode: ClipMode.EllipsisWithTooltip,
    groupSettings: {
      enabled: true,
      columns: [
      // 'Region'
      'category', 'product', 'region'],
      // showUngroupButton: false,
      defaultExpanded: true,
      //defaultExpanded: false,
      // defaultExpanded: 1,
      showDropArea: true,
      // allowReorder: true,
      type: 'SingleColumn',
      captionFormat: 'verbose',
      groupSummaryPosition: GroupSummaryPosition.Top
      // type: 'multipleColumns',
      // type: 'groupRows',
    },
    sortSettings: {
      enabled: true,
      columns: [{
        field: 'product',
        direction: 'Descending'
      }]
    },
    // selectionSettings: { autoSelectMode: 'Intermediate' },
    isCustomBinding: true,
    pageSettings: {
      enabled: true,
      pageSize: 2
    },
    virtualizationSettings: {
      scrollMode: ScrollMode.Virtual
      // enableCache: false
    },
    defaultOpenGroupExpandKeys: ['Camera', 'Camera-South America', 'Medical Scanner', 'Medical Scanner-East Asia', 'Gaming Chair', 'Gaming Chair-South Asia', 'Laptop', 'Laptop-North America', 'Tires', 'Tires-East Asia', 'Scanner', 'Scanner-Western Europe', 'Air Conditioner', 'Air Conditioner-North Africa', 'E-learning Tablet', 'E-learning Tablet-Nordics', 'Game Controller', 'Game Controller-South Asia', 'Whiteboard', 'Whiteboard-Middle East', 'Mouse', 'Mouse-South America', 'Microwave', 'Microwave-Sub-Saharan Africa', 'Accessories', 'Accessories-Camera', 'Accessories-Camera-South America', 'Agriculture', 'Agriculture-Medical Scanner', 'Agriculture-Medical Scanner-East Asia', 'Construction', 'Construction-Gaming Chair', 'Construction-Gaming Chair-South Asia', 'Electronics', 'Electronics-Laptop', 'Electronics-Laptop-North America', 'Energy', 'Energy-Tires', 'Energy-Tires-East Asia', 'Furniture', 'Furniture-Scanner', 'Furniture-Scanner-Western Europe', 'Healthcare', 'Healthcare-Air Conditioner', 'Healthcare-Air Conditioner-North Africa', 'Insurance', 'Insurance-E-learning Tablet', 'Insurance-E-learning Tablet-Nordics', 'Logistics', 'Logistics-Game Controller', 'Logistics-Game Controller-South Asia', 'Networking', 'Networking-Whiteboard', 'Networking-Whiteboard-Middle East', 'Peripherals', 'Peripherals-Mouse', 'Peripherals-Mouse-South America', 'Retail', 'Retail-Microwave', 'Retail-Microwave-Sub-Saharan Africa'],
    editSettings: {
      allowEdit: true,
      allowAdd: true,
      allowDelete: true,
      mode: 'Normal'
    },
    toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search'],
    searchSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      enableFilterBarOperator: true,
      type: 'Excel'
    },
    height: '100%'
  })
}`,...(tt=(et=ce.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var nt,at,rt;ge.parameters={...ge.parameters,docs:{...(nt=ge.parameters)==null?void 0:nt.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    // localDataCount: 100,
    dataSource: new DataManager({
      // url: 'http://localhost:62869/odata/GridInfiniteODataV4',
      url: 'https://ej2services.syncfusion.com/react/development/odata/GridInfiniteODataV4',
      //?dataCount=200',
      // url: 'https://services.odata.org/V4/Northwind/Northwind.svc/Orders',
      adaptor: new ODataV4Adaptor()
    }),
    // if more columns included search query not working odata with large query 403 forbidden occurs
    columns: [{
      type: ColumnType.Checkbox,
      width: 50,
      allowFilter: false
    }, {
      field: 'RecordId',
      headerText: 'Record ID',
      isPrimaryKey: true
    },
    // { field: 'AssetTag', headerText: 'Asset Tag' },
    {
      field: 'AssetGroup',
      headerText: 'Asset Group'
    },
    // { field: 'FacilitySection', headerText: 'Facility Section' },
    // { field: 'TechnicianNames', headerText: 'Technician Names' },
    // { field: 'SkillTier', headerText: 'Skill Tier' },
    {
      field: 'HourlyCost',
      headerText: 'Hourly Cost'
    }, {
      field: 'EstimatedHours',
      headerText: 'Estimated Hours'
    }, {
      field: 'MaintenanceCost',
      headerText: 'Maintenance Cost'
    }, {
      field: 'RequestedDate',
      headerText: 'Requested Date'
    }, {
      field: 'PlannedDate',
      headerText: 'Planned Date'
    }, {
      field: 'CompletionDate',
      headerText: 'Completion Date'
    },
    // { field: 'SafetyCheckRequired', headerText: 'Safety Check Required' },
    {
      field: 'Status',
      headerText: 'Status'
    }, {
      field: 'RequestOrigin.Division',
      headerText: 'Request Division'
    }
    // { field: 'RequestOrigin.ReferenceCode', headerText: 'Reference Code' }
    ],
    isConditionalRowSelection: true,
    virtualizationSettings: {
      scrollMode: ScrollMode.Infinite,
      enableCache: true
    },
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      type: 'Excel',
      mode: 'OnEnter'
    },
    onFilterStart: () => {
      console.log('Filter Started');
    },
    onFilter: args => {
      console.log('Filter action: ', args);
    },
    pageSettings: {
      enabled: true
    },
    searchSettings: {
      enabled: true
    },
    toolbar: ['Search'],
    // pageSettings: {
    //     enabled: false,
    //     pageSize: 100,
    //     estimatedTotalRecordsCount: 500,
    //     pageSizeControlledBy: 'server'
    // },
    height: '100%'
    // query: new Query().requiresCount()
  })
}`,...(rt=(at=ge.parameters)==null?void 0:at.docs)==null?void 0:rt.source}}};var ot,it,lt;pe.parameters={...pe.parameters,docs:{...(ot=pe.parameters)==null?void 0:ot.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    serverPageSize: 50,
    localDataCount: 5000,
    columns: columns.slice(1, 11),
    isCustomBinding: true,
    virtualizationSettings: {
      scrollMode: ScrollMode.Infinite
      // scrollMode: ScrollMode.Virtual,
      // enableCache: false
    },
    sortSettings: {
      enabled: true
    },
    resizeSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      enableFilterBarOperator: true
    },
    searchSettings: {
      enabled: true
    },
    editSettings: {
      allowEdit: true,
      allowAdd: true,
      allowDelete: true,
      mode: 'Normal'
    },
    toolbar: ['Search', 'Add', 'Edit', 'Delete', 'Update', 'Cancel'],
    pageSettings: {
      enabled: false,
      pageSize: 50
      // enableCache: true,
      // estimatedTotalRecordsCount: 500,
      // pageSizeControlledBy: 'client'
    },
    height: '100%'
    // aggregates: [{columns: aggregates?.[0].columns.slice(0, 10) ?? []}]
  })
}`,...(lt=(it=pe.parameters)==null?void 0:it.docs)==null?void 0:lt.source}}};var st,dt,ut;me.parameters={...me.parameters,docs:{...(st=me.parameters)==null?void 0:st.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    serverPageSize: 50,
    localDataCount: 5000,
    columns: columns.slice(0, 11),
    isCustomBinding: true,
    virtualizationSettings: {
      scrollMode: ScrollMode.Virtual
      // scrollMode: ScrollMode.Virtual,
      // enableCache: false
    },
    // selectionSettings: { mode: 'Multiple', autoSelectMode: 'Intermediate' },
    isConditionalRowSelection: true,
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: true,
      enableFilterBarOperator: true
    },
    searchSettings: {
      enabled: true
    },
    editSettings: {
      allowEdit: true,
      allowAdd: true,
      allowDelete: true,
      mode: 'Normal'
    },
    toolbar: ['Search', 'Add', 'Edit', 'Delete', 'Update', 'Cancel'],
    // pageSettings: {
    //     enabled: true,
    //     pageSize: 50,
    //     // estimatedTotalRecordsCount: 500,
    //     // pageSizeControlledBy: 'client'
    // },
    height: '100%'
    // aggregates: [{columns: aggregates?.[0].columns.slice(0, 10) ?? []}]
  })
}`,...(ut=(dt=me.parameters)==null?void 0:dt.docs)==null?void 0:ut.source}}};var ct,gt,pt;he.parameters={...he.parameters,docs:{...(ct=he.parameters)==null?void 0:ct.docs,source:{originalSource:`{
  args: createLargeDataArgs({
    localDataCount: 10000,
    isLocalDataManager: true,
    columns: columns.slice(1, 11),
    virtualizationSettings: {
      scrollMode: ScrollMode.Virtual,
      enableCache: false
    },
    toolbar: ['Find'],
    findSettings: {
      currentPageOnly: false,
      caseSensitive: false,
      searchDetail: true
    },
    modules: {
      ...largeDataModules,
      FindModule
    },
    height: 550
  })
}`,...(pt=(gt=he.parameters)==null?void 0:gt.docs)==null?void 0:pt.source}}};const En=["LocalData","OverComeBrowserLimit","UrlAdaptorData","WebApiAdaptorData","RowTemplate","TextWrapSample","GroupingSample","ODataV4Sample","CustomBindingSample","conditionalRowSelection","FindLargeData"];export{pe as CustomBindingSample,he as FindLargeData,ce as GroupingSample,oe as LocalData,ge as ODataV4Sample,ie as OverComeBrowserLimit,de as RowTemplate,ue as TextWrapSample,le as UrlAdaptorData,se as WebApiAdaptorData,En as __namedExportsOrder,me as conditionalRowSelection,Mn as default};
