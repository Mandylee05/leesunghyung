/* ANSYS 교육 6~8주차 재생 화면 장면 (home/pdemo.js 엔진, home/pdemo-edu.js 다음에 불러옴). 로고·실제 화면 이미지 없이 직접 그립니다.
   창 두 가지: 프로젝트 창(Toolbox, Project Schematic, Engineering Data)과 해석 창(리본, Outline, Details, 그래픽, Graph, Tabular Data).
   해석 창의 구성·색·아이콘은 tools/seismic-analysis-sim 의 모사 창과 같은 것을 씁니다.
   주차별 자료가 PDEMO.eduwb(이름, 자료) 를 부릅니다. 생성: edu_generator/mkplayer.py
   자료: T 길이, title 이름, file 파일 이름, lay [[SVG, 나타남, 사라짐, 닦아내기 0/1]], win [[시각, 창]], tree [[깊이, 글, 그림, 나타남, 사라짐, [[시각, 상태]]]],
         ev [[시작, 선택 시각, 트리 번호, 하는 일, 설정 제목, [[이름, 값, 입력 시각|0]], {m: 우클릭 메뉴 글, t: 메뉴 시각, p: 우클릭할 줄, g: [면 고르는 시각, x, y]}]],
         solve [[시작, 끝]], tab [[시작, 끝, 머리, 줄]] */
