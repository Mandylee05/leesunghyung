/* 내진해석 애니메이션: 프로그램 창이 읽는 자료(원래는 저장소)를 이 파일에서 바로 줍니다. 쓰기는 브라우저 메모리에만 (서버·AI 없음) */
(function(){
 const DOCS={"res/tree":{"file":"tree.json","v":1},"res/mesh":{"file":"mesh.json","v":1},"res/modes":{"v":1,"list":[{"n":1,"f":8.62,"meff":[71.84,0.02,0.11],"file":"mode_001.json"},{"n":2,"f":12.37,"meff":[0.09,0.01,68.52],"file":"mode_002.json"},{"n":3,"f":21.74,"meff":[1.21,0.0,0.83],"file":"mode_003.json"},{"n":4,"f":27.93,"meff":[0.02,0.0,3.14],"file":"mode_004.json"},{"n":5,"f":33.48,"meff":[0.41,0.0,0.02],"file":"mode_005.json"},{"n":6,"f":44.16,"meff":[0.0,81.27,0.01],"file":"mode_006.json"},{"n":7,"f":47.05,"meff":[0.01,0.0,4.22],"file":"mode_007.json"}]},"res/solinfo":{"modal":"","rs":""},"res/dat":{"file":"cabinet_example","mtime":"2026-01-01 09:00","at":"2026-01-01 09:00","summary":[],"checks":[],"tables":[]},"res/busy":{"on":false,"end":0}};
 const subs={};const snap=p=>{const d=DOCS[p];return d?{exists:true,data:()=>JSON.parse(JSON.stringify(d))}:{exists:false,data:()=>null}};
 const fire=p=>(subs[p]||[]).forEach(f=>{try{f(snap(p))}catch(e){console.error(e)}});
 const db={doc:p=>({onSnapshot:ok=>{(subs[p]=subs[p]||[]).push(ok);setTimeout(()=>ok(snap(p)),0);return()=>{subs[p]=(subs[p]||[]).filter(x=>x!==ok)}},get:async()=>snap(p),set:async d=>{DOCS[p]=d;fire(p)}})};
 window.__demoClaude={use:async k=>k==="db"?db:null};
 if(location.hash!=="#dat")history.replaceState(null,"",location.pathname+location.search+"#dat");
})();
