/* 층응답스펙트럼(FRS) 페이지: 3층 건물 예제 그래프 (선 켜고 끄기, 마우스·손가락으로 값 읽기). 외부 서버·AI 없음 */
(function(){
const D=[[0.5, 0.059, 0.062, 0.084], [1, 0.201, 0.217, 0.248], [2, 0.223, 0.292, 0.423], [3, 0.241, 0.644, 0.838], [3.56, 0.312, 0.971, 2.507], [4, 0.497, 2.507, 3.45], [4.24, 0.504, 3.45, 3.45], [4.76, 0.314, 1.696, 3.45], [5.04, 0.333, 1.471, 2.774], [6.35, 0.409, 1.008, 1.704], [8, 0.627, 0.994, 1.4], [10.08, 0.813, 1.448, 1.847], [11.31, 0.774, 1.847, 1.847], [16, 0.913, 0.825, 0.894], [20.16, 0.927, 0.659, 0.672], [32, 0.786, 0.565, 0.578], [50, 0.351, 0.539, 0.542]];const C=['#9aa3ab','#3f6fb5','#c8553d'],on=[1,1,1];
function draw(hx){const c=document.getElementById('cv'),r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);
const L=38,T=8,B=22,W=r.width-L-8,H=r.height-T-B,X=f=>L+Math.log(f/.5)/Math.log(100)*W,Y=v=>T+H-v/4*H;
x.font='11px Inter';x.fillStyle=(getComputedStyle(document.body).getPropertyValue('--mute').trim()||'#8a929a');x.strokeStyle=(getComputedStyle(document.body).getPropertyValue('--line').trim()||'#e3e6ea');x.textAlign='right';x.textBaseline='middle';
for(let v=0;v<=4;v++){x.beginPath();x.moveTo(L,Y(v));x.lineTo(L+W,Y(v));x.stroke();x.fillText(v+' g',L-6,Y(v))}
x.textAlign='center';x.textBaseline='top';for(const f of [.5,1,2,5,10,20,50])x.fillText(f,X(f),T+H+5);
x.setLineDash([3,3]);x.strokeStyle='#b9c0c8';for(const [f,n] of [[4.5,'f1'],[11.1,'f2'],[16,'f3']]){x.beginPath();x.moveTo(X(f),T);x.lineTo(X(f),T+H);x.stroke();x.fillText(n,X(f)+8,T)}x.setLineDash([]);
for(let s=0;s<3;s++){if(!on[s])continue;x.strokeStyle=C[s];x.lineWidth=s==2?2.2:1.8;if(s==2)x.setLineDash([6,4]);x.beginPath();D.forEach((p,i)=>{i?x.lineTo(X(p[0]),Y(p[s+1])):x.moveTo(X(p[0]),Y(p[s+1]))});x.stroke();x.setLineDash([])}
if(hx!=null){let k=0,b=1e9;D.forEach((p,i)=>{const dd=Math.abs(X(p[0])-hx);if(dd<b){b=dd;k=i}});const p=D[k];x.strokeStyle=(getComputedStyle(document.body).getPropertyValue('--ink').trim()||'#16181b');x.beginPath();x.moveTo(X(p[0]),T);x.lineTo(X(p[0]),T+H);x.stroke();
for(let s=0;s<3;s++)if(on[s]){x.fillStyle=C[s];x.beginPath();x.arc(X(p[0]),Y(p[s+1]),3.5,0,7);x.fill()}document.getElementById('ro').textContent=p[0]+' Hz · '+p[1]+' / '+p[2]+' / '+p[3]+' g'}}
const cv=document.getElementById('cv');cv.addEventListener('pointermove',e=>draw(e.offsetX));cv.addEventListener('pointerleave',()=>{document.getElementById('ro').textContent='';draw()});
document.querySelectorAll('.ctl button').forEach(b=>b.onclick=()=>{const s=+b.dataset.s;on[s]^=1;b.classList.toggle('off',!on[s]);draw()});
addEventListener('resize',()=>draw());draw();
})();