(function () {
  const SV = (b, vb) => `<svg viewBox="0 0 ${vb || 16} ${vb || 16}">${b}</svg>`;
  const cube=(c,d)=>`<path d="M8 1.5 14 4.5v7L8 14.5 2 11.5v-7z" fill="${c}" stroke="#333" stroke-width=".7"/><path d="M2 4.5 8 7.5l6-3M8 7.5v7" fill="none" stroke="#333" stroke-width=".7"/><path d="M8 7.5 14 4.5v7L8 14.5z" fill="${d||"#0003"}" opacity=".35"/>`;
const folder=(x)=>`<path d="M1.5 4h5l1.2 1.5h6.8v8h-13z" fill="#f3c84b" stroke="#8a6a12" stroke-width=".7"/>${x||""}`;
const mag=(x)=>`<circle cx="6.5" cy="6.5" r="4.3" fill="#fdf3c4" stroke="#7a5c00" stroke-width="1.2"/><path d="M9.8 9.8 14 14" stroke="#7a5c00" stroke-width="2"/>${x||""}`;
const ICN={
 sol:SV(folder(`<path d="M9 3 5.5 9h3L7 14l5-7H9z" fill="#19b219" stroke="#0a600a" stroke-width=".5"/>`)),
 solinfo:SV(`<rect x="2.5" y="2" width="11" height="12" fill="#fff" stroke="#555" stroke-width=".8"/><rect x="2.5" y="2" width="11" height="3" fill="#f0c040" stroke="#555" stroke-width=".8"/><path d="M8 7v5M8 6.2v.3" stroke="#1c5a96" stroke-width="1.6"/>`),
 res:SV(`<path d="M8 1.5 14 4.5v7L8 14.5 2 11.5v-7z" fill="#35c435" stroke="#333" stroke-width=".7"/><path d="M2 4.5 8 1.5l6 3L8 7.5z" fill="#f03030"/><path d="M2 8.5l6 3 6-3v3l-6 3-6-3z" fill="#2060f0"/><path d="M2 4.5 8 7.5l6-3M8 7.5v7M8 1.5 14 4.5v7L8 14.5 2 11.5v-7z" fill="none" stroke="#333" stroke-width=".7"/>`),
 tab:SV(`<rect x="2" y="2.5" width="12" height="11" fill="#fff" stroke="#444" stroke-width=".9"/><rect x="2" y="2.5" width="12" height="3" fill="#c9962a" stroke="#444" stroke-width=".9"/><path d="M6 5.5v8M10 5.5v8M2 9.5h12" stroke="#444" stroke-width=".8"/>`),
 play:SV(`<path d="M4.5 3 12.5 8l-8 5z" fill="#e8a000" stroke="#7a5200" stroke-width=".8"/>`),
 stop:SV(`<rect x="4" y="4" width="8" height="8" fill="#e8a000" stroke="#7a5200" stroke-width=".8"/>`),
 project:SV(`<rect x="3" y="2" width="10" height="12" fill="#f0a020" stroke="#8a5a00" stroke-width=".8"/><path d="M5 2v12" stroke="#8a5a00"/>`),
 model:SV(cube("#f5d98a")+`<circle cx="11.5" cy="11.5" r="3" fill="#888" stroke="#333" stroke-width=".6"/><circle cx="11.5" cy="11.5" r="1" fill="#fff"/>`),
 geomimp:SV(folder(`<path d="M5 9.5 8 8l3 1.5v3L8 14l-3-1.5z" fill="#4aa3e0" stroke="#124" stroke-width=".5"/>`)),
 geom:SV(cube("#5aa9e6","#134")),
 part:SV(folder(`<path d="M6 8h5v4H6z" fill="#9ed3f5" stroke="#246" stroke-width=".5"/>`)),
 mat:SV(folder(`<circle cx="8.5" cy="10" r="2.6" fill="#e9eef5" stroke="#345" stroke-width=".6"/><path d="M6.5 9.2h4M6.6 10.8h3.8" stroke="#c33" stroke-width=".6"/>`)),
 cs:SV(`<path d="M8 8V2M8 8l5.5 3M8 8l-5.5 3" stroke-width="1.5" fill="none" stroke="#1a9a1a"/><path d="M8 8l5.5 3" stroke="#d22" stroke-width="1.5"/><path d="M8 8l-5.5 3" stroke="#26c" stroke-width="1.5"/><circle cx="8" cy="8" r="1.4" fill="#3cc"/>`),
 conn:SV(folder(`<path d="M5 10.5h6" stroke="#333" stroke-width="1.6"/><circle cx="5" cy="10.5" r="1.6" fill="#ddd" stroke="#333" stroke-width=".6"/><circle cx="11" cy="10.5" r="1.6" fill="#ddd" stroke="#333" stroke-width=".6"/>`)),
 fold:SV(folder()),
 joint:SV(folder(`<path d="M5.5 12V8.5h5V12" fill="none" stroke="#333" stroke-width="1.1"/><circle cx="8" cy="8.5" r="1.5" fill="#fff" stroke="#333" stroke-width=".7"/>`)),
 jointi:SV(`<path d="M2 13V7h12v6" fill="none" stroke="#444" stroke-width="1.6"/><circle cx="8" cy="6.5" r="2.6" fill="#f3c84b" stroke="#333" stroke-width=".8"/><circle cx="8" cy="6.5" r=".9" fill="#333"/>`),
 beam:SV(`<path d="M2.5 13.5 13.5 2.5" stroke="#d27a00" stroke-width="2.4"/><circle cx="3" cy="13" r="2" fill="#fff" stroke="#333" stroke-width=".8"/><circle cx="13" cy="3" r="2" fill="#fff" stroke="#333" stroke-width=".8"/>`),
 contact:SV(folder(`<path d="M5 9h3.5v3.5H5z" fill="#e55" stroke="#622" stroke-width=".5"/><path d="M8.5 9H12v3.5H8.5z" fill="#55c" stroke="#226" stroke-width=".5"/>`)),
 mesh:SV(cube("#d9d9d9")+`<path d="M5 3 5 13M11 3v10M2 8l6 3 6-3" fill="none" stroke="#555" stroke-width=".5"/>`),
 nsf:SV(`<path d="M2 3h9v9H2z" fill="#fff" stroke="#333" stroke-width=".8"/><path d="M5 6h9v8H5z" fill="#fff" stroke="#333" stroke-width=".8"/><path d="M3 2l4 6-2 .3 1.2 2.4-1 .5L4 8.8 2.6 10z" fill="#e33" stroke="#600" stroke-width=".4"/>`),
 nsface:SV(`<path d="M3 5.5 8 3l5 2.5v6L8 14l-5-2.5z" fill="#fff" stroke="#333" stroke-width=".8"/><path d="M3 5.5 8 8l5-2.5M8 8v6" fill="none" stroke="#333" stroke-width=".8"/>`),
 nsbody:SV(`<path d="M3 5.5 8 3l5 2.5v6L8 14l-5-2.5z" fill="#19d219" stroke="#063" stroke-width=".8"/><path d="M3 5.5 8 8l5-2.5M8 8v6" fill="none" stroke="#063" stroke-width=".8"/>`),
 nsnode:SV(`<path d="M3 3h10v10H3z" fill="#eef" stroke="#226" stroke-width=".7"/><path d="M3 6.3h10M3 9.6h10M6.3 3v10M9.6 3v10" stroke="#226" stroke-width=".5"/><circle cx="6.3" cy="6.3" r="1.5" fill="#26c"/>`),
 modal:SV(`<rect x="2" y="2" width="12" height="12" fill="#3cb043" stroke="#063" stroke-width=".7"/><path d="M4 8q2-6 4 0t4 0" fill="none" stroke="#fff" stroke-width="1.3"/>`),
 harm:SV(`<rect x="2" y="2" width="12" height="12" fill="#3cb043" stroke="#063" stroke-width=".7"/><path d="M3.5 11.5 6 5l2.5 6.5L11 5l1.5 6.5" fill="none" stroke="#fff" stroke-width="1.2"/>`),
 set:SV(`<rect x="2.5" y="2.5" width="11" height="11" fill="#fff" stroke="#333" stroke-width=".8"/><path d="M2.5 6h11M2.5 9.5h11M6 2.5v11M9.5 2.5v11" stroke="#333" stroke-width=".6"/><rect x="6" y="6" width="3.5" height="3.5" fill="#39c"/>`),
 fix:SV(`<path d="M3 6 8 3.5 13 6v5L8 13.5 3 11z" fill="#bcd" stroke="#345" stroke-width=".7"/><path d="M5 12.5 3.5 15M8 13.8 6.5 15.8M11 12.5 9.5 15" stroke="#26c" stroke-width="1"/>`),
 acc:SV(`<circle cx="8" cy="8" r="5.5" fill="#dfe9f7" stroke="#345" stroke-width=".7"/><path d="M4 8h7M8.5 5.5 11 8l-2.5 2.5" fill="none" stroke="#c33" stroke-width="1.4"/>`),
 out:SV(`<path d="M2 13h12M2 13V3" stroke="#333" stroke-width="1"/><path d="M3 12 6 9l2 2 2.5-6 3 5" fill="none" stroke="#c33" stroke-width="1.3"/>`),
 mass:SV(`<path d="M4 6h8l1.5 8h-11z" fill="#bbb" stroke="#333" stroke-width=".8"/><circle cx="8" cy="4" r="2" fill="none" stroke="#333" stroke-width="1"/><text x="8" y="12.5" font-size="5" text-anchor="middle" font-family="Arial" font-weight="700">kg</text>`),
 dup:SV(`<rect x="2" y="2" width="9" height="9" fill="#fff" stroke="#555" stroke-width="1.2"/><rect x="5" y="5" width="9" height="9" fill="#fff" stroke="#555" stroke-width="1.2"/>`),
 solve:SV(`<path d="M9.5 1 4 9h3.5L6 15l6-8.5H8.5z" fill="#ffc21a" stroke="#8a5a00" stroke-width=".7"/>`),
 ana:SV(`<rect x="1.5" y="1.5" width="6" height="6" fill="#3cb043"/><rect x="8.5" y="1.5" width="6" height="6" fill="#e33"/><rect x="1.5" y="8.5" width="6" height="6" fill="#f5a623"/><rect x="8.5" y="8.5" width="6" height="6" fill="#f5a623"/>`),
 gen:SV(`<rect x="2.5" y="3" width="11" height="10" rx="1" fill="#e8eef6" stroke="#567" stroke-width=".8"/><path d="M4.5 6h7M4.5 8.5h7M4.5 11h4" stroke="#567" stroke-width=".8"/>`),
 chart:SV(`<path d="M2 14V3M2 14h12" stroke="#333"/><rect x="4" y="8" width="2.2" height="5" fill="#39c"/><rect x="7.2" y="5" width="2.2" height="8" fill="#e83"/><rect x="10.4" y="9.5" width="2.2" height="3.5" fill="#3b4"/>`),
 secp:SV(cube("#f5a623")+`<path d="M1 9 15 6" stroke="#333" stroke-width="1"/>`),
 anno:SV(`<path d="M2 4h9l3 4-3 4H2z" fill="#ffd34d" stroke="#8a5a00" stroke-width=".8"/>`),
 distm:SV(`<path d="M2 12h12L11 5H5z" fill="#bbb" stroke="#333" stroke-width=".8"/><path d="M4 4v-2M8 4V2M12 4V2" stroke="#333"/>`),
 coat:SV(cube("#fff")),
 orient:SV(cube("#9cd")+`<path d="M8 8l4-3M8 8l-3-3M8 8v5" stroke="#c22" stroke-width="1"/>`),
 impf:SV(folder(`<path d="M5 10.5h5M8 8.5l2 2-2 2" fill="none" stroke="#26c" stroke-width="1.2"/>`)),
 thick:SV(`<path d="M2 6 8 3.5 14 6 8 8.5z" fill="#6bf" stroke="#246" stroke-width=".6"/><path d="M2 10 8 7.5 14 10 8 12.5z" fill="#39c" stroke="#246" stroke-width=".6"/>`),
 layer:SV(`<path d="M2 5 8 2.5 14 5 8 7.5z" fill="#6c6" stroke="#252" stroke-width=".6"/><path d="M2 8 8 5.5 14 8 8 10.5z" fill="#4a9" stroke="#252" stroke-width=".6"/><path d="M2 11 8 8.5 14 11 8 13.5z" fill="#38c" stroke="#252" stroke-width=".6"/>`),
 zfit:SV(mag(`<path d="M4.5 6.5h4M6.5 4.5v4" stroke="#7a5c00" stroke-width="1"/>`)),
 zbox:SV(mag(`<rect x="4.3" y="4.6" width="4.4" height="3.8" fill="none" stroke="#333" stroke-width=".8" stroke-dasharray="1.2 .8"/>`)),
 zin:SV(mag(`<path d="M4.5 6.5h4" stroke="#7a5c00" stroke-width="1.1"/>`)),
 shade1:SV(cube("#5d6b78")),shade2:SV(`<path d="M8 1.5 14 4.5v7L8 14.5 2 11.5v-7z" fill="#8a96a2"/>`),wire:SV(cube("none")),
 showmesh:SV(cube("#cdd")+`<path d="M5 3v10M11 3v10M2 8l6 3 6-3" fill="none" stroke="#333" stroke-width=".6"/>`),
 rot:SV(`<path d="M13 8a5 5 0 1 1-2-4" fill="none" stroke="#555" stroke-width="1.5"/><path d="M10 1.5 11.5 4.5 8.3 5z" fill="#555"/>`),
 pan:SV(`<path d="M8 1v14M1 8h14" stroke="#b8860b" stroke-width="1.4"/><path d="M8 0 6 3h4zM8 16l-2-3h4zM0 8l3-2v4zM16 8l-3-2v4z" fill="#b8860b"/>`),
 prev:SV(mag(`<path d="M8.5 6.5h-4M6 5 4.5 6.5 6 8" fill="none" stroke="#7a5c00" stroke-width="1"/>`)),
 next:SV(mag(`<path d="M4.5 6.5h4M7 5l1.5 1.5L7 8" fill="none" stroke="#7a5c00" stroke-width="1"/>`)),
 iso:SV(mag(`<path d="M6.5 4.3 8.6 5.4v2.3L6.5 8.8 4.4 7.7V5.4z" fill="#4ad" stroke="#124" stroke-width=".4"/>`)),
 selv:SV(`<path d="M3 5.5 8 3l5 2.5v6L8 14l-5-2.5z" fill="#fff" stroke="#333" stroke-width=".7"/><circle cx="8" cy="3" r="1.8" fill="#1c1"/>`),
 sele:SV(`<path d="M3 5.5 8 3l5 2.5v6L8 14l-5-2.5z" fill="#fff" stroke="#333" stroke-width=".7"/><path d="M8 8v6" stroke="#1c1" stroke-width="2"/>`),
 self:SV(`<path d="M3 5.5 8 3l5 2.5v6L8 14l-5-2.5z" fill="#fff" stroke="#333" stroke-width=".7"/><path d="M8 8l5-2.5v6L8 14z" fill="#1c1"/>`),
 selb:SV(`<path d="M3 5.5 8 3l5 2.5v6L8 14l-5-2.5z" fill="#1c1" stroke="#333" stroke-width=".7"/>`),
 clip:SV(`<rect x="3" y="3" width="10" height="11" fill="#f3c84b" stroke="#8a6a12" stroke-width=".8"/><rect x="5.5" y="1.5" width="5" height="3" fill="#ccc" stroke="#555" stroke-width=".6"/>`),
 save:SV(`<rect x="2" y="2" width="12" height="12" fill="#3b7dd8" stroke="#124"/><rect x="5" y="2" width="6" height="4" fill="#fff"/><rect x="4" y="9" width="8" height="5" fill="#dde"/>`),
 app:SV(`<rect x="1" y="1" width="14" height="14" fill="#111"/><circle cx="6" cy="9.5" r="3.2" fill="none" stroke="#f5a623" stroke-width="1.6"/><circle cx="11" cy="5" r="2" fill="none" stroke="#f5a623" stroke-width="1.3"/>`),
 stat:SV(`<rect x="2" y="2" width="12" height="12" fill="#3cb043" stroke="#063" stroke-width=".7"/><path d="M4 12h8M8 4v6M5.8 7.6 8 10l2.2-2.4" stroke="#fff" stroke-width="1.5" fill="none"/>`),
};
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const W = 1280, H = 860, BT = 122, BB = 812, GB = 688, OX = 262, DX = 550, GX = 552, GT = 148, RH = 17, OY = BT + 46, DY = BT + 22, KH = 18.5;
  /* ---- 리본 ---- */
  const RBC = 'Outline: B dup Duplicate, C gen ✕|zin &nbsp; ;; Solver: B solve Solve ;; Insert: B ana Analysis, C nsf Named Selection|cs Coordinate System|gen Remote Point, C gen Commands|gen Comment|chart Chart, C gen Images ▾|secp Section Plane|anno Annotation';
  const RVW = ' ;; Views: B gen Worksheet, B chart Graph, B tab Tabular<br>Data';
  const RB = {
    Model: ' ;; Prepare: B gen Reload, B gen Part<br>Transform, B tab Create<br>Table, B gen Symmetry, B conn Connections, B gen Virtual<br>Topology, B gen Construction<br>Geometry ;; Define: B fix Boundary<br>Conditions, B gen Condensed<br>Geometry, B gen Fracture',
    Geometry: ' ;; Mass: B mass Point, B distm Distributed ;; Modify: B coat Surface<br>Coating, B orient Element<br>Orientation, C gen Body Configure|gen Set|gen Revert ;; Shells: B thick Thickness, B impf Imported<br>Thickness, B layer Layered<br>Section',
    Materials: ' ;; Materials: B mat Material<br>Assignment, B mat Material<br>Plot, B impf Imported<br>Fields',
    Connections: ' ;; Connect: B conn Connection<br>Group, B gen Spring, C beam Beam ▾|gen Bearing ▾|gen Spot Weld, C gen End Release|gen Body Interaction|gen AM Bond ;; Contact: B contact Contact, C gen Contact Tool|solinfo Solution Information ;; Joint: B jointi Body-Ground, B jointi Body-Body, C gen Configure|gen Assemble|gen Delta',
    Mesh: ' ;; Mesh: B solve Update, B mesh Generate ;; Preview: B mesh Surface<br>Mesh ;; Controls: B gen Method, B gen Sizing, B gen Face<br>Meshing, B gen Mesh<br>Copy, B gen Match<br>Control, C gen Contact Sizing|gen Refinement|gen Pinch, C gen Inflation|gen Gasket ;; Mesh Edit: B gen Node<br>Merge, B gen Node<br>Move ;; Metrics Display: B chart Metric<br>Graph, B showmesh Edges',
    Environment: ' ;; Structural: B acc Inertial, B gen Loads, C gen Force|gen Moment|gen Pressure, B fix Supports, C fix Fixed|fix Frictionless|fix Displacement, B gen Conditions, B gen Direct<br>FE, B impf Imported<br>Load ;; Tools: B gen Write Input<br>File... ;; Views: B gen Worksheet, B chart Graph, B tab Tabular<br>Data',
    Thermal: ' ;; Thermal: B gen Temperature, B gen Convection, B gen Radiation, B gen Heat, C gen Perfectly Insulated|gen Heat Flux|gen Internal Heat Generation, B gen Conditions, B impf Imported<br>Load ;; Tools: B gen Write Input<br>File... ;; Views: B gen Worksheet, B chart Graph, B tab Tabular<br>Data',
    Solution: ' ;; Results: B res Deformation, B res Strain, B res Stress, B res Energy, B res Linearized<br>Stress ▾, B res Volume, B cs Coordinate<br>Systems ▾ ;; User Defined Criteria: B gen User Defined<br>Result ;; Probe: B gen Probe ;; Tools: B gen Toolbox, B gen Write Input<br>File...' + RVW,
    'Solution Information': ' ;; Result Trackers: B gen Retrieve, B chart Result Plot<br>Trackers ▾, B chart Result<br>Trackers ▾ ;; Tools: B gen Write Input<br>File...' + RVW,
    Result: ' ;; Display: C gen Auto Scale ▾|gen Scoped Bodies ▾|gen ☑ Large Vertex Contours, B geom Geometry, B res Contours ▾, B showmesh Edges ▾, C gen Probe|anno Maximum|anno Minimum ;; Vector Display: B gen Vectors, C gen Proportional|gen Uniform ;; Capped Isosurface: C gen Iso|gen Top|gen Bottom' + RVW,
    'Named Selection': ' ;; Create: B nsf Create, C nsf From Selection|gen Worksheet|gen Generate'
  };
  const ribHtml = src => src.split(';;').map(g => {
    g = g.trim(); const k = g.indexOf(':'), nm = g.slice(0, k);
    const one = (tok, big) => { const s = tok.indexOf(' '), ic = s < 0 ? tok : tok.slice(0, s), lab = s < 0 ? '' : tok.slice(s + 1); return `<span class="${big ? 'rbig' : 'rsm'}">${ICN[ic] || ICN.gen}<span>${lab}</span></span>` };
    return `<div class="rg"><div class="rb">${g.slice(k + 1).split(',').map(x => x.trim()).filter(Boolean).map(it => it[0] === 'B' ? one(it.slice(2), 1) : `<div class="rcol">${it.slice(2).split('|').map(x => one(x.trim())).join('')}</div>`).join('')}</div><div class="rn">${nm}</div></div>`
  }).join('');
  /* ---- 우클릭 메뉴 ---- */
  const sp = s => s.split('|'), TAIL = '-|Clear Generated Data|Rename   F2|Group All Similar Children|Open Solver Files Directory';
  const M = {
    env: sp('Insert ▸|-|Solve|Duplicate|' + TAIL), sol: sp('Insert ▸|-|Solve|Evaluate All Results|' + TAIL + '|Worksheet: Result Summary'), mesh: sp('Insert ▸|-|Update|Generate Mesh|Preview ▸|Show ▸|Create Pinch Controls|-|Group All Similar Children|Clear Generated Data|Rename   F2'),
    geo: sp('Insert ▸|Preview ▸|-|Rename   F2|Export ▸|Update Geometry from Source|Reset Body Colors'), con: sp('Insert ▸|-|Create Automatic Connections|Enable/Disable|Rename   F2|Group All Similar Children'), mdl: sp('Insert ▸|-|Solve|Clear Generated Data|Rename   F2'),
    ienv: sp('Acceleration|Standard Earth Gravity|Rotational Velocity|Rotational Acceleration|-|Pressure|Hydrostatic Pressure|Force|Remote Force|Bearing Load|Bolt Pretension|Moment|Thermal Condition|Joint Load|-|Fixed Support|Displacement|Remote Displacement|Frictionless Support|Compression Only Support|Cylindrical Support|Elastic Support|-|Constraint Equation|Commands'),
    iheat: sp('Temperature|Convection|Radiation|Heat Flow|Perfectly Insulated|Heat Flux|Internal Heat Generation|-|Imported Load ▸|Commands'), irs: sp('RS Acceleration|RS Velocity|RS Displacement|-|Commands'),
    isol: sp('Deformation ▸|Strain ▸|Stress ▸|Energy ▸|Linearized Stress ▸|-|Stress Tool ▸|Fatigue ▸|Contact Tool ▸|Frequency Response ▸|-|Probe ▸|Coordinate Systems ▸|-|Volume|User Defined Result|Commands'), isolh: sp('Thermal ▸|Energy ▸|-|Probe ▸|Coordinate Systems ▸|-|User Defined Result|Commands'),
    imesh: sp('Method|Sizing|Contact Sizing|Refinement|Face Meshing|Mesh Copy|Match Control|Pinch|Inflation|Gasket'), igeo: sp('Point Mass|Distributed Mass|Surface Coating|Thickness|Imported Thickness|Element Orientation|Layered Section'),
    icon: sp('Manual Contact Region|Contact Tool|-|Body-Ground ▸|Body-Body ▸|-|Spring|Bearing|Beam|End Release|Spot Weld|Commands'), imdl: sp('Symmetry|Virtual Topology|Remote Point|Construction Geometry ▸|Connections|Named Selection|Coordinate Systems|Solution Combination|Fracture|Condensed Geometry'),
    Deformation: sp('Total|Directional|Total Velocity|Directional Velocity|Total Acceleration|Directional Acceleration'), Stress: sp('Equivalent (von-Mises)|Maximum Principal|Middle Principal|Minimum Principal|Maximum Shear|Intensity|Normal|Shear|Error|Membrane Stress|Bending Stress'),
    Probe: sp('Deformation|Strain|Stress|Position|Temperature|Heat Flux|-|Force Reaction|Moment Reaction|Reaction|Joint|Beam|Bolt Pretension|Energy'), Thermal: sp('Temperature|Total Heat Flux|Directional Heat Flux|Error'), 'Stress Tool': sp('Safety Factor|Max Equivalent Stress|Max Shear Stress'), Fatigue: sp('Fatigue Tool'),
    'Contact Tool': sp('Frictional Stress|Pressure|Sliding Distance|Penetration|Gap|Status'), 'Frequency Response': sp('Deformation|Stress|Strain|Velocity|Acceleration'), 'Body-Body': sp('Fixed|Revolute|Cylindrical|Translational|Slot|Universal|Spherical|Planar|Bushing|Beam'), 'Body-Ground': sp('Fixed|Revolute|Cylindrical|Translational|Slot|Universal|Spherical|Planar|Bushing|Beam'),
    Joint: sp('Fixed|Revolute|Cylindrical|Translational|Slot|Universal|Spherical|Planar|Bushing'), 'Import Geometry': sp('Browse...'), ft: sp('Insert ▸|-|Evaluate All Results|Clear Generated Data|Rename   F2'), ift: sp('Life|Damage|Safety Factor|Biaxiality Indication|Equivalent Alternating Stress'),
    wb: sp('New Geometry...|Import Geometry ▸|-|Duplicate|Transfer Data From New ▸|Transfer Data To New ▸|-|Update|Update Upstream Components|~Refresh|Reset|Rename|Properties|-|Quick Help|Add Note')
  };
  /* ---- Details 분류 줄 ---- */
  const CAT = {
    Scope: 'Scoping Method|Geometry|Boundary Condition|Named Selection|Contact|Target|Contact Bodies|Target Bodies|Remote Points|Coordinate System|X Coordinate|Y Coordinate|Z Coordinate|Location|Shell Face|Scope|Reference|Mobile|Location Method|Pinball Region|Behavior|Display',
    'Graphics Properties': 'Visible|Transparency', Material: 'Assignment|Nonlinear Effects|Thermal Strain Effects', 'Bounding Box': 'Length X|Length Y|Length Z', Properties: 'Volume|Mass|Surface Area(approx.)|Centroid X|Centroid Y|Centroid Z', Defaults: 'Element Order|Element Size', Sizing: 'Use Adaptive Sizing|Resolution|Transition|Growth Rate|Span Angle Center|Mesh Defeaturing', Statistics: 'Nodes|Elements',
    'Step Controls': 'Number Of Steps|Current Step Number|Step End Time|Auto Time Stepping|Define By@s|Time Step|Initial Time Step|Minimum Time Step|Maximum Time Step|Initial Substeps|Minimum Substeps|Maximum Substeps|Time Integration', 'Solver Controls': 'Solver Type|Weak Springs|Large Deflection|Inertia Relief|Damped', Options: 'Max Modes to Find|Limit Search to Range|Range Minimum|Range Maximum|Solution Intervals|Solution Method|Number Of Modes To Use|Spectrum Type|Modes Combination Type', 'Damping Controls': 'Constant Damping Ratio|Damping Ratio',
    Results: 'Minimum|Maximum|Average|Minimum Occurs On|Maximum Occurs On|X Axis|Y Axis|Z Axis|Total|Heat|Axial Force|Torque|Shear Force At I|Moment At I|Maximum Amplitude|Frequency|Phase Angle|Reported Frequency', Advanced: 'Formulation|Small Sliding|Detection Method|Penetration Tolerance|Normal Stiffness|Update Stiffness|Pinball Radius', 'Geometric Modification': 'Interface Treatment|Offset', Information: 'Time|Load Step|Substep|Iteration Number'
  };
  const ORD = ['Scope', 'Graphics Properties', 'Definition', 'Defaults', 'Material', 'Sizing', 'Bounding Box', 'Properties', 'Step Controls', 'Options', 'Solver Controls', 'Damping Controls', 'Advanced', 'Geometric Modification', 'Results', 'Statistics', 'Information'];
  const CK = {}; for (const c in CAT) CAT[c].split('|').forEach(k => CK[k] = c);
  const catOf = (k, set, res) => set && k === 'Define By' ? 'Step Controls' : /Axis$/.test(k) && !res ? 'Definition' : CK[k] || 'Definition';
  const TBX = '▾Analysis Systems|Coupled Field Harmonic|Coupled Field Modal|Coupled Field Static|Coupled Field Transient|Eigenvalue Buckling|Electric|Explicit Dynamics|Harmonic Acoustics|Harmonic Response|Modal|Modal Acoustics|Random Vibration|Response Spectrum|Rigid Dynamics|Static Acoustics|Static Structural|Steady-State Thermal|Structural Optimization|Substructure Generation|Thermal-Electric|Transient Structural|Transient Thermal|▾Component Systems|Engineering Data|External Data|External Model|Geometry|Material Designer|Mesh|System Coupling|▸Custom Systems|▸Design Exploration|▸ACT'.split('|');
  const TBEL = (hy, th) => ['▸Field Variables', '▾Physical Properties', 'Density', 'Isotropic Secant Coefficient of Thermal Expansion', 'Orthotropic Secant Coefficient of Thermal Expansion', 'Isotropic Instantaneous Coefficient of Thermal Expansion', 'Orthotropic Instantaneous Coefficient of Thermal Expansion', 'Melting Temperature', ...(th ? ['▾Thermal', 'Isotropic Thermal Conductivity', 'Orthotropic Thermal Conductivity', 'Specific Heat Constant Pressure', 'Specific Heat Constant Volume', 'Enthalpy', '▸Linear Elastic'] : ['▾Linear Elastic', 'Isotropic Elasticity', 'Orthotropic Elasticity', 'Anisotropic Elasticity']), '▸Hyperelastic Experimental Data', ...(hy ? ['▾Hyperelastic', 'Neo-Hookean', 'Arruda-Boyce', 'Gent', 'Blatz-Ko', 'Mooney-Rivlin 2 Parameter', 'Mooney-Rivlin 3 Parameter', 'Mooney-Rivlin 5 Parameter', 'Mooney-Rivlin 9 Parameter', 'Polynomial 1st Order', 'Polynomial 2nd Order', 'Polynomial 3rd Order', 'Yeoh 1st Order', 'Yeoh 2nd Order', 'Yeoh 3rd Order', 'Ogden 1st Order', 'Ogden 2nd Order'] : ['▸Hyperelastic']), '▸Chaboche Test Data', '▸Plasticity', '▸Creep', '▸Life', '▸Strength', '▸Gasket', '▸Viscoelastic Test Data', '▸Viscoelastic', '▸Shape Memory Alloy', '▸Damage', '▸Cohesive Zone', '▸Fracture Criteria', '▸Crack Growth Laws', '▸Three Network Model', '▸Hyperviscoelasticity', '▸Custom Material Models'];
  /* ---- 프로젝트 창: 직접 그린 아이콘과 시스템 카드 ---- */
  const PT = 124, TR = 18.5, SX = 245, SY = PT + 21, CX = 24, CY = 34, CR = 24, CW = 210, CG = 74;
  const cub = (a, b, c, x = '') => `<path d="M8 1 14.5 4.3 8 7.6 1.5 4.3z" fill="${a}"/><path d="M1.5 4.3 8 7.6V15L1.5 11.7z" fill="${b}"/><path d="M14.5 4.3 8 7.6V15l6.5-3.3z" fill="${c}"/><path d="M8 1 14.5 4.3V11.7L8 15 1.5 11.7V4.3zM1.5 4.3 8 7.6l6.5-3.3M8 7.6V15" fill="none" stroke="#3a3524" stroke-width=".6"/>${x}`;
  const ring = [['#2b50c8', 1], ['#27b4d8', .82], ['#4cc43c', .64], ['#f2d21c', .46], ['#e2341d', .28]].map(([c, k]) => `<path d="M8 1 14.5 4.3V11.7L8 15 1.5 11.7V4.3z" fill="${c}" transform="translate(${(8 * (1 - k)).toFixed(2)} ${(7.8 * (1 - k)).toFixed(2)}) scale(${k})"/>`).join('');
  const CI = {
    'Engineering Data': '<path d="M1.5 9.5 8.5 2l6 2.4-6.6 8z" fill="#8f86d6" stroke="#37307a" stroke-width=".7"/><path d="M1.5 9.5v2.4l6.4 2.8v-2.3z" fill="#5a4fae" stroke="#37307a" stroke-width=".6"/><path d="M7.9 12.4v2.3l6.6-8V4.4z" fill="#efeefb" stroke="#37307a" stroke-width=".6"/>',
    Geometry: cub('#d3c69b', '#a08f62', '#7d6e47'),
    Model: cub('#7fb6cf', '#3f83a3', '#2a617d', '<path d="M4 3.1l6.4 3.3M6 2.1l6.4 3.2M4 5.6l6.4-3.3M6 6.6l6.4-3.2M3.6 5.4v7.4M5.8 6.5v7.4M10.2 6.5v7.4M12.4 5.4v7.4M1.5 6.8 8 10l6.5-3.2M1.5 9.2 8 12.5l6.5-3.3" stroke="#12384b" stroke-width=".55" fill="none"/>'),
    Setup: cub('#d3c69b', '#a08f62', '#7d6e47', '<path d="M4.2.5h3v3.4H9L5.7 7.2 2.4 3.9h1.8z" fill="#c8391f" stroke="#6e1a0c" stroke-width=".5"/><path d="M8.6 9.4 11 11.6l1.3-1.2.9 4.8-5-.6 1.4-1.4-2.2-2.2z" fill="#4fb02c" stroke="#235a10" stroke-width=".5"/>'),
    Solution: cub('#d3c69b', '#a08f62', '#7d6e47', '<rect x="7" y="4.6" width="8.4" height="11" rx=".8" fill="#cfe0f4" stroke="#33568a" stroke-width=".8"/><rect x="8.4" y="6" width="5.6" height="2.2" fill="#fff" stroke="#33568a" stroke-width=".5"/><path d="M8.6 10h1.3M10.6 10h1.3M12.6 10h1.3M8.6 12h1.3M10.6 12h1.3M12.6 12h1.3M8.6 14h1.3M10.6 14h1.3M12.6 14h1.3" stroke="#33568a" stroke-width="1.1"/>'),
    Results: ring + '<path d="M8 1 14.5 4.3V11.7L8 15 1.5 11.7V4.3zM1.5 4.3 8 7.6l6.5-3.3M8 7.6V15" fill="none" stroke="#1d2a55" stroke-width=".6"/>'
  };
  const gray = x => '<rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="#6d7276"/>' + x;
  CI['External Data'] = gray('<path d="M4 5h8M4 8h8M4 11h8" stroke="#fff" stroke-width="1.3"/>');
  CI['External Model'] = CI.Model;
  CI.Mesh = cub('#cfc9a0', '#8f9a6a', '#6d7848', '<path d="M1.5 8 8 11.3 14.5 8M4.8 6v7.3M11.2 6v7.3" stroke="#33381d" stroke-width=".6" fill="none"/>');
  CI['Material Designer'] = cub('#d97fb0', '#8a4fae', '#4d5fc0');
  CI['System Coupling'] = gray('<circle cx="6" cy="8" r="3" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="10" cy="8" r="3" fill="none" stroke="#fff" stroke-width="1.2"/>');
  const GL = { Coupled: 'M4 5h5v5H4zM7 7h5v5H7z', Acoustics: 'M4 6v4M6.5 4.5v7M9.5 5.5c1.2 1.4 1.2 3.6 0 5M11.5 4c2 2.4 2 5.6 0 8', Electric: 'M9 3 5.5 8.5h4.5L7 13', Thermal: 'M8 3.5v6M8 12v.2', Substructure: 'M4 4h8v8H4zM4 8h8M8 4v8', Buckling: 'M8 3c4 3-4 6 0 10M5 3h6M5 13h6', Explicit: 'M4 12 8 4l1.5 4L12 5', Random: 'M3.5 9l1.6-4 1.6 6 1.6-5 1.6 4 1.6-5 1 3', Harmonic: 'M3 8c1.6-5 3.4-5 5 0s3.4 5 5 0', Response: 'M4 12V9M6.7 12V5M9.3 12V7M12 12V4', Modal: 'M4 4v5M6.7 4v3M9.3 4v3M12 4v5M8 8v4', Optimization: 'M3.5 11.5 7 6l3 3 2.5-4.5', Rigid: 'M4 11 8 5l4 6M3.5 12.5h9', Transient: 'M3.5 11.5h9M5 4v4M8 5.5v3M11 4v4', Static: 'M3.5 11.5h9M5 4.5v4M8 4.5v4M11 4.5v4' };
  const sysI = n => {
    if (CI[n]) return CI[n];
    const c = /Coupled/.test(n) ? '#d9a532' : /Acoustics/.test(n) ? '#8d5fc0' : /Thermal-E/.test(n) ? '#cf7430' : /Thermal/.test(n) ? '#c53d26' : /Electric/.test(n) ? '#d78b2c' : /Substr/.test(n) ? '#857465' : '#55a81c', k = Object.keys(GL).find(k => n.includes(k));
    return `<rect x="1" y="1" width="14" height="14" rx="2.4" fill="${c}" stroke="#0005" stroke-width=".7"/><rect x="1.8" y="1.6" width="12.4" height="5" rx="1.8" fill="#fff" opacity=".28"/><path d="${GL[k]}" stroke="#fff" stroke-width="${k === 'Thermal' ? 2.2 : 1.3}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
  };
  /* 셀 상태: ok 최신, qf 입력 필요, q 앞 셀 기다림, rf Refresh 필요, up 앞 셀이 바뀜 */
  const QM = 'M3.4 5.6C3.4 2.6 5.6 1.2 8.2 1.2s4.9 1.4 4.9 3.9c0 3-3.2 2.9-3.2 5.1H6.6C6.6 7.3 9.5 7 9.5 5.3c0-.8-.6-1.2-1.4-1.2-.9 0-1.5.5-1.5 1.5zM6.6 11.6h3.3v3H6.6z';
  const ST = {
    ok: '<path d="M2.5 8.8 6.2 12.6 14 3.6" fill="none" stroke="#6b9a2c" stroke-width="2"/>',
    qf: `<path d="${QM}" fill="#2a7de1" stroke="#1556ab" stroke-width=".7"/>`,
    q: `<path d="${QM}" fill="#fff" stroke="#2a78d6" stroke-width="1.1"/>`,
    rf: '<g fill="#5aa52a" stroke="#2f6a10" stroke-width=".5"><path id="" d="M2 7.2C2.4 3.2 7 .8 11 3.2L12.8 1.4 13.4 7.2 7.800 6.400 9.400 4.800C7.200 3.600 4.800 4.800 4.600 7.200z"/><path transform="rotate(180 8 8)" d="M2 7.2C2.4 3.2 7 .8 11 3.2L12.8 1.4 13.4 7.2 7.800 6.400 9.400 4.800C7.200 3.600 4.800 4.800 4.600 7.200z"/></g>'.replace(' id=""', ''),
    up: '<path d="M6 9.6 8.6 12.400 14.600 5.800" fill="none" stroke="#6b9a2c" stroke-width="2"/><path d="M5 .6 9 4.700H6.800V7.600H3.200V4.700H1z" fill="#f2a52a" stroke="#a8660a" stroke-width=".5"/>'
  };
  const at16 = (b, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const ROWS = ['Engineering Data', 'Geometry', 'Model', 'Setup', 'Solution', 'Results'];
  /* 카드 하나. st 상태 여섯 개, sh 앞 시스템과 나눠 쓰는 줄(회색), sel 고른 줄 번호 */
  const card = (x, abc, name, st, sh, sel, pa) => {
    const y = CY, h = CR * (pa ? 8 : 7) + 22, N = 22;
    let o = `<path d="M${x + 5},${y + h}h${CW - 5}V${y + 5}h5V${y + h + 5}H${x + 5}z" fill="#dcdcdc"/><rect x="${x}" y="${y}" width="${CW}" height="${h}" fill="#e6e6e6"/>` + (sel ? `<rect x="${x + N}" y="${y}" width="${CW - N}" height="22" fill="#f2c45c"/>` : '') + `<path d="M${x + 6},${y + 8}h10l-5,6z" fill="#000"/><text x="${x + N + (CW - N) / 2}" y="${y + 16}" text-anchor="middle">${abc}</text>`;
    [name, ...ROWS, ...(pa ? ['Parameters'] : [])].forEach((n, i) => {
      const yy = y + 22 + CR * i, g = sh && i > 0 && i < 4, on = sel === i + 1;
      o += `<rect x="${x + N}" y="${yy}" width="${CW - N}" height="${CR}" fill="${i ? g ? '#d3d3d3' : '#fff' : '#4f81bd'}"/>` + (on ? `<rect x="${x}" y="${yy}" width="${N}" height="${CR}" fill="#f2c45c"/>` : '')
        + `<path d="M${x},${yy}h${CW}" stroke="#b5b5b5"/><text x="${x + N / 2}" y="${yy + 16.5}" text-anchor="middle">${i + 1}</text>${at16(i ? CI[n] : sysI(n), x + N + 5, yy + 4)}<text x="${x + N + 29}" y="${yy + 16.5}" style="fill:${i ? '#000' : '#fff'}">${n}</text>`
        + (i && i < 7 ? at16(ST[st[i - 1]], x + CW - 34, yy + 4.5, .94) + `<path d="M${x + CW - 3},${yy + CR - 10}v8h-8z" fill="#0a1ee6"/>` : '') + (on ? `<rect x="${x + N + 1}" y="${yy + 1}" width="${CW - N - 2}" height="${CR - 2}" fill="none" stroke="#1b2f6b" stroke-width="2"/>` : '')
    });
    return o + `<path d="M${x + N},${y}v${h}" stroke="#b5b5b5"/><rect x="${x}" y="${y}" width="${CW}" height="${h}" fill="none" stroke="#b5b5b5"/><text x="${x + CW / 2}" y="${y + h + 22}" text-anchor="middle">${name}</text>`
  };
  CI.Parameters = '<path d="M2 3.5h7.5v7.5H2z" fill="none" stroke="#c0392b" stroke-width="1.1"/><path d="M8.5 7.2V14.3M8.5 7.2h3.2a2 2 0 0 1 0 4H8.5" fill="none" stroke="#c0392b" stroke-width="1.5"/><path d="M4 5.8h3.4M5.6 4.2l1.8 1.6-1.8 1.6" stroke="#c0392b" stroke-width="1" fill="none"/>';
  /* Parameter Set 막대: 카드 아래, Parameters 줄로 들어가는 화살표 */
  const pbar = () => { const by = CY + CR * 8 + 22 + 78, ry = CY + 22 + CR * 7 + CR / 2, lx = CX - 24; return `<path d="M${lx},${by}V${ry}H${CX - 2}" fill="none" stroke="#a83232" stroke-width="1.2"/><path d="M${CX - 8},${ry - 4}l7,4-7,4z" fill="#a83232"/><rect x="${CX - 30}" y="${by}" width="244" height="20" fill="#fff" stroke="#8a8a8a"/>${at16(CI.Parameters, CX - 25, by + 2)}<text x="${CX - 4}" y="${by + 14.5}">Parameter Set</text>` };
  const rowY = n => SY + CY + 22 + CR * (n - 1) + CR / 2, cellX = SX + CX + 100;
  const linkSvg = () => {
    const a = CX + CW, b = a + CG, f = n => rowY(n) - SY;
    return [2, 3, 4].map(n => `<path d="M${a},${f(n)}H${b}" stroke="#4a4aa8" stroke-width="1.4"/><rect x="${b - 10}" y="${f(n) - 5}" width="10" height="10" fill="#00008b"/>`).join('') + `<path d="M${a},${f(6)}C${a + 40},${f(6)} ${b - 46},${f(5)} ${b - 6},${f(5)}" fill="none" stroke="#e86be8" stroke-width="1.4"/><rect x="${b - 9}" y="${f(5) - 4.5}" width="9" height="9" rx="2" fill="#e43be4"/>`
  };
  const FI = {
    nw: '<path d="M3 1.5h7l3 3v10H3z" fill="#fff" stroke="#5f7fa8"/><path d="M2 2.5l1.5 1.5M4 .5v2M.5 4h2" stroke="#e8a21a" stroke-width="1.3"/>',
    op: '<path d="M1 4h5l1.5 1.5H14V13H1z" fill="#e0a52c" stroke="#8a6012" stroke-width=".7"/><path d="M1 13 3.5 7.5H16L13.5 13z" fill="#f7d470" stroke="#8a6012" stroke-width=".7"/>',
    sv: '<path d="M1.5 1.5h12l1 1v12h-13z" fill="#4667b4" stroke="#20356f" stroke-width=".7"/><rect x="4" y="1.8" width="8" height="5" fill="#eef2fb"/><rect x="4.5" y="9.5" width="7" height="5" fill="#cfd8ec"/>',
    gl: '<circle cx="8" cy="8" r="6.5" fill="#b9bcbf" stroke="#8b8f93"/><path d="M1.5 8h13M8 1.5c4 4 4 9 0 13M8 1.5c-4 4-4 9 0 13" stroke="#e8eaeb" fill="none"/>',
    pj: '<path d="M2 1.5h12v13H2z" fill="#f4f1e6" stroke="#8b8775"/><path d="M8 1.5v13M8 8h6" stroke="#8b8775"/>',
    rc: '<path d="M1 8h4M11 8h4" stroke="#777" stroke-width="1.6"/><circle cx="6.5" cy="8" r="2" fill="none" stroke="#777" stroke-width="1.3"/><circle cx="10" cy="8" r="2" fill="none" stroke="#777" stroke-width="1.3"/>',
    rp: '<path d="M3 1.5h7l3 3v10H3z" fill="#fff" stroke="#777"/><path d="M5.5 8a2.6 2.6 0 0 1 5-.8M10.5 9.5a2.6 2.6 0 0 1-5 .8" stroke="#4d9a24" stroke-width="1.4" fill="none"/>',
    ud: '<path d="M9.5 1 3.5 9H8l-2 6 7-8.5H8.5z" fill="#f4c020" stroke="#9a7205" stroke-width=".7"/>',
    st: '<path d="M1.5 1.5H7V7H1.500zM9 1.500h5.500V7H9zM1.500 9H7v5.500H1.500zM9 9h5.500v5.500H9z" fill="#3b3f44"/>',
    fl: '<path d="M1.5 2h13l-5 6.500V14l-3-1.800V8.500z" fill="#4a90e2" stroke="#1f5aa5" stroke-width=".7"/>',
    lt: '<path d="M5 1h6v14H5z" fill="#555"/><circle cx="8" cy="11.5" r="2.3" fill="#35d04b"/><circle cx="8" cy="4.5" r="2" fill="#333"/>',
    jm: '<rect x="1" y="3" width="14" height="10" fill="#5d6b78"/><path d="M3 10l3-4 3 3 4-4" stroke="#b8e0c8" fill="none" stroke-width="1.3"/>',
    hp: '<rect x="1" y="2" width="14" height="9.5" fill="#2a6f9c" stroke="#123a55"/><path d="M5 14h6M8 11.5V14" stroke="#123a55" stroke-width="1.4"/>',
    pg: '<rect x="1" y="5" width="14" height="6" fill="#fff" stroke="#888"/><rect x="2" y="6" width="5" height="4" fill="#3fb34f"/>',
    ms: '<path d="M1 4h14v9H1z" fill="#f2d078" stroke="#8a6a1c" stroke-width=".8"/><path d="M1 4l7 5 7-5" fill="none" stroke="#8a6a1c" stroke-width=".8"/>'
  };
  FI.sa = FI.sv + '<path d="M8 15l1-3 5-5 2 2-5 5z" fill="#f3c24a" stroke="#6d4d0c" stroke-width=".6"/>';
  FI.im = `<rect x="5" y="1.5" width="9.5" height="13" fill="#fff" stroke="#5f6f8a"/><g transform="translate(0 5) scale(.62)">${FI.sv}</g><path d="M8 6.5h4.5M10.5 4.5l2 2-2 2" stroke="#c03a20" stroke-width="1.4" fill="none"/>`;
  FI.dn = FI.op + '<path d="M10 1v5M7.8 4 10 6.5 12.2 4" stroke="#2f9b47" stroke-width="1.6" fill="none"/>';
  FI.upl = FI.sv + '<path d="M11 8V2.500M8.800 4.800 11 2.300l2.200 2.500" stroke="#2f9b47" stroke-width="1.6" fill="none"/>';
  /* Engineering Data · Parameter Set 탭 아이콘 (직접 그림) */
  FI.mt = '<path d="M7.5 2H14v6.5L7.8 14.7 1.3 8.2z" fill="#e7d7e6" stroke="#7a5a7a" stroke-width=".8"/><circle cx="11.2" cy="4.8" r="1.2" fill="#fff" stroke="#7a5a7a" stroke-width=".7"/><path d="M5 8.2l3 3M6.6 6.6l3 3" stroke="#a0809e" stroke-width=".8"/>';
  FI.ud2 = `<g transform="translate(-2.5 0) scale(.85)">${FI.ud}</g><g transform="translate(4 1) scale(.85)">${FI.ud}</g>`;
  FI.tp = '<path d="M2 1.5h12v13H2z" fill="#fff" stroke="#8193ad"/><path d="M2 5h12M2 8.5h12M6 1.5v13" stroke="#cdd6e3" stroke-width=".8"/><path d="M3.5 13 13 3" stroke="#3567c0" stroke-width="1.3"/><circle cx="3.6" cy="12.8" r="1.4" fill="#d23b2b"/>';
  FI.tb = '<rect x="1.5" y="2.5" width="13" height="11" fill="#fff" stroke="#6f82a3"/><path d="M1.5 6h13M1.5 9.5h13M6 2.5v11M10.3 2.5v11" stroke="#6f82a3" stroke-width=".8"/><rect x="1.5" y="2.5" width="13" height="3.5" fill="#9fb8de"/>';
  FI.cw = ['#e23b2e', '#f2b31c', '#5bbd36', '#2f7ae0', '#8a4fc8'].map((c, i) => { const a = i * 72 * Math.PI / 180, b = (i + 1) * 72 * Math.PI / 180; return `<path d="M8 8L${(8 + 6.5 * Math.sin(a)).toFixed(2)} ${(8 - 6.5 * Math.cos(a)).toFixed(2)}A6.5 6.5 0 0 1 ${(8 + 6.5 * Math.sin(b)).toFixed(2)} ${(8 - 6.5 * Math.cos(b)).toFixed(2)}z" fill="${c}"/>` }).join('') + '<circle cx="8" cy="8" r="2.4" fill="#fff"/>';
  FI.sx = '<circle cx="8" cy="8" r="6.8" fill="#2fa64a" stroke="#1d6a2e" stroke-width=".6"/><path d="M5.2 5.2l5.6 5.6M10.8 5.2l-5.6 5.6" stroke="#fff" stroke-width="1.8"/>';
  FI.lk = '<rect x="1.5" y="5.2" width="7.5" height="5.6" rx="2.8" fill="none" stroke="#2f62b4" stroke-width="1.5"/><rect x="7" y="5.2" width="7.5" height="5.6" rx="2.8" fill="none" stroke="#2f62b4" stroke-width="1.5"/>';
  FI.pe = `<g transform="scale(.95)">${'<path d="M2 3.5h7.5v7.5H2z" fill="none" stroke="#c0392b" stroke-width="1.1"/><path d="M8.5 7.2V14.3M8.5 7.2h3.2a2 2 0 0 1 0 4H8.5" fill="none" stroke="#c0392b" stroke-width="1.5"/>'}</g>`;
  FI.pi = '<path d="M7 3v11M7 3h3.4a2.3 2.3 0 0 1 0 4.6H7" fill="none" stroke="#c0392b" stroke-width="1.6"/><path d="M1 6.5h4.2M3.4 4.4l2 2.1-2 2.1" stroke="#c0392b" stroke-width="1.1" fill="none"/>';
  FI.po = '<path d="M3 3v11M3 3h3.4a2.3 2.3 0 0 1 0 4.6H3" fill="none" stroke="#c0392b" stroke-width="1.6"/><path d="M9.5 10.5h4.2M11.8 8.4l2 2.1-2 2.1" stroke="#c0392b" stroke-width="1.1" fill="none"/>';
  FI.pc1 = '<path d="M2.5 2v12M7 2v12M11.5 2v12" stroke="#8a8a8a"/><path d="M2.5 4 7 9l4.5-5M2.5 7l4.5 4 4.5-6M2.5 11 7 5l4.5 6" stroke="#2a62c9" stroke-width="1" fill="none"/><path d="M2.5 9 7 13l4.5-4" stroke="#d23b2b" stroke-width="1" fill="none"/>';
  FI.pc2 = '<path d="M2 1.5v13h12.5" stroke="#555" fill="none"/><path d="M3 12 6.5 6.5 9.5 9 14 3" stroke="#d23b2b" stroke-width="1.4" fill="none"/>';
  /* Geometry 셀을 골랐을 때의 Properties. 1/0 은 체크 상자, ▾ 는 고르는 칸 */
  const PG = [['General'], ['Component ID', 'Geometry'], ['Directory Name', 'SYS'], ['Notes'], ['Notes', ''], ['Used Licenses'], ['Last Update Used Licenses', ''], ['Basic Geometry Options'], ['Solid Bodies', 1], ['Surface Bodies', 1], ['Line Bodies', 0], ['Parameters', 'Independent▾'], ['Parameter Key', 'ANS;DS'], ['Attributes', 0], ['Named Selections', 0], ['Material Properties', 0], ['Advanced Geometry Options'], ['Analysis Type', '3D▾'], ['Use Associativity', 1], ['Import Coordinate Systems', 0], ['Import Work Points', 0], ['Reader Mode Saves Updated File', 0], ['Import Using Instances', 1], ['Smart CAD Update', 1], ['Compare Parts On Update', 'No▾'], ['Enclosure and Symmetry Processing', 1], ['Decompose Disjoint Geometry', 1], ['Clean Geometry On Import', 0], ['Stitch Surfaces On Import', 'None▾'], ['Mixed Import Resolution', 'None▾'], ['Import Facet Quality', 'Source▾']];
  const CSS = `
.pdg{background:#f0f0f0;color:#000;font:12.5px/1.25 "Segoe UI",Pretendard,sans-serif}
.pdg .ww{position:absolute;inset:0 0 28px;background:#f0f0f0}
.pdg .ttl{height:24px;display:flex;align-items:center;gap:8px;background:#fff;font-size:12.5px;padding:0 8px;white-space:nowrap}
.pdg .ttl .ctx{background:#cfe3f5;color:#1d5a91;padding:3px 18px;height:24px;margin-left:70px}
.pdg .ttl .wc{margin-left:auto;letter-spacing:18px;color:#333}
.pdg .tbs{height:22px;display:flex;background:#fff;border-bottom:1px solid #d0d0d0}
.pdg .tbs span{padding:2px 14px;font-size:12.5px;white-space:nowrap}
.pdg .tbs .file{background:#1979ca;color:#fff}.pdg .tbs .on{background:#f5f6f7;border:1px solid #d0d0d0;border-bottom:0;height:23px}
.pdg .tbs .ql{margin-left:auto;margin-right:8px;border:1px solid #c4c4c4;color:#8a8a8a;width:130px;height:16px;margin-top:2px;padding:0 6px;font-size:11.5px}
.pdg .rib{height:76px;background:#f5f6f7;border-bottom:1px solid #c8c8c8;display:flex;overflow:hidden}
.pdg .rg{display:flex;flex-direction:column;border-right:1px solid #d5d5d5;padding:3px 6px 0;flex:none}
.pdg .rg .rb{display:flex;gap:5px;flex:1}.pdg .rg .rn{font-size:11px;color:#666;text-align:center;height:15px}
.pdg .rbig{display:flex;flex-direction:column;align-items:center;font-size:11.5px;line-height:1.08;text-align:center;padding:1px 3px;min-width:40px;height:56px;border:1px solid transparent}
.pdg .rbig svg{width:26px;height:26px;margin-bottom:2px;flex:none}
.pdg .rcol{display:flex;flex-direction:column;gap:1px}
.pdg .rsm{display:flex;align-items:center;gap:3px;font-size:11.5px;white-space:nowrap;height:17px;padding:0 2px}
.pdg .rsm svg,.pdg .gtb svg{width:15px;height:15px;flex:none}
.pdg .rbig.hot{background:#cde6f7;border-color:#7ab3dc}
.pdg .pn{position:absolute;background:#fff;border:1px solid #b9b9b9;overflow:hidden}
.pdg .ph{height:20px;background:#eef0f2;display:flex;align-items:center;gap:6px;padding:0 5px;font-size:12.5px;border-bottom:1px solid #d5d5d5;white-space:nowrap}
.pdg .ph i{flex:1;height:5px;background-image:radial-gradient(#b5b5b5 1px,transparent 1px);background-size:4px 3px}
.pdg .osr{height:24px;display:flex;gap:4px;padding:3px 5px}.pdg .osr b{font-weight:400;border:1px solid #bbb;height:18px;padding:0 5px;font-size:12px;color:#222;width:74px}.pdg .osr b+b{flex:1;color:#8a8a8a}
.pdg .otr{position:absolute;left:0;right:0;top:46px;bottom:0;overflow:hidden}
.pdg .otr div{position:absolute;left:0;height:${RH}px;display:flex;align-items:center;gap:3px;white-space:nowrap;font-size:12.5px}
.pdg .otr div svg{width:15px;height:15px;flex:none}
.pdg .otr u{position:absolute;text-decoration:none}.pdg .otr u.h{border-top:1px dotted #909090;height:0}.pdg .otr u.v{border-left:1px dotted #909090;width:0}
.pdg .otr .tw{width:9px;height:9px;border:1px solid #808080;background:#fff;font:9px/7px Consolas,monospace;text-align:center;flex:none;z-index:1}
.pdg .otr .s{width:11px;font:700 11px/12px "Segoe UI";text-align:center;flex:none;font-style:normal}.pdg .otr i.k{color:#0a9a0a!important}.pdg .otr i.q{color:#1d4fa3!important}.pdg .otr i.b{color:#e0a400!important}
.pdg .otr span.on{background:#cde6f7;outline:1px solid #7ab3dc}.pdg .otr span{padding:0 2px}
.pdg .dtl{position:absolute;left:0;right:0;top:21px;bottom:0;overflow:hidden;font-size:12px}
.pdg .dtl div{height:${KH}px;display:grid;grid-template-columns:13px 128px 1fr;white-space:nowrap}
.pdg .dtl div>*{border-bottom:1px solid #c6c6c6;border-right:1px solid #c6c6c6;padding:1px 4px;overflow:hidden;font-style:normal;font-weight:400}
.pdg .dtl div>i{border:0;padding:0;font:9px/16px Consolas,monospace;text-align:center}.pdg .dtl div>i em{display:inline-block;width:9px;height:9px;border:1px solid #808080;line-height:7px;font-style:normal}
.pdg .dtl div.cat{grid-template-columns:13px 1fr}.pdg .dtl div.cat>b{font-weight:700;letter-spacing:.4px}
.pdg .dtl span{background:#e9e9e9}.pdg .dtl .in span{background:#fff}.pdg .dtl .ed span{background:#ffff00}.pdg .dtl .dn span{background:#fff;font-weight:600;color:#12406e}
.pdg .dtl .ap span{display:flex;gap:2px;padding:0;background:#fff}.pdg .dtl .ap span em{flex:1;text-align:center;border:1px solid #9a9a9a;background:#e6e6e6;font-style:normal;line-height:15px}
.pdg .gtb{position:absolute;display:flex;align-items:center;gap:6px;background:#f0f0f0;font-size:12px;white-space:nowrap;overflow:hidden;padding:0 8px}
.pdg .gtb .sl{background:#cde6f7;outline:1px solid #7ab3dc;display:flex}.pdg .gtb u{width:1px;height:16px;background:#bdbdbd}.pdg .gtb span{display:flex}
.pdg svg.gv{position:absolute;background:#fff}.pdg svg.gv text{font:13px "Segoe UI",Pretendard,sans-serif}
.pdg .wks{position:absolute;background:#fff;border:1px solid #b9b9b9;display:none;padding:14px 18px;font:12.5px/20px Consolas,"JetBrains Mono",monospace;white-space:pre;overflow:hidden}
.pdg .wks b{display:block;font:700 13.5px/24px "Segoe UI",sans-serif}
.pdg .tbl{position:absolute;left:0;right:0;top:21px;bottom:0;background:#a0a0a0;overflow:hidden}
.pdg .tbl table{border-collapse:collapse;font-size:11.8px;background:#e6ebf1}.pdg .tbl td{border:1px solid #bcc5cf;padding:1px 8px;height:15px;white-space:nowrap}.pdg .tbl tr:first-child td{background:#f4f4f4;color:#a01818}.pdg .tbl td:first-child{background:#f4f4f4;color:#333;padding:1px 5px}
.pdg .sta{position:absolute;left:0;right:0;bottom:0;height:20px;background:#0f76c8;color:#fff;display:flex;align-items:center;gap:26px;padding:0 10px;font-size:12px;white-space:nowrap}.pdg .sta em{margin-left:auto;font-style:normal}
.pdg .w-act{position:absolute;left:0;right:0;bottom:0;height:28px;background:#2e3a31;color:#fff;font:600 13px/28px "Segoe UI",Pretendard,sans-serif;padding:0 12px;white-space:pre;overflow:hidden}
.pdg .w-bar{position:absolute;left:470px;top:340px;width:370px;border:1px solid #6f8fb0;background:#f0f0f0;font-size:12.5px;box-shadow:0 12px 30px -10px #0009;opacity:0;pointer-events:none}
.pdg .w-bar h6{margin:0;background:#fff;font:400 12.5px/24px "Segoe UI";padding:0 8px}.pdg .w-bar p{margin:8px 12px 4px}.pdg .w-bar u{display:block;height:16px;margin:0 12px 10px;border:1px solid #9aa;background:#e6e6e6;text-decoration:none}.pdg .w-bar i{display:block;height:100%;width:0;background:#06b025}
.pdg .w-bar em{display:block;width:120px;margin:0 12px 12px auto;text-align:center;border:1px solid #adadad;background:#e1e1e1;font-style:normal;line-height:20px}
.pdg .mnu{position:absolute;background:#f9f9f9;border:1px solid #a8a8a8;box-shadow:3px 4px 8px -2px #0006;padding:2px;font-size:12.5px;z-index:5}
.pdg .mnu div{height:20px;line-height:20px;padding:0 22px 0 26px;white-space:pre;position:relative}.pdg .mnu div.on{background:#cde6f7}.pdg .mnu hr{margin:3px 2px 3px 24px;border:0;border-top:1px solid #d7d7d7;height:0}.pdg .mnu div b{position:absolute;right:6px;font-weight:400}
.pdg .wb{font:11.5px/1.25 Tahoma,"Segoe UI",Pretendard,sans-serif}.pdg .wb .crd text{font:11.8px Tahoma,"Segoe UI",sans-serif}
.pdg .wb .ttl{background:#f3f3f3;font-size:12px}.pdg .wb .ttl svg{width:15px;height:15px}
.pdg .wmn{height:22px;display:flex;gap:22px;padding:0 14px;align-items:center}
.pdg .wq{height:24px;display:flex;align-items:center;gap:9px;padding:0 14px}.pdg .wq svg,.pdg .wtt svg,.pdg .wtb svg{width:16px;height:16px;flex:none}
.pdg .wtt{height:26px;display:flex;align-items:flex-end;gap:9px;padding:0 10px}.pdg .wtt svg{margin-bottom:5px}.pdg .wtt span{height:22px;padding:0 18px 0 22px;background:#d6d6d6;display:flex;gap:6px;align-items:center;clip-path:polygon(0 100%,14px 0,calc(100% - 12px) 0,100% 100%);margin-right:-12px}.pdg .wtt span svg{width:14px;height:14px;margin:0}.pdg .wtt .on{background:#fff}
.pdg .wtb{height:26px;box-sizing:border-box;border:1px solid #cfcfcf;border-width:1px 0;display:flex;gap:10px;align-items:center;padding:0 10px;white-space:nowrap}.pdg .wtb span{display:flex;gap:4px;align-items:center}.pdg .wtb u{width:1px;height:17px;background:#b5b5b5}.pdg .wtb .no{color:#9a9a9a}.pdg .wtb .no svg{opacity:.45;filter:grayscale(1)}
.pdg .wb .ph{height:20px;border:0;background:linear-gradient(90deg,#828282,#a9a9a9 60%,#d6d6d6);color:#fff;font-size:11.5px}.pdg .wb .ph i{visibility:hidden}.pdg .wb .ph b{color:#111;font-weight:400;letter-spacing:6px;margin-right:-4px}.pdg .wb .ph.act{background:linear-gradient(90deg,#00007f,#3d6fa8 45%,#a6cdf0)}
.pdg .tlb{position:absolute;left:3px;right:3px;top:21px;bottom:24px;overflow:hidden}.pdg .tlb div{height:${TR}px;box-sizing:border-box;padding-left:6px;white-space:nowrap;display:flex;gap:8px;align-items:center}.pdg .tlb div svg{width:15px;height:15px;flex:none}.pdg .tlb div.c{background:linear-gradient(#f4f4f4,#b9b9b9);border:1px solid #9c9c9c;gap:6px}.pdg .tlb div.c i{width:9px;height:9px;border:1px solid #444;font:9px/8px Consolas,monospace;text-align:center}.pdg .tlb div.on{background:#3296fa;color:#fff}
.pdg .tbf{position:absolute;left:0;right:0;bottom:0;height:23px;background:#f0f0f0;display:flex;align-items:center;padding:0 10px}.pdg .tbf svg{width:15px;height:15px}.pdg .tbf em{margin-left:auto;font-style:normal;color:#1a1ae0}
.pdg .wb .sta{background:#f0f0f0;color:#111;font-size:11.3px;gap:6px}.pdg .wb .sta svg{width:14px;height:14px}.pdg .wb .sta span{display:flex;gap:4px;align-items:center}.pdg .wb .sta .bx{background:#dcdcdc;border:1px solid #c2c2c2;padding:0 6px;height:17px}
.pdg .drp{position:absolute;display:none;border:2px solid #22a03c;color:#13802a;background:#f3fff3b0;font-weight:700;z-index:3;align-items:center;justify-content:center;text-align:center;box-sizing:border-box}.pdg .drp.r{border-color:#d02020;color:#d02020;background:#fff4f4d0}
.pdg .drg{position:absolute;border:1.5px solid #2f9b47;color:#23743a;background:#ffffffd0;padding:3px 8px;font-size:12.5px;display:none;z-index:4}
.pdg .etb{position:absolute;left:0;right:0;top:21px;border-collapse:collapse;width:100%;font-size:11.6px;table-layout:fixed}.pdg .etb td{border:1px solid #bdbdbd;height:21px;box-sizing:border-box;padding:0 6px;white-space:nowrap;overflow:hidden;background:#fff}.pdg .etb td:first-child{background:#eceff2;text-align:center;width:26px;padding:0;color:#444}.pdg .etb tr.l td{background:#e9e9e9;text-align:center}.pdg .etb tr.h td{background:#a6caf0;text-align:center}.pdg .etb tr.on td{background:#cde6f7}.pdg .etb tr.m td{height:44px}.pdg .etb tr.m.on td{background:#fff}.pdg .etb tr.m.on td:first-child{background:#e3c46c}.pdg .etb tr.m.on td:nth-child(2){background:#aab4d6;outline:2px solid #222;outline-offset:-2px}.pdg .etb td.ds{white-space:normal;font-size:10.5px;line-height:12px}.pdg .etb td svg{width:14px;height:14px;vertical-align:-3px}.pdg .etb .gx{display:inline-block;width:9px;height:9px;border:1px solid #555;font:9px/8px Consolas,monospace;text-align:center;margin-right:6px;vertical-align:0}.pdg .etb.e3 td,.pdg .etb.po td{text-align:center}.pdg .etb.po td:nth-child(2){text-align:left}.pdg .etb td.y{background:#ffef9e}.pdg .etb tr.g td{background:#8c8c8c;color:#fff}.pdg .etb tr.g td:first-child{color:#111;background:#eceff2}.pdg .etb.gpt td{height:19px;font-size:11px;padding:0 4px}.pdg .etb em{float:right;font-style:normal;font-size:8px;line-height:13px;border:1px solid #999;background:#e4e4e4;padding:0 2px;margin-right:-3px}.pdg .etb .ck{display:block;width:10px;height:10px;border:1px solid #777;margin:0 auto;font:700 10px/10px Arial;text-align:center;background:#fff;color:#2a5ca8}.pdg .etb td svg{width:14px;height:14px;vertical-align:-2px;margin-right:4px}.pdg .etb td.y{background:#fff36b}
.pdg .dlg{position:absolute;left:420px;top:210px;width:560px;height:330px;background:#fff;border:1px solid #6f8fb0;box-shadow:0 14px 34px -10px #000a;z-index:6;display:none;font-size:12.5px}.pdg .dlg h6{margin:0;font:400 12.5px/28px "Segoe UI";padding:0 10px;border-bottom:1px solid #ddd}.pdg .dlg .fl{position:absolute;left:150px;right:0;top:34px;bottom:80px;padding:6px 12px}.pdg .dlg .sd{position:absolute;left:0;width:148px;top:34px;bottom:80px;border-right:1px solid #ddd;padding:6px 12px;line-height:24px;color:#333}.pdg .dlg .fl div{height:24px;line-height:24px;padding:0 6px;display:flex;gap:6px;align-items:center}.pdg .dlg .fl svg{width:16px;height:16px}.pdg .dlg .fl div.on{background:#cde6f7}
.pdg .dlg .ft{position:absolute;left:0;right:0;bottom:0;height:78px;background:#f0f0f0;padding:10px 14px}.pdg .dlg .ft p{margin:0 0 8px;display:flex;gap:8px}.pdg .dlg .ft p b{flex:1;font-weight:400;background:#fff;border:1px solid #aaa;padding:1px 6px;height:18px}.pdg .dlg .ft em{float:right;width:84px;text-align:center;border:1px solid #adadad;background:#e1e1e1;font-style:normal;line-height:21px;margin-left:8px}.pdg .dlg .ft em:last-child{border-color:#0078d7}
.pdg .txw{position:absolute;inset:0 0 28px;background:#e9ecef;display:none}`;
  PDEMO.eduwb = function (name, S) {
    PDEMO.eduS[name] = S;
    PDEMO.register(name, function (P) {
      const span = P.span, T = S.T, ANA = (S.title.split(':')[1] || '').split('→')[0].trim(), heat = t => /Thermal/.test(ANA);
      const at = (A, t) => { let r = A[0]; A.forEach(x => { if (t >= x[0]) r = x }); return r };
      const win = t => at(S.win, t)[1];
      /* 트리: 시각 t 에 보이는 줄과 자리 */
      const vis = t => { const v = []; S.tree.forEach((n, i) => { if (t >= n[3] && t < n[4]) v.push(i) }); return v };
      const treeY = (t, i) => OY + RH * (vis(t).indexOf(i) + 1) + RH / 2, treeX = i => 30 + S.tree[i][0] * 19 + 45;
      const kids = (v, k) => k + 1 < v.length && S.tree[v[k + 1]][0] > S.tree[v[k]][0];
      const icon = n => { const l = n[1], k = n[2]; return k === 'pj' ? 'model' : k === 'geo' ? (/Point Mass/.test(l) ? 'mass' : /^Part/.test(l) ? 'part' : 'geom') : k === 'body' ? 'shade2' : k === 'mat' ? 'mat' : k === 'cs' ? (/Named/.test(l) ? 'nsf' : /^Holes/.test(l) ? 'nsface' : 'cs') : k === 'con' ? (/^Connections/.test(l) ? 'conn' : /Contact/.test(l) ? 'contact' : /^Bolt/.test(l) ? 'beam' : /Remote|center/.test(l) ? 'pan' : 'jointi') : k === 'mesh' ? (/Sizing/.test(l) ? 'showmesh' : 'mesh') : k === 'ana' ? (/Modal/.test(l) ? 'modal' : /Harm|Resp/.test(l) ? 'harm' : 'stat') : k === 'set' ? (/Analysis/.test(l) ? 'set' : 'out') : k === 'bc' ? (/Support|Displacement/.test(l) ? 'fix' : /RS /.test(l) ? 'out' : 'acc') : k === 'sol' ? 'sol' : k === 'inf' ? 'solinfo' : k === 'ns' ? 'nsf' : k === 'cmd' ? 'solinfo' : k === 'par' ? 'tab' : 'res' };
      /* Details: 분류 줄을 끼워 넣은 목록 [[분류]|[이름, 값, 시각, 원래 번호]] */
      const det = s => { const n = S.tree[s[2]], set = n && n[2] === 'set', res = n && n[2] === 'res', G = [], o = [], R = s[5].map((r, i) => [...r, i]);
        if (/^Details/.test(s[4]) && !res) S.ev.forEach(z => { if (z[1] < s[1] && z[2] === s[2] && /^Details/.test(z[4])) z[5].forEach(r => { if (r[1] !== null && !s[5].some(a => a[0] === r[0])) { const j = R.findIndex(a => a[0] === r[0]); j < 0 ? R.unshift([r[0], r[1], 0, -1]) : R[j][1] = r[1] } }) });
        R.forEach(r => { if (r[1] === null) return; const c = catOf(r[0], set, res); let g = G.find(x => x[0] === c); if (!g) G.push(g = [c, []]); g[1].push(r) }); G.sort((a, b) => ORD.indexOf(a[0]) - ORD.indexOf(b[0])); G.forEach(g => { o.push([g[0]]); o.push(...g[1]) }); return o };
      const detY = (s, i) => DY + KH * (det(s).findIndex(r => r[3] === i) + .5);
      const toTab = s => /^(Tabular Data|Axial Force)$/.test(s[4]);
      const txt = s => s[5].length && s[5][0][1] === null;
      /* 우클릭 메뉴 상자들: [글 목록, 고른 글, x, y, 열림, 고름] */
      const pick = (L, w) => { const i = L.findIndex(x => x.replace(' ▸', '') === w); return i < 0 ? [[w + '', ...L], 0] : [L, i] };
      const mh = L => L.reduce((a, x) => a + (x === '-' ? 7 : 20), 0) + 6, my = (L, i) => L.slice(0, i).reduce((a, x) => a + (x === '-' ? 7 : 20), 0) + 13;
      const menus = e => {
        const x = e[6]; if (!x || !x.m) return []; const wb = x.wb, p = wb ? null : S.tree[x.p], k = wb ? 'wb' : p[2], t0 = x.t[0], o = []; let X = wb ? cellX : treeX(x.p), Y = wb ? rowY(3) : treeY(t0, x.p);
        const root = wb ? 'wb' : k === 'mesh' ? 'mesh' : k === 'geo' || k === 'body' ? 'geo' : k === 'con' ? 'con' : k === 'sol' ? 'sol' : k === 'res' ? 'ft' : k === 'pj' ? 'mdl' : 'env', ins = { geo: 'igeo', mesh: 'imesh', con: 'icon', sol: heat() ? 'isolh' : 'isol', ft: 'ift', mdl: 'imdl', env: p && /Response Spectrum/.test(p[1]) ? 'irs' : heat() ? 'iheat' : 'ienv' }[root];
        x.m.forEach((w, i) => { const L0 = i === 0 ? M[root] : x.m[i - 1] === 'Insert' ? M[ins] : M[x.m[i - 1]] || [w], [L, j] = pick(L0, w), h = mh(L); let y = i ? Y - 13 : Y; if (y + h > BB) y = BB - h; const wd = Math.max(...L.map(s => s.length)) * 6.6 + 56; o.push([L, j, X, y, x.t[i], x.t[i + 1] === undefined ? x.t[i] + .4 : x.t[i + 1], wd]); Y = y + my(L, j); X += wd - 4 });
        return o
      };
      /* Engineering Data 탭: 실제 2024 R2 의 Properties 줄 구성 (묶음, 줄 번호 건너뜀, 단위 표기) */
      const TBE = TBEL(S.ev.some(e => /^Toolbox > Hyperelastic/.test(e[3])), /Thermal/.test(S.title));
      const UN = { 'kg/m³': 'kg m^-3', 'W/m·°C': 'W m^-1 C^-1', 'J/kg·°C': 'J kg^-1 C^-1', 'MPa⁻¹': 'MPa^-1', '°C': 'C' };
      const fv = v => { const m = String(v).match(/^([−\-\d.,eE+]+) ?(.*)$/) || [0, String(v), '']; return [m[1].replace(/e([+-]?)(\d+)$/i, (z, s, d) => 'E' + (s || '+') + d.padStart(2, '0')), UN[m[2]] || m[2]] };
      const edPrev = s => S.ev.filter(z => z[1] < s[1] && z[2] === s[2] && win(z[1] + .01)[0] === 'e').flatMap(z => z[5]);
      const edList = s => {
        const mat = s && s[2] >= 0 ? S.tree[s[2]][1] : '', R = s ? [...edPrev(s), ...s[5]] : [], steel = mat === 'Structural Steel', th = /Thermal/.test(S.title), used = new Set(), o = [];
        let n = 2; const put = (r, k = 1) => { o.push({ n, ...r }); n += k };
        const fi = re => R.findIndex((r, i) => !used.has(i) && re.test(r[0]));
        const leaf = (i, sub) => { if (i < 0) return; used.add(i); const [v, u] = fv(R[i][1]); put({ txt: R[i][0], sub, val: v, unit: u, src: i, D: !sub, E: !!u, dd: !!u }) };
        put({ txt: 'Material Field Variables', val: 'Table', vic: 1 });
        leaf(fi(/^Density/));
        if (steel) put({ txt: 'Isotropic Secant Coefficient of Thermal Expansion', grp: '+', D: 1 }, 2);
        leaf(fi(/Thermal Conductivity/)); leaf(fi(/Specific Heat/));
        const ey = fi(/^Young/), pr = fi(/^Poisson/);
        if (ey >= 0) {
          put({ txt: 'Isotropic Elasticity', grp: '−', D: 1 }); put({ txt: 'Derive from', sub: 1, val: "Young's Mo...", dd: 1 }); leaf(ey, 1); leaf(pr, 1);
          const E = parseFloat(R[ey][1]), v = pr >= 0 ? parseFloat(R[pr][1]) : 0, u = fv(R[ey][1])[1], g = x => x.toPrecision(5).replace(/\.?0+$/, '').replace(/e\+?(\d+)$/i, (z, d) => 'E+' + d.padStart(2, '0'));
          put({ txt: 'Bulk Modulus', sub: 1, val: g(E / 3 / (1 - 2 * v)), unit: u, E: 1 }); put({ txt: 'Shear Modulus', sub: 1, val: g(E / 2 / (1 + v)), unit: u, E: 1 })
        }
        const mu = fi(/Shear Modulus Mu/); if (mu >= 0) { put({ txt: 'Neo-Hookean', grp: '−', D: 1 }); leaf(mu, 1); leaf(fi(/Incompressibility/), 1) }
        if (steel && !th) { put({ txt: 'Strain-Life Parameters', grp: '+', D: 1 }, 8); put({ txt: 'S-N Curve', grp: '+', val: 'Tabular', vic: 1, D: 1 }, 4) }
        R.forEach((r, i) => used.has(i) || leaf(i));
        if (steel && !th && R.some(r => /Tensile Ultimate/.test(r[0]))) put({ txt: 'Compressive Ultimate Strength', val: '0', unit: fv(R[0][1])[1] === 'kg m^-3' ? 'MPa' : 'MPa', D: 1, E: 1, dd: 1 });
        return { mat, R, o }
      };
      /* Properties 칸에서 줄 k 의 값 칸 자리 (커서용) */
      const EDL = 244, EDT = PT + 320, edY = k => EDT + 21 + 42 + 21 * k + 10.5, edVX = EDL + 1 + 26 + 214 + 46;
      /* Parameter Set 탭: 해석 창에서 P 상자를 누른 순서대로 P1, P2, … */
      const parList = t => PE.filter(e => t >= e[1]).map((e, i) => { const r = e[5].find(r => /^P  /.test(r[1])), [v, u] = fv(r[1].replace(/^P\s+/, '')), a = e[3].split(' > '); return { id: 'P' + (i + 1), name: a[0] + ' ' + a[1], v, u, out: /Maximum|Minimum/.test(a[1]) } });
      const UE = S.ev.find(e => /Update All Design Points/.test(e[3])), UPT = UE ? (S.solve.find(z => z[0] >= UE[1] - .01) || [0, UE[1]])[1] : 1e9, PARX = 762, DPX = PARX + 1 + 26 + 92 + 40, dpY = i => PT + 21 + 82 + 21 * i + 10.5;
      /* 커서와 클릭 자리 */
      const cur = [[0, 620, 420]], clk = [], go = (t, x, y, c) => { const l = cur[cur.length - 1]; if (t <= l[0]) t = l[0] + .02; if (t - l[0] > .75) cur.push([t - .55, l[1], l[2]]); cur.push([t, x, y]); if (c) clk.push([t]) };
      const solveB = [128, 78], DP0 = [SX + CX + 110, SY + CY + 100];
      S.ev.forEach(e => {
        const [t0, ts, idx, what, dt, R, x = {}] = e, w = win(ts + .01), tb = what.match(/^Toolbox > (?:Analysis Systems > )?([^>]+?) >/);
        if (x.open) { go(x.open, cellX, rowY(4), 1) }
        if (x.m) { const B = menus(e); if (x.wb) go(x.t[0], cellX, rowY(3), 1); else go(x.t[0], treeX(x.p), treeY(x.t[0], x.p), 1); B.forEach((b, i) => go(b[5], b[2] + 60, b[3] + my(b[0], b[1]), 1)); if (x.dl) { go(x.dl - .5, 660, 270, 1); go(x.dl, 835, 517, 1) } }
        else if (/^Home > Solve/.test(what)) go(ts, ...solveB, 1);
        else if (tb && w === 'wb') { const i = TBX.indexOf(tb[1].trim()); go(ts, 110, SY + TR * (i + .5), 1); go(ts + .75, ...(x.drop ? [cellX, rowY(6)] : DP0), 1) }
        else if (w === 'ed') { const i = TBE.indexOf(what.split('>').pop().trim()); i >= 0 && /^Toolbox/.test(what) ? go(ts, 110, SY + TR * (i + .5), 1) : go(ts, 330, SY + 63 + 44 * (x.row || 0) + 22, 1) }
        else if (/Update All Design Points/.test(what)) go(ts, 70, PT - 12, 1);
        else if (w === 'mech' && idx >= 0) go(ts, treeX(idx), treeY(ts, idx), 1);
        R.forEach((r, i) => {
          if (!r[2]) return;
          if (w === 'ed') { const L = edList(e), k = L.o.findIndex(z => z.src === L.R.length - R.length + i); return go(r[2], edVX, edY(k), 1) }
          if (dt === 'Table of Design Points') return go(r[2], DPX, dpY(i + 1), 1);
          if (w !== 'mech') return;
          const y = detY(e, i); if (x.g && r[0] === 'Geometry') { go(x.g[0] - .5, 470, y, 1); go(x.g[0], gsx(x.g[1]), gsy(x.g[2]), 1); go(r[2], 428, y, 1) } else go(r[2], 480, y, 1)
        })
      });
      function gsx(x) { return GX + (x - VX) * GK } function gsy(y) { return GT + y * GK }
      cur.push([T, ...cur[cur.length - 1].slice(1)]);
      const chead = (n, t) => `<div class="ph">${n}<i></i>▾ ⊥ ✕</div>`;
      const whead = (n, c) => `<div class="ph ${c}">${n}<i></i><b>▾⊥✕</b></div>`;
      function html() {
        const tb = 'iso,zin,zfit|shade1,shade2,wire,showmesh|rot,pan,zbox,prev,next|selv,sele,self,selb'.split('|').map(g => g.split(',').map(k => `<span data-k="${k}">${ICN[k]}</span>`).join('')).join('<u></u>');
        return `<style>${CSS}</style>
<div class="ww mech"><div class="ttl"><span class="ctx">Context</span><span class="cap"></span><span class="wc">—❐✕</span></div>
<div class="tbs"><span class="file">File</span><span>Home</span><span class="on rt"></span><span>Display</span><span>Selection</span><span>Automation</span><span>Add-ons</span><span class="ql">Quick Launch</span></div><div class="rib"></div>
<div class="pn" style="left:0;top:${BT}px;width:${OX}px;height:${BB - BT}px">${chead('Outline')}<div class="osr"><b>Name ▾</b><b>Search Outline</b></div><div class="otr"></div></div>
<div class="pn" style="left:${OX + 2}px;top:${BT}px;width:${DX - OX - 4}px;height:${GB - BT - 2}px"><div class="ph"><span class="dn"></span><i></i>▾ ⊥ ✕</div><div class="dtl"></div></div>
<div class="gtb" style="left:${GX}px;top:${BT}px;width:${W - GX - 16}px;height:24px">${tb}<u></u>Select ▾ Mode ▾<u></u><span>${ICN.clip}</span>Clipboard ▾&nbsp; [ Empty ]&nbsp; Extend ▾</div>
<svg class="gv g1" style="left:${GX}px;top:${GT}px;border:1px solid #b9b9b9" width="${W - GX - 2}" height="${GB - GT - 2}" viewBox="${VX} 0 ${(W - GX - 2) / GK} ${(GB - GT - 2) / GK}"></svg>
<div class="wks" style="left:${GX}px;top:${GT}px;width:${W - GX - 2}px;height:${GB - GT - 2}px"></div>
<div class="pn" style="left:${OX + 2}px;top:${GB}px;width:556px;height:${BB - GB}px"><div class="ph"><span class="gn">Graph</span><i></i>▾ ⊥ ✕</div><svg class="gr" style="position:absolute;left:0;top:21px" width="554" height="102"></svg></div>
<div class="pn" style="left:${OX + 562}px;top:${GB}px;width:${W - OX - 564}px;height:${BB - GB}px">${chead('Tabular Data')}<div class="tbl"></div></div>
<div class="sta"><span class="rdy"></span><em>No Messages</em><span class="sel"></span><span>▲ Metric (mm, kg, N, s, mV, mA)</span><span>Degrees</span><span>rad/s</span><span>Celsius</span></div></div>
<div class="ww wb"><div class="ttl">${SV(FI.st)}<span class="cap2"></span><span class="wc">—❐✕</span></div><div class="wmn"><span>File</span><span>View</span><span>Tools</span><span>Units</span><span>Extensions</span><span>Jobs</span><span>Help</span></div>
<div class="wq">${['dn', 'upl', 'sa', 'gl'].map(k => SV(FI[k])).join('')}</div>
<div class="wtt">${['nw', 'op', 'sv', 'sa'].map(k => SV(FI[k])).join('')}<span class="t1">${SV(FI.pj)}Project</span><span class="t2">${SV(CI['Engineering Data'])}A2:Engineering Data &nbsp;✕</span><span class="t3">${SV(FI.pe)}Parameter Set &nbsp;✕</span></div>
<div class="wtb"></div>
<div class="pn" style="left:4px;top:${PT}px;width:236px;height:684px">${whead('Toolbox', 'hT')}<div class="tlb"></div><div class="tbf">${SV(FI.fl)}<em>View All / Customize...</em></div></div>
<div class="pn pA" style="left:244px;top:${PT}px;width:736px;height:684px">${whead('Project Schematic', 'hS')}<svg class="crd" style="position:absolute;left:0;top:20px" width="734" height="662" viewBox="0 0 734 662"></svg></div>
<div class="pn pP" style="left:984px;top:${PT}px;width:292px;height:684px;background:#f0f0f0">${whead('<span class="ppn"></span>', 'hP')}<table class="etb gpt" style="top:20px"></table></div>
<div class="pdsn"><div class="pn" style="left:244px;top:${PT}px;width:514px;height:396px">${whead('Outline of All Parameters', 'act')}<table class="etb po"></table></div>
<div class="pn" style="left:244px;top:${PT + 400}px;width:514px;height:284px;background:#f0f0f0">${whead('Properties: No data', '')}<table class="etb"><tr class="l"><td></td><td style="width:16%">A</td><td>B</td></tr><tr class="h"><td>1</td><td>Property</td><td>Value</td></tr></table></div>
<div class="pn" style="left:762px;top:${PT}px;width:514px;height:684px">${whead('Table of Design Points', '')}<svg class="gv g2" style="left:0;top:21px" width="512" height="661" viewBox="0 0 512 661"></svg><div class="ph" style="position:absolute;left:0;right:0;top:396px"><span class="chp"></span><i></i><b>▾⊥✕</b></div></div></div>
<div class="pB"><div class="pn" style="left:244px;top:${PT}px;width:500px;height:316px">${whead('Outline of Schematic A2: Engineering Data', 'act')}<table class="etb e1"></table></div>
<div class="pn pC" style="left:244px;top:${PT + 320}px;width:500px;height:364px">${whead('<span class="pr"></span>', '')}<table class="etb e2"></table></div>
<div class="pn" style="left:748px;top:${PT}px;width:528px;height:316px">${whead('<span class="tpn"></span>', '')}<table class="etb e3"></table></div>
<div class="pn" style="left:748px;top:${PT + 320}px;width:528px;height:364px">${whead('<span class="chn"></span>', '')}<svg class="gv g3" style="left:0;top:21px;display:none" width="526" height="341" viewBox="60 90 530 400"></svg></div></div>
<div class="sta"><span class="rd2"></span><em></em><span class="bx">${SV(FI.jm)}Job Monitor...</span><span class="bx">${SV(FI.hp)}No HPC Platform Services Connection</span><span class="bx">${SV(FI.pg)}Show Progress</span><span class="bx">${SV(FI.ms)}Show 0 Messages</span></div><div class="drp"></div><div class="drg"></div></div>
<div class="txw"><div class="pn" style="left:8px;top:8px;width:760px;height:810px">${chead('Viewer')}<svg class="gv g4" style="left:20px;top:40px" width="720" height="640" viewBox="0 0 684 608"></svg></div><div class="pn" style="left:776px;top:8px;width:496px;height:810px"><div class="ph"><span class="tn2"></span><i></i></div><div class="wks" style="display:block;border:0;left:0;right:0;top:22px;bottom:0"></div></div></div>
<div class="mns"></div><div class="dlg"></div>
<div class="w-bar"><h6>Solution Status</h6><p>Overall Progress</p><u><i></i></u><p class="bt" style="margin-top:0">Solving the mathematical model...</p><em>Stop Solution</em></div><div class="w-act"></div>`
      }
      let el = null, now = 0;
      const set = (k, e, h) => { if (el.c[k] !== h) e.innerHTML = el.c[k] = h };
      function mount(g) {
        const q = s => g.querySelector(s); el = { q, c: {}, lay: null };
        const fill = () => { if (el.lay) return; const v = q('.g1'); v.innerHTML = S.lay.map(l => `<g opacity="0">${l[0]}</g>`).join(''); el.lay = [...v.children]; el.home = v; render(now) };
        new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fill() } }, { rootMargin: '900px 0px' }).observe(g)
      }
      const tw = (t, r) => { const u = span(t, r[2], r[2] + .4), v = String(r[1]); return esc(v.slice(0, Math.round(v.length * u))) };
      function render(t) {
        now = t; if (!el) return; const q = el.q; let e = S.ev[0], s = null; S.ev.forEach(x => { if (t >= x[0]) e = x; if (t >= x[1]) s = x });
        const w = win(t), x = e[6] || {}; q('.w-act').textContent = e[3];
        q('.mech').style.display = w === 'mech' ? '' : 'none'; q('.ww.wb').style.display = w === 'wb' || w[0] === 'e' ? '' : 'none'; q('.txw').style.display = w === 'txt' ? 'block' : 'none';
        /* 그래픽 층은 한 벌만 두고 지금 창으로 옮김 */
        if (el.lay) {
          const h = q(w === 'mech' ? '.g1' : w === 'txt' ? '.g4' : w[0] === 'e' ? '.g3' : '.g2'); if (h !== el.home) { el.lay.forEach(n => h.appendChild(n)); el.home = h }
          S.lay.forEach((l, i) => { const g = el.lay[i], a = l[1]; g.style.display = (l[4] === 1 && w !== 'mech') || (l[4] === 2 && w === 'mech') ? 'none' : ''; const b = l[2]; g.setAttribute('opacity', ((l[3] ? (t >= a ? 1 : 0) : a <= 0 ? 1 : span(t, a, a + .3)) * (1 - span(t, b, b + .3))).toFixed(2)); if (l[3]) g.style.clipPath = `inset(0 0 0 ${((1 - span(t, a, a + .8)) * 100).toFixed(1)}%)` })
        }
        let ba = 0, bw = 0; S.solve.forEach(z => { if (t >= z[0] && t < z[1]) { ba = 1; bw = span(t, z[0], z[1]) } }); q('.w-bar').style.opacity = ba; q('.w-bar i').style.width = bw * 100 + '%';
        /* 우클릭 메뉴 */
        let mh_ = ''; if (x.m && t >= x.t[0] && t < x.t[x.t.length - 1] + .15) menus(e).forEach(b => { if (t < b[4] + .08) return; mh_ += `<div class="mnu" style="left:${b[2]}px;top:${b[3]}px;width:${b[6]}px">` + b[0].map((v, i) => v === '-' ? '<hr>' : `<div class="${i === b[1] && t > b[5] - .45 ? 'on' : ''}"${v[0] === '~' ? ' style="color:#9a9a9a"' : ''}>${esc(v.replace(' ▸', '').replace('~', ''))}${/▸/.test(v) ? '<b>▸</b>' : ''}</div>`).join('') + '</div>' }); set('m', q('.mns'), mh_);
        const dl = x.dl && t > x.dl - 1.1 && t < x.dl + .1; q('.dlg').style.display = dl ? 'block' : 'none'; if (dl) { const on = t > x.dl - .5; set('d', q('.dlg'), `<h6>Open</h6><div class="sd">Desktop<br>Documents<br>Downloads<br>This PC</div><div class="fl"><div class="${on ? 'on' : ''}">${ICN.geom}${esc(x.f)}</div></div><div class="ft"><p>File name <b>${on ? esc(x.f) : ''}</b></p><em>Cancel</em><em>Open</em></div>`) }
        if (w === 'mech') mech(t, e, s, q); else if (w === 'txt') { set('tn', q('.tn2'), esc(s ? s[4] : '')); set('tx', q('.txw .wks'), s && txt(s) ? s[5].map(r => esc(r[0])).join('\n') : '') } else wbw(t, e, s, q, w)
      }
      function mech(t, e, s, q) {
        const n = s && s[2] >= 0 ? S.tree[s[2]] : null, k = n ? n[2] : 'pj', v = vis(t);
        const tabn = k === 'geo' || k === 'body' ? 'Geometry' : k === 'mat' ? 'Materials' : k === 'con' ? (/Remote|center/.test(n[1]) ? 'Model' : 'Connections') : k === 'mesh' ? 'Mesh' : k === 'ana' || k === 'set' || k === 'bc' ? 'Environment' : k === 'sol' ? 'Solution' : k === 'inf' ? 'Solution Information' : k === 'res' ? 'Result' : k === 'ns' || /Named|Holes/.test(n[1]) ? 'Named Selection' : 'Model';
        set('cap', q('.cap'), esc(S.title) + ' — ' + esc(S.file || '') + ' (learning replay)'); set('rt', q('.rt'), tabn); set('rib', q('.rib'), ribHtml(RBC + (RB[tabn === 'Environment' && heat() ? 'Thermal' : tabn] || '')));
        const sv = q('.rib .rbig:nth-child(1)'), B = q('.rib .rg:nth-child(2) .rbig'); if (B) B.classList.toggle('hot', /^Home > Solve/.test(e[3]) && t > e[1] - .3 && t < e[1] + 1);
        /* Outline */
        let h = `<div style="left:6px;top:0">${ICN.project}<b>Project*</b></div>`;
        v.forEach((i, r) => {
          const a = S.tree[i], d = a[0], y = RH * (r + 1), X = 12 + d * 19; let st = ''; a[5].forEach(z => { if (t >= z[0]) st = z[1] });
          let j = r - 1; while (j >= 0 && S.tree[v[j]][0] > d) j--; const y0 = j < 0 ? RH * .9 : RH * (j + 1) + (S.tree[v[j]][0] < d ? RH * .85 : RH / 2);
          h += `<u class="h" style="left:${X - 9}px;top:${y + 8}px;width:12px"></u><u class="v" style="left:${X - 9}px;top:${y0}px;height:${y + 8 - y0}px"></u>`;
          h += `<div style="left:${X}px;top:${y}px">${kids(v, r) ? '<i class="tw">−</i>' : '<i style="width:9px"></i>'}<i class="s ${st === 'q' ? 'q' : st === 'b' ? 'b' : 'k'}">${st === 'q' ? '?' : st === 'b' ? '⚡' : st ? '✓' : ''}</i>${ICN[icon(a)] || ICN.gen}<span class="${s && i === s[2] ? 'on' : ''}" ${/^(Model|Static|Modal \(|Harm|Response S|Steady|Transient|Solution \()/.test(a[1]) ? 'style="font-weight:700"' : ''}>${esc(a[1])}</span></div>`
        }); set('tr', q('.otr'), h);
        /* Details */
        const tx = s && txt(s), tt = s && toTab(s); let d = '', dn = s ? s[4] : '';
        if (tx) { dn = 'Details of "Solution Information"'; d = [['Solution Information'], ['Solution Output', 'Solver Output'], ['Newton-Raphson Residuals', '0'], ['Identify Element Violations', '0'], ['Update Interval', '2.5 s'], ['Display Points', 'All']].map(r => r.length < 2 ? `<div class="cat"><i><em>−</em></i><b>${r[0]}</b></div>` : `<div class="in"><i></i><b>${r[0]}</b><span>${r[1]}</span></div>`).join('') }
        else if (s && !tt && s[4] !== 'Messages') {
          const g = (s[6] || {}).g; d = det(s).map(r => {
            if (r.length < 2) return `<div class="cat"><i><em>−</em></i><b>${esc(r[0])}</b></div>`;
            if (!r[2]) return `<div class="${CK[r[0]] === 'Results' || CK[r[0]] === 'Statistics' || CK[r[0]] === 'Properties' || CK[r[0]] === 'Bounding Box' ? '' : 'in'}"><i></i><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`;
            if (g && r[0] === 'Geometry') return t < g[0] - .5 ? `<div class="ed"><i></i><b>Geometry</b><span>No Selection</span></div>` : t < r[2] + .12 ? `<div class="ap"><i></i><b>Geometry</b><span><em>Apply</em><em>Cancel</em></span></div>` : `<div class="dn"><i></i><b>Geometry</b><span>${esc(r[1])}</span></div>`;
            return `<div class="${t < r[2] ? 'in' : t < r[2] + .5 ? 'ed' : 'dn'}"><i></i><b>${esc(r[0])}</b><span>${tw(t, r)}</span></div>`
          }).join('')
        }
        if (!d && k === 'ana') d = [['Definition'], ['Physics Type', heat() ? 'Thermal' : 'Structural'], ['Analysis Type', n[1].replace(/ \(.*/, '')], ['Options'], ['Environment Temperature', '22 °C'], ['Generate Input Only', 'No']].map(r => r.length < 2 ? `<div class="cat"><i><em>−</em></i><b>${r[0]}</b></div>` : `<div class="in"><i></i><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
        set('dn', q('.dn'), esc((n && !/^Details|^Selection/.test(dn)) || tt || (s && s[4] === 'Messages') ? `Details of "${n ? n[1] : ''}"` : dn)); set('dt', q('.dtl'), d);
        const W_ = q('.mech .wks'); W_.style.display = tx ? 'block' : 'none'; if (tx) set('wk', W_, '<b>Worksheet: Solver Output</b>' + s[5].map(r => esc(r[0])).join('\n'));
        /* 선택 거르개와 상태 줄 */
        const g = s && s[6] && s[6].g, pk = g && t > g[0] - .5, sl = q('.gtb [data-k=self]'); sl.classList.toggle('sl', !!pk); set('sel', q('.sel'), g && t >= g[0] ? (String((s[5].find(r => r[0] === 'Geometry') || [])[1]) + ' Selected') : 'No Selection');
        const so = S.solve.some(z => t >= z[0] && t < z[1]); set('rd', q('.rdy'), so ? 'Solving...' : 'Ready');
        /* Graph · Tabular Data */
        bottom(t, s, q, so)
      }
      const num = v => { const m = String(v).replace(/−/g, '-').replace(/,/g, '').match(/^-?[\d.]+(?:e-?\d+)?/); return m ? +m[0] : NaN }, unit = v => { const m = String(v).replace(/ ?\(.*$/, '').match(/^[−\-\d.,e]+ ?(.*)$/); return m ? m[1] : '' }, fx = v => Math.abs(v) >= 1e4 || (v && Math.abs(v) < 1e-3) ? v.toExponential(3) : String(+v.toPrecision(5));
      function bottom(t, s, q, so) {
        let head = null, rows = [], gr = null; const tb = S.tab && S.tab.find(z => t >= z[0] && t < z[1]);
        if (tb) { head = tb[2]; rows = tb[3]; gr = tb[4] }
        else if (s && !txt(s)) {
          const R = s[5], done = R.filter(r => !r[2] || t > r[2] + .5), f = k => (done.find(r => r[0] === k) || [])[1], mn = f('Minimum'), mx = f('Maximum'), fq = f('Frequency');
          if (toTab(s)) { head = s[4] === 'Axial Force' ? ['Bolt', 'Axial Force [N]'] : ['Mode', 'Frequency [Hz]']; rows = R.map(r => [r[0].replace('Mode ', ''), r[1].replace(/ (Hz|N)$/, '')]); if (s[4] !== 'Axial Force') gr = ['bar', rows.map(r => num(r[1]))] }
          else if (fq && S.modes && !f('Maximum Amplitude')) { head = ['Mode', 'Frequency [Hz]']; rows = S.modes.map((v, i) => [i + 1 + '.', fx(v)]); gr = ['bar', S.modes] }
          else if (mn && mx && /\d/.test(mx)) { const u = unit(mx); head = ['Time [s]', `Minimum [${u}]`, `Maximum [${u}]`]; rows = [[(num(f('Time')) || 1) + '.', fx(num(mn)), fx(num(mx))]]; gr = ['one', num(mx), num(mn), num(f('Time')) || 1] }
          else { const r = done.find(r => r[2] && /(Component|Magnitude|Ambient Temp)/.test(r[0]) && /\d/.test(r[1]) && num(r[1])); if (r) { const ra = !/step applied|°C/.test(r[1]), b = num(r[1]), u = unit(r[1]); head = ['Steps', 'Time [s]', `${r[0].replace(' Component', '').replace('Magnitude', 'Value')} [${u}]`]; rows = [['1', '0.', ra ? '0.' : fx(b)], ['1', '1.', fx(b)]]; gr = ['line', [[0, ra ? 0 : b], [1, b]]] } }
        }
        if (so) head = null;
        set('tb', q('.tbl'), head ? `<table><tr><td></td>${head.map(h => `<td>${esc(h)}</td>`).join('')}</tr>${rows.slice(0, 6).map((r, i) => `<tr><td>${i + 1}</td>${r.map(c => `<td>${esc(String(c).replace(/-/g, '−'))}</td>`).join('')}</tr>`).join('')}</table>` : '');
        const ms = s && s[4] === 'Messages'; set('gn', q('.gn'), ms ? 'Messages' : 'Graph'); let g = '';
        if (ms) g = s[5].map((r, i) => `<text x="12" y="${18 + i * 19}" font-size="12.5" fill="${i ? '#222' : '#c00000'}">${esc(r[0])}: ${esc(r[1])}</text>`).join('');
        else if (head && gr) {
          const L = 62, R = 540, Y0 = 84, Y1 = 8, V = gr[0] === 'bar' ? gr[1] : gr[0] === 'one' ? [gr[1], gr[2]] : gr[1].map(p => p[1]), a = Math.min(0, ...V), b = Math.max(0, ...V) || (a ? 0 : 1), y = v => Y0 - (v - a) / (b - a) * (Y0 - Y1 - 4), tk = (v, yy) => `<text x="${L - 5}" y="${yy + 4}" text-anchor="end" font-size="11">${fx(v).replace(/-/g, '−')}</text>`;
          g = `<rect x="${L}" y="${Y1}" width="${R - L}" height="${Y0 - Y1}" fill="#fff" stroke="#9a9a9a"/>` + tk(b, y(b)) + tk(a, y(a));
          if (gr[0] === 'bar') { const N = V.length; V.forEach((v, i) => { const X = L + (R - L) * (i + .5) / N; g += `<path d="M${X.toFixed(1)},${Y0}V${y(v).toFixed(1)}" stroke="#c00000" stroke-width="3.4"/>` + (N < 14 || i % 2 === 0 ? `<text x="${X.toFixed(1)}" y="98" text-anchor="middle" font-size="11">${i + 1}</text>` : '') }) }
          else if (gr[0] === 'one') g += `<path d="M${R - 1},${y(Math.min(0, gr[2]))}V${y(gr[1])}" stroke="#0a8a0a" stroke-width="4"/><text x="${L}" y="98" font-size="11">0.</text><text x="${R}" y="98" text-anchor="end" font-size="11">${gr[3]}. [s]</text>`;
          else { const x0 = gr[1][0][0], x1 = gr[1][gr[1].length - 1][0], X = v => L + (v - x0) / (x1 - x0) * (R - L); g += `<path d="M${gr[1].map(p => X(p[0]).toFixed(1) + ',' + y(p[1]).toFixed(1)).join('L')}" fill="none" stroke="#c00000" stroke-width="2"/><text x="${L}" y="98" font-size="11">${x0}</text><text x="${R}" y="98" text-anchor="end" font-size="11">${x1} ${gr[2] || '[s]'}</text>` }
        }
        set('gr', q('.gr'), g)
      }
      /* 시스템 카드의 상태: 실제 프로젝트에서 단계마다 확인한 순서 */
      const TE = S.ev.filter(e => /^Toolbox > /.test(e[3]) && win(e[1] + .01) === 'wb'), GE = S.ev.filter(e => (e[6] || {}).wb), PE = S.ev.filter(e => e[5].some(r => /^P  /.test(r[1]))), NA = S.title.split('→').map(x => x.replace(/^\s*[AB] : /, '').trim());
      const cards = t => {
        const a = TE[0], b = TE[1]; if (!a || t < a[1] + .75) return ['', 0];
        const g = GE.filter(e => t >= e[6].dl), G = g.length ? g[g.length - 1][6].dl : 0, me = S.win.some(z => z[1] === 'mech' && z[0] > G && z[0] <= t), so = S.solve.some(z => z[1] <= t), old = g.length > 1 && !me;
        const A = ['ok', G ? 'ok' : 'qf', !G ? 'q' : me ? 'ok' : 'rf', ...Array(3).fill(old ? 'up' : so ? 'ok' : 'q')];
        const pa = PE.some(e => t >= e[1]), pick = GE.some(e => t >= e[6].t[0] && t < e[6].dl + 2), op = S.ev.some(e => (e[6] || {}).open && t >= e[6].open - .05 && t < e[6].open + .6), sel = pick ? 3 : op ? 4 : 0;
        return [(b && t >= b[1] + .75 ? linkSvg() + card(CX + CW + CG, 'B', NA[1], [...A.slice(0, 3), 'rf', 'q', 'q'], 1, 0) : '') + card(CX, 'A', NA[0], A, 0, sel, pa) + (pa ? pbar() : ''), sel]
      };
      function wbw(t, e, s, q, w) {
        const ed = w[0] === 'e', par = !ed && e[4] === 'Table of Design Points', L = ed ? TBE : TBX, tb = e[3].match(/^Toolbox > (.+)$/), key = tb && (ed ? tb[1].split('>').pop() : tb[1].replace('Analysis Systems > ', '').split(' >')[0]).trim(), on = key && t > e[1] - .4 && t < e[1] + 1.4;
        const [cs, sel] = cards(t), no = cs || par ? '' : 'no', vw = (c, v) => { q(c).style.display = v ? '' : 'none' };
        set('c2', q('.cap2'), esc(S.file || 'project') + ' - Workbench (learning replay)');
        q('.t1').classList.toggle('on', !ed && !par); q('.t2').classList.toggle('on', ed); q('.t3').classList.toggle('on', par); vw('.t2', ed); vw('.t3', par);
        set('wt', q('.wtb'), par ? `<span>${SV(FI.ud2)}Update All Design Points</span>` : ed ? `<span>${SV(FI.fl)}Filter Engineering Data</span><span>${SV(CI['Engineering Data'])}Engineering Data Sources</span>` : `<span>${SV(FI.im)}Import...</span><u></u><span class="no">${SV(FI.rc)}Reconnect</span><span class="${no}">${SV(FI.rp)}Refresh Project</span><span class="${no}">${SV(FI.ud)}Update ${par ? 'All Design Points' : 'Project'}</span><u></u><span>${SV(FI.st)}ACT Start Page</span>`);
        const EL = ed ? edList(s) : null, have = EL ? EL.o.map(r => r.txt) : [], gr = n => have.includes(n) || n === 'Isotropic Elasticity' && have.includes("Young's Modulus");
        set('tl', q('.tlb'), (par ? ['▾Parameter Charts', 'Parameters Parallel Chart (all)', 'Parameters Chart'] : L).map(n => /^[▾▸]/.test(n) ? `<div class="c"><i>${n[0] === '▾' ? '−' : '+'}</i>${esc(n.slice(1))}</div>` : `<div class="${on && n === key ? 'on' : ''}"${ed && gr(n) && !(on && n === key) ? ' style="color:#a5a5a5"' : ''}>${par ? SV(n[11] === 'P' ? FI.pc2 : FI.pc1) : ed ? SV(FI.tp) : SV(sysI(n))}${esc(n)}</div>`).join(''));
        vw('.pA', !ed && !par); vw('.pP', !ed && !par); vw('.pdsn', par); vw('.pB', ed);
        q('.hT').classList.toggle('act', !!on); q('.hS').classList.toggle('act', !on); set('rd2', q('.rd2'), SV(FI.lt) + (sel ? 'Double-click component to edit.' : 'Ready'));
        /* Toolbox 에서 끌어다 놓기 */
        const dg = !ed && tb && t > e[1] && t < e[1] + .75, D = q('.drg'), Z = q('.drp'); D.style.display = dg ? 'block' : 'none'; Z.style.display = dg ? 'flex' : 'none';
        if (dg) {
          const two = (e[6] || {}).drop, p = two ? [cellX, rowY(6)] : DP0, u = P.ease((t - e[1]) / .75), y0 = SY + TR * (L.indexOf(key) + .5); D.style.left = 110 + (p[0] - 110) * u + 12 + 'px'; D.style.top = y0 + (p[1] - y0) * u + 8 + 'px'; D.textContent = key;
          Z.classList.toggle('r', !!two); Z.style.left = SX + CX + (two ? CW + CG : 0) + 'px'; Z.style.top = SY + CY + 'px'; Z.style.width = CW + 'px'; Z.style.height = CR * 7 + 22 + 'px'; set('dz', Z, two ? 'Share A2:A4<br>Transfer A6' : 'Create standalone system')
        }
        if (par) {
          const P = parList(t), sys = NA[0] + ' (A1)', row = (n, a, b = '', c = '', d = '', k = '') => `<tr class="${k}"><td>${n}</td><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`;
          const grp = (n, txt, lv, ic) => row(n, `<span style="padding-left:${lv * 16}px">⊟ ${ic ? SV(ic) + ' ' : ''}${txt}</span>`);
          let n = 2, h = '<tr class="l"><td></td><td style="width:41%">A</td><td style="width:19%">B</td><td style="width:18%">C</td><td>D</td></tr><tr class="h"><td>1</td><td>ID</td><td>Parameter Name</td><td>Value</td><td>Unit</td></tr>';
          [0, 1].forEach(o => {
            const L = P.filter(p => p.out == o); h += grp(n++, o ? 'Output Parameters' : 'Input Parameters', 0);
            if (L.length) { h += grp(n++, sys, 1, sysI(NA[0])); L.forEach(p => { h += row(n++, `<span style="padding-left:52px">${SV(o ? FI.po : FI.pi)} ${p.id}</span>`, esc(p.name), p.v, `${esc(p.u)}<em>▾</em>`) }) }
            h += row('*', `<span style="padding-left:52px;color:#999">${SV(o ? FI.po : FI.pi)} New ${o ? 'output' : 'input'} parameter</span>`, o ? '' : '<span style="color:#999">New name</span>', '<span style="color:#999">New expression</span>'); n++
          });
          h += row(n++, '<span style="padding-left:16px">Charts</span>'); if (t >= UPT) h += row(n, `<span style="padding-left:32px">${SV(FI.pc2)} Parameters Chart</span>`);
          set('po', q('.po'), h); set('cp', q('.chp'), t >= UPT ? `Chart of Outline Row ${n}: Parameters Chart` : 'Chart: No data'); return
        }
        if (!ed) {
          set('cd', q('.crd'), cs); set('pn', q('.ppn'), sel ? 'Properties of Schematic A' + sel + ': ' + ROWS[sel - 2] : 'Properties: No data'); const gd = GE.filter(e => t >= e[6].dl).pop();
          set('pp', q('.gpt'), '<tr class="l"><td></td><td style="width:62%">A</td><td>B</td></tr><tr class="h"><td>1</td><td>Property</td><td>Value</td></tr>' + (sel ? (sel === 4 ? [PG[0], ['Component ID', 'Model'], ...PG.slice(2, 7)] : gd ? [...PG.slice(0, 7), ['Geometry Source'], ['Geometry File Name', gd[6].f], ...PG.slice(7)] : PG).map((r, i) => r.length < 2 ? `<tr class="g"><td>${i + 2}</td><td colspan="2">⊟ ${r[0]}</td></tr>` : `<tr><td>${i + 2}</td><td>&nbsp; ${r[0]}</td><td>${typeof r[1] === 'number' ? `<span class="ck">${r[1] ? '✓' : ''}</span>` : /▾$/.test(r[1]) ? `<em>▾</em>${r[1].slice(0, -1)}` : esc(r[1])}</td></tr>`).join('') : '')); return
        }
        const ms = vis(t).filter(i => S.tree[i][2] === 'mat' && S.tree[i][0] === 1), RN = ms.indexOf(s ? s[2] : -1) + 3;
        const DS = { 'Structural Steel': 'Fatigue Data at zero mean stress comes from 1998 ASME BPV Code, Section 8, Div 2, Table 5-110.1' };
        set('e1', q('.e1'), `<tr class="l"><td></td><td style="width:186px">A</td><td style="width:26px">B</td><td style="width:26px">C</td><td style="width:44px">D</td><td>E</td></tr><tr class="h"><td>1</td><td>Contents of Engineering Data<em style="border:0;background:none">⇅</em></td><td>${SV(FI.cw)}</td><td>${SV(FI.sx)}</td><td>Source</td><td>Description</td></tr><tr class="g"><td>2</td><td colspan="5">⊟ Material</td></tr>` + ms.map((i, r) => `<tr class="m ${s && s[2] === i ? 'on' : ''}"><td>${r + 3}</td><td style="text-align:center">${SV(FI.mt)} ${esc(S.tree[i][1])}</td><td><em style="float:none;display:inline-block;margin:0">▾</em></td><td><span class="ck"></span></td><td style="text-align:center">${SV(FI.lk)}</td><td class="ds">${esc(DS[S.tree[i][1]] || '')}</td></tr>`).join('') + '<tr class="m"><td>*</td><td style="color:#777;white-space:normal">Click here to add a new material</td><td></td><td></td><td></td><td></td></tr>');
        set('pr', q('.pr'), `Properties of Outline Row ${RN}: ${esc(EL.mat)}`);
        const ty = r => r.src !== undefined && EL.R[r.src][2], cell = r => { const T0 = ty(r); return T0 ? (t < T0 ? '' : esc(r.val.slice(0, Math.round(r.val.length * span(t, T0, T0 + .4))))) : esc(r.val || '') };
        set('e2', q('.e2'), `<tr class="l"><td></td><td style="width:214px">A</td><td style="width:92px">B</td><td>C</td><td style="width:22px">D</td><td style="width:22px">E</td></tr><tr class="h"><td>1</td><td>Property</td><td>Value</td><td>Unit</td><td>${SV(FI.sx)}</td><td>${SV(FI.pe)}</td></tr>` + EL.o.map(r => `<tr><td>${r.n}</td><td style="padding-left:${r.sub ? 34 : 4}px">${r.grp ? `<span class="gx">${r.grp === '+' ? '+' : '−'}</span>` : '<span class="gx" style="border:0"></span>'}${r.sub ? '' : SV(FI.tp)} ${esc(r.txt)}</td><td class="${ty(r) && t < ty(r) + .5 ? 'y' : ''}">${r.vic ? SV(FI.tb) + ' ' : ''}${cell(r)}${r.dd && !r.unit ? '<em>▾</em>' : ''}</td><td>${esc(r.unit || '')}${r.dd && r.unit ? '<em>▾</em>' : ''}</td><td>${r.D ? '<span class="ck"></span>' : ''}</td><td>${r.E ? '<span class="ck"></span>' : ''}</td></tr>`).join(''));
        /* 오른쪽 위: 고른 성질의 표. 값을 넣는 중이면 그 묶음, 아니면 재질의 Field Variables */
        const tr = s && [...s[5]].reverse().find(r => r[2]), k = tr ? EL.o.findIndex(r => r.src === EL.R.indexOf(tr)) : -1;
        let gi = k; while (gi > 0 && EL.o[gi].sub && !EL.o[gi].grp) gi--; const G = gi >= 0 ? EL.o[gi] : null, kids = G ? (G.grp ? EL.o.filter((r, j) => j > gi && r.sub && (EL.o.slice(gi + 1, j).every(z => z.sub))) : [G]).filter(r => r.src !== undefined) : [];
        set('tp', q('.tpn'), G ? `Table of Properties Row ${G.n}: ${esc(G.txt)}` : `Table of Properties Row 2: ${esc(EL.mat)} Field Variables`);
        set('e3', q('.e3'), G ? `<tr class="l"><td></td>${['A', ...kids.map((z, j) => 'BCDEFG'[j])].map(c => `<td>${c}</td>`).join('')}</tr><tr class="h"><td>1</td><td>Temperature (C)</td>${kids.map(z => `<td style="white-space:normal;line-height:12px">${esc(z.txt)} (${esc(z.unit)})</td>`).join('')}</tr><tr><td>2</td><td></td>${kids.map(z => `<td>${cell(z)}</td>`).join('')}</tr><tr><td>*</td><td></td>${kids.map(() => '<td></td>').join('')}</tr>`
          : '<tr class="l"><td></td><td>A</td><td style="width:52px">B</td><td style="width:70px">C</td><td>D</td><td>E</td></tr><tr class="h"><td>1</td><td>Variable Name</td><td>Unit</td><td>Default Data</td><td>Lower Limit</td><td>Upper Limit</td></tr><tr><td>2</td><td>Temperature</td><td>C<em>▾</em></td><td>22</td><td>Program Controlled</td><td>Program Controlled</td></tr>' + (EL.mat === 'Structural Steel' ? '<tr><td>3</td><td>Mean Stress</td><td>Pa<em>▾</em></td><td>0</td><td>Program Controlled</td><td>Program Controlled</td></tr>' : ''));
        set('ch', q('.chn'), w === 'edg' && G ? `Chart of Properties Row ${G.n}: ${esc(G.txt)}` : 'Chart: No data');
        q('.g3').style.display = w === 'edg' ? '' : 'none'
      }
      return { follow: true, W, H, T, poster: T - .6, html, mount, render, cursor: cur, clicks: clk, keys: [] }
    })
  };
  const GK = (GB - GT - 2) / 598, VX = -(((W - GX - 2) / GK - 684) / 2) + 20
})();
