/* 내진해석 애니메이션: 프로그램 창이 읽는 자료(원래는 저장소)를 이 파일에서 바로 줍니다. 쓰기는 브라우저 메모리에만 (서버·AI 없음) */
(function(){
 const DOCS={"res/tree":{"file":"tree.json","v":1},"res/mesh":{"file":"mesh.json","v":1},"res/modes":{"v":1,"list":[{"n":1,"f":11.8,"meff":[69.42,0.01,0.12],"name":"X bending","file":"mode_001.json"},{"n":2,"f":14.6,"meff":[0.08,0.0,67.85],"name":"Z bending","file":"mode_002.json"},{"n":3,"f":23.1,"meff":[0.84,0.0,0.63],"name":"torsion","file":"mode_003.json"},{"n":4,"f":29.4,"meff":[0.0,0.02,2.36],"name":"back panel","file":"mode_004.json"},{"n":5,"f":34.7,"meff":[0.01,21.48,0.04],"name":"shelves, vertical","file":"mode_005.json"},{"n":6,"f":38.5,"meff":[9.62,0.0,0.06],"name":"X 2nd bending","file":"mode_006.json"},{"n":7,"f":41.2,"meff":[0.05,0.01,9.17],"name":"Z 2nd bending","file":"mode_007.json"}]},"res/solinfo":{"modal":"","rs":""},"res/dat":{"file":"cabinet_example","mtime":"2026-01-01 09:00","at":"2026-01-01 09:00","summary":[],"checks":[],"tables":[]},"res/busy":{"on":false,"end":0}};
 const subs={};const snap=p=>{const d=DOCS[p];return d?{exists:true,data:()=>JSON.parse(JSON.stringify(d))}:{exists:false,data:()=>null}};
 const fire=p=>(subs[p]||[]).forEach(f=>{try{f(snap(p))}catch(e){console.error(e)}});
 const db={doc:p=>({onSnapshot:ok=>{(subs[p]=subs[p]||[]).push(ok);setTimeout(()=>ok(snap(p)),0);return()=>{subs[p]=(subs[p]||[]).filter(x=>x!==ok)}},get:async()=>snap(p),set:async d=>{DOCS[p]=d;fire(p)}})};
 window.__demoClaude={use:async k=>k==="db"?db:null};
 if(location.hash!=="#dat")history.replaceState(null,"",location.pathname+location.search+"#dat");
})();
