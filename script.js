const $=id=>document.getElementById(id),css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fm=n=>(n<0?'-':'')+Math.abs(n).toLocaleString(undefined,{maximumFractionDigits:2});
function inp(){const g=i=>+$(i).value;return{d:$('side').value==='long'?1:-1,e:g('entry'),q:g('qty'),sl:g('sl'),tp:g('tp'),f:g('fee')/100,v:g('vol')/100,n:Math.max(1,Math.min(250,g('steps')|0))}}
const pnl=(o,x)=>o.d*(x-o.e)*o.q-o.f*(o.e+x)*o.q;
function chart(c){const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return[x,w,h]}
let paths=null;
function valid(o){const w=$('warn');w.textContent='';
 if(!(o.e>0&&o.q>0&&o.sl>0&&o.tp>0)){w.textContent='Enter positive numbers for price, quantity, stop loss and target.';return false}
 if(o.d>0&&!(o.sl<o.e&&o.tp>o.e)||o.d<0&&!(o.sl>o.e&&o.tp<o.e)){w.textContent=o.d>0?'For a Buy: stop loss must be below entry and target above.':'For a Sell: stop loss must be above entry and target below.';return false}
 return true}
function draw1(o){const[x,w,h]=chart($('c1')),p=30,x0=o.e*.7,x1=o.e*1.3,a=pnl(o,x0),b=pnl(o,x1);
 const lo=Math.min(a,b,0),hi=Math.max(a,b,0),pad=(hi-lo)*.08||1,Y0=lo-pad,Y1=hi+pad;
 const X=v=>p+(v-x0)/(x1-x0)*(w-p-8),Y=v=>h-22-(v-Y0)/(Y1-Y0)*(h-22-8),z=Y(0);
 x.clearRect(0,0,w,h);x.strokeStyle=css('--gr');x.lineWidth=1;
 for(let i=0;i<=4;i++){const yy=8+i*(h-30)/4;x.beginPath();x.moveTo(p,yy);x.lineTo(w-8,yy);x.stroke()}
 [[1,css('--ok')],[-1,css('--er')]].forEach(([s,col])=>{x.save();x.beginPath();x.rect(0,s>0?0:z,w,s>0?z:h);x.clip();x.beginPath();x.moveTo(X(x0),z);x.lineTo(X(x0),Y(a));x.lineTo(X(x1),Y(b));x.lineTo(X(x1),z);x.closePath();x.globalAlpha=.22;x.fillStyle=col;x.fill();x.restore()});
 x.strokeStyle=css('--mu');x.lineWidth=1;x.beginPath();x.moveTo(p,z);x.lineTo(w-8,z);x.stroke();
 x.strokeStyle=css('--tx');x.lineWidth=2.5;x.beginPath();x.moveTo(X(x0),Y(a));x.lineTo(X(x1),Y(b));x.stroke();
 x.font='10px system-ui';x.textAlign='center';
 [['Entry',o.e,css('--mu')],['Stop',o.sl,css('--er')],['Target',o.tp,css('--ok')]].forEach(([t,v,col])=>{x.setLineDash([4,4]);x.strokeStyle=col;x.lineWidth=1.5;x.beginPath();x.moveTo(X(v),8);x.lineTo(X(v),h-22);x.stroke();x.setLineDash([]);x.fillStyle=col;x.fillText(t+' '+fm(v),Math.min(w-30,Math.max(30,X(v))),h-8)});
 const ev=+$('ex').value,ep=pnl(o,ev);x.beginPath();x.arc(X(ev),Y(ep),6,0,7);x.fillStyle=ep>=0?css('--ok'):css('--er');x.fill();x.strokeStyle=css('--sf');x.lineWidth=2;x.stroke();
 x.fillStyle=css('--mu');x.textAlign='left';x.fillText(fm(hi),2,14);x.fillText(fm(lo),2,h-26)}
function sim(o){const N=150,res=[];let T=0,S=0,O=0,sum=0;
 for(let k=0;k<N;k++){let pr=o.e,pts=[pr],out='n',ex=null;
  for(let t=0;t<o.n;t++){const z=Math.sqrt(-2*Math.log(Math.random()||1e-9))*Math.cos(6.2832*Math.random());pr*=Math.exp(-.5*o.v*o.v+o.v*z);
   if(o.d>0?pr<=o.sl:pr>=o.sl){pr=o.sl;out='s';pts.push(pr);break}
   if(o.d>0?pr>=o.tp:pr<=o.tp){pr=o.tp;out='t';pts.push(pr);break}pts.push(pr)}
  out==='t'?T++:out==='s'?S++:O++;sum+=pnl(o,pr);res.push({pts,out})}
 paths={res,T,S,O,avg:sum/N,N}}
function draw2(o){const[x,w,h]=chart($('c2')),p=34;let lo=Math.min(o.sl,o.tp,o.e),hi=Math.max(o.sl,o.tp,o.e);
 paths.res.forEach(r=>r.pts.forEach(v=>{lo=Math.min(lo,v);hi=Math.max(hi,v)}));const pd=(hi-lo)*.05||1;lo-=pd;hi+=pd;
 const X=t=>p+t/o.n*(w-p-8),Y=v=>h-14-(v-lo)/(hi-lo)*(h-22);x.clearRect(0,0,w,h);
 const col={t:css('--ok'),s:css('--er'),n:css('--mu')};
 paths.res.forEach(r=>{x.beginPath();r.pts.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));x.strokeStyle=col[r.out];x.globalAlpha=r.out==='n'?.22:.4;x.lineWidth=1.2;x.stroke()});x.globalAlpha=1;
 [[o.tp,col.t,'Target'],[o.sl,col.s,'Stop'],[o.e,css('--tx'),'Entry']].forEach(([v,c,t])=>{x.setLineDash([5,4]);x.strokeStyle=c;x.lineWidth=1.5;x.beginPath();x.moveTo(p,Y(v));x.lineTo(w-8,Y(v));x.stroke();x.setLineDash([]);x.fillStyle=c;x.font='10px system-ui';x.fillText(t,w-44,Y(v)-3)});
 x.fillStyle=css('--mu');x.font='10px system-ui';x.fillText(fm(hi),2,12);x.fillText(fm(lo),2,h-16);x.fillText('Day 0',p,h-2);x.fillText('Day '+o.n,w-44,h-2)}
function kpi(o){const L=pnl(o,o.sl),P=pnl(o,o.tp);
 $('kL').textContent=fm(L);$('kP').textContent=fm(P);$('kR').textContent=L<0&&P>0?'1 : '+(P/-L).toFixed(2):'–';$('kB').textContent=fm(o.e*(o.d+o.f)/(o.d-o.f));
 const pc=n=>Math.round(n/paths.N*100)+'%';$('sT').textContent=pc(paths.T);$('sS').textContent=pc(paths.S);$('sN').textContent=pc(paths.O);
 const a=$('sA');a.textContent=fm(paths.avg);a.className=paths.avg>=0?'g':'r'}
function setEx(o){const ex=$('ex');ex.min=o.e*.7;ex.max=o.e*1.3;ex.step=o.e/200;if(!(+ex.value>=+ex.min&&+ex.value<=+ex.max)||ex.dataset.e!==String(o.e)){ex.value=o.tp;ex.dataset.e=o.e}
 const v=+ex.value,pp=pnl(o,v);$('exv').textContent=fm(v);const e=$('exp');e.textContent=fm(pp);e.className=pp>=0?'g':'r'}
function all(rerun){const o=inp();if(!valid(o))return;setEx(o);if(rerun||!paths)sim(o);draw1(o);draw2(o);kpi(o)}
['side','entry','qty','fee','sl','tp','vol','steps'].forEach(i=>$(i).addEventListener('input',()=>all(true)));
$('ex').addEventListener('input',()=>all(false));$('rerun').onclick=()=>all(true);
let cur='trade',legs=[],px=[],jr=[];
try{jr=JSON.parse(localStorage.getItem('tj'))||[]}catch(e){}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function show(t){cur=t;['trade','opt','px','jr'].forEach(k=>{$('p-'+k).style.display=k===t?'':'none'});document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
 if(t==='trade')all(false);else if(t==='opt')oPlot();else if(t==='px')pDraw();else{if(!$('jen').value){$('jen').value=$('entry').value;$('jq').value=$('qty').value}jdraw()}}
$('tabs').onclick=e=>{if(e.target.dataset.t)show(e.target.dataset.t)};
function line(id,ys,hl){const[x,w,h]=chart($(id));x.clearRect(0,0,w,h);if(!ys.length)return;const p=40,H=hl||[];let lo=Math.min(...ys,...H.map(a=>a[0])),hi=Math.max(...ys,...H.map(a=>a[0]));const pd=(hi-lo)*.06||1;lo-=pd;hi+=pd;
 const X=i=>p+i/Math.max(1,ys.length-1)*(w-p-8),Y=v=>h-14-(v-lo)/(hi-lo)*(h-22);
 H.forEach(([v,c,t])=>{x.setLineDash([5,4]);x.strokeStyle=c;x.lineWidth=1;x.beginPath();x.moveTo(p,Y(v));x.lineTo(w-8,Y(v));x.stroke();x.setLineDash([]);x.fillStyle=c;x.font='10px system-ui';x.fillText(t,p+2,Y(v)-3)});
 x.beginPath();ys.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));x.strokeStyle=css('--ac');x.lineWidth=2;x.stroke();x.fillStyle=css('--mu');x.font='10px system-ui';x.fillText(fm(hi),2,12);x.fillText(fm(lo),2,h-16)}
/* options */
const opay=s=>legs.reduce((a,l)=>{const iv=l.t==='Call'?Math.max(s-l.k,0):Math.max(l.k-s,0);return a+(l.a==='Buy'?iv-l.p:l.p-iv)*l.q},0);
function oPlot(){const S=+$('osp').value,[x,w,h]=chart($('c3'));x.clearRect(0,0,w,h);
 $('olegs').innerHTML=legs.map((l,i)=>`<div class="row"><span>${l.a} ${l.t} · strike ${fm(l.k)} · premium ${fm(l.p)} × ${l.q}</span><button data-i="${i}">✕</button></div>`).join('');
 if(!(S>0)||!legs.length){['oMP','oML','oBE','oNP'].forEach(i=>$(i).textContent='-');return}
 const x0=S*.6,x1=S*1.4,n=240,xs=[],ys=[];for(let i=0;i<=n;i++){const v=x0+(x1-x0)*i/n;xs.push(v);ys.push(opay(v))}
 const lo=Math.min(0,...ys),hi=Math.max(0,...ys),pd=(hi-lo)*.08||1,p=40,Y0=lo-pd,Y1=hi+pd;const X=v=>p+(v-x0)/(x1-x0)*(w-p-8),Y=v=>h-22-(v-Y0)/(Y1-Y0)*(h-30),z=Y(0);
 [[1,css('--ok')],[-1,css('--er')]].forEach(([sg,c])=>{x.save();x.beginPath();x.rect(0,sg>0?0:z,w,sg>0?z:h);x.clip();x.beginPath();x.moveTo(X(x0),z);xs.forEach((v,i)=>x.lineTo(X(v),Y(ys[i])));x.lineTo(X(x1),z);x.closePath();x.globalAlpha=.25;x.fillStyle=c;x.fill();x.restore()});
 x.strokeStyle=css('--mu');x.lineWidth=1;x.beginPath();x.moveTo(p,z);x.lineTo(w-8,z);x.stroke();
 x.strokeStyle=css('--tx');x.lineWidth=2.5;x.beginPath();xs.forEach((v,i)=>i?x.lineTo(X(v),Y(ys[i])):x.moveTo(X(v),Y(ys[i])));x.stroke();
 x.setLineDash([4,4]);x.strokeStyle=css('--mu');x.beginPath();x.moveTo(X(S),8);x.lineTo(X(S),h-22);x.stroke();x.setLineDash([]);
 x.fillStyle=css('--mu');x.font='10px system-ui';x.textAlign='center';x.fillText('Spot '+fm(S),X(S),h-8);x.textAlign='left';x.fillText(fm(hi),2,14);x.fillText(fm(lo),2,h-26);
 const e=1e-9,r0=opay(0),mx=Math.max(...ys,r0),mn=Math.min(...ys,r0),up=ys[n]-ys[n-1];
 const mp=$('oMP'),ml=$('oML');mp.textContent=up>e&&ys[n]>=mx-e?'Unlimited':fm(mx);ml.textContent=up<-e&&ys[n]<=mn+e?'Unlimited':fm(mn);
 const be=[];for(let i=1;i<=n;i++){if(ys[i-1]*ys[i]<0)be.push(xs[i-1]+(xs[i]-xs[i-1])*ys[i-1]/(ys[i-1]-ys[i]))}
 $('oBE').textContent=be.length?be.map(fm).join(', '):'None in range';const np=legs.reduce((a,l)=>a+(l.a==='Buy'?-l.p:l.p)*l.q,0);$('oNP').textContent=(np>=0?'Credit ':'Debit ')+fm(Math.abs(np))}
function preset(nm){const S=+$('osp').value,q=+$('oq').value||1,r=v=>Math.round(v*100)/100,L=(a,t,m,pm)=>({a,t,k:r(S*m),p:r(S*pm),q});
 legs={'Long Call':[L('Buy','Call',1,.04)],'Long Put':[L('Buy','Put',1,.04)],'Bull Call Spread':[L('Buy','Call',1,.04),L('Sell','Call',1.1,.015)],'Straddle':[L('Buy','Call',1,.04),L('Buy','Put',1,.04)],
 'Iron Condor':[L('Sell','Put',.95,.02),L('Buy','Put',.9,.008),L('Sell','Call',1.05,.02),L('Buy','Call',1.1,.008)]}[nm]||legs;oPlot()}
$('opre').onchange=()=>{preset($('opre').value);$('opre').value=''};$('osp').oninput=oPlot;
$('oadd').onclick=()=>{const k=+$('ok').value,p=+$('op').value,q=+$('oq').value;if(k>0&&p>=0&&q>0){legs.push({t:$('ot').value,a:$('oa').value,k,p,q});oPlot()}};
$('olegs').onclick=e=>{if(e.target.dataset.i){legs.splice(+e.target.dataset.i,1);oPlot()}};
/* price data */
function parseCSV(t){const L=t.trim().split(/\r?\n/).filter(Boolean);if(L.length<3)return[];const sp=L[0].includes('\t')?'\t':L[0].includes(';')?';':',',H=L[0].split(sp).map(v=>v.trim().toLowerCase().replace(/"/g,''));
 let ci=H.indexOf('close');if(ci<0)ci=H.findIndex(v=>v.includes('close'));if(ci<0)ci=H.length>1?1:0;
 const rows=L.slice(1).map(r=>{const c=r.split(sp).map(v=>v.replace(/"/g,'').trim());return[c[0],parseFloat(c[ci])]}).filter(r=>r[1]>0);
 if(rows.length>1&&Date.parse(rows[0][0])>Date.parse(rows[rows.length-1][0]))rows.reverse();return rows.map(r=>r[1])}
function pDraw(){line('c4',px);if(px.length<3){$('pinfo').textContent='No data loaded yet.';return}
 const r=[];for(let i=1;i<px.length;i++)r.push(Math.log(px[i]/px[i-1]));const m=r.reduce((a,b)=>a+b,0)/r.length,sd=Math.sqrt(r.reduce((a,b)=>a+(b-m)**2,0)/(r.length-1));
 $('pinfo').dataset.v=sd;$('pinfo').textContent=`${px.length} days · latest ${fm(px[px.length-1])} · daily volatility ${(sd*100).toFixed(2)}%`}
function loadPx(a){if(a.length<3){$('pinfo').textContent='Could not read prices. Need a header row and a Close column.';px=[];line('c4',[]);return}px=a;pDraw()}
$('pload').onclick=()=>loadPx(parseCSV($('csv').value));
$('csvf').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(t=>{$('csv').value=t.slice(0,200000);loadPx(parseCSV(t))})};
$('psamp').onclick=()=>{const a=[100];for(let i=1;i<250;i++){const z=Math.sqrt(-2*Math.log(Math.random()||1e-9))*Math.cos(6.2832*Math.random());a.push(a[i-1]*Math.exp(.0003+.015*z))}loadPx(a);$('pinfo').textContent+=' (random sample, not real data)'};
$('puse').onclick=()=>{if(px.length<3){$('pbo').textContent='Load price data first.';return}const o=inp(),a=o.e>0&&o.sl>0?o.sl/o.e:(o.d>0?.95:1.05),b=o.e>0&&o.tp>0?o.tp/o.e:(o.d>0?1.12:.88),l=px[px.length-1],r=v=>Math.round(v*100)/100;
 $('entry').value=r(l);$('sl').value=r(l*a);$('tp').value=r(l*b);$('vol').value=r(+$('pinfo').dataset.v*100);$('pbo').textContent='Trade tab updated: entry = latest close, stop and target keep the same % distance, volatility from your data.'};
$('pbt').onclick=()=>{const o=inp();if(px.length<3){$('pbo').textContent='Load price data first.';return}if(!valid(o)){$('pbo').textContent='Fix the trade inputs first (see Trade tab).';return}
 const a=o.sl/o.e,b=o.tp/o.e;let T=0,S=0,O=0,sum=0,n=0;
 for(let i=0;i<px.length-1;i++){const en=px[i],sl=en*a,tp=en*b,q=Object.assign({},o,{e:en});let out='o',ex=px[px.length-1];
  for(let j=i+1;j<px.length;j++){const v=px[j];if(o.d>0?v<=sl:v>=sl){out='s';ex=sl;break}if(o.d>0?v>=tp:v<=tp){out='t';ex=tp;break}}
  out==='t'?T++:out==='s'?S++:O++;sum+=pnl(q,ex);n++}
 const pc=v=>Math.round(v/n*100)+'%';$('pbo').innerHTML=`Entering on every day of this history with your stop/target distances (daily closes): <b class="g">${pc(T)}</b> hit target first, <b class="r">${pc(S)}</b> hit stop first, ${pc(O)} still open. Average P&amp;L per trade: <b class="${sum>=0?'g':'r'}">${fm(sum/n)}</b>. Past results do not guarantee future ones.`};
/* journal */
function jdraw(){const w=jr.filter(t=>t.pnl>0),l=jr.filter(t=>t.pnl<=0),sm=a=>a.reduce((s,t)=>s+t.pnl,0),tot=sm(jr);
 $('jT').textContent=fm(tot);$('jT').className=tot>=0?'g':'r';$('jW').textContent=jr.length?Math.round(w.length/jr.length*100)+'%':'-';
 $('jA').textContent=fm(w.length?sm(w)/w.length:0)+' / '+fm(l.length?sm(l)/l.length:0);$('jN').textContent=jr.length;
 let c=0;line('c5',jr.length?[0,...jr.map(t=>c+=t.pnl)]:[],[[0,css('--mu'),'0']]);
 $('jlist').innerHTML=jr.map((t,i)=>`<div class="row"><span>${esc(t.sym)} · ${t.d>0?'Buy':'Sell'} ${fm(t.en)} → ${fm(t.ex)}${t.note?' · '+esc(t.note):''}</span><span><b class="${t.pnl>=0?'g':'r'}">${fm(t.pnl)}</b> <button data-i="${i}">✕</button></span></div>`).join('')||'<p class="s">No trades yet.</p>'}
function jsave(){try{localStorage.setItem('tj',JSON.stringify(jr))}catch(e){}}
$('jadd').onclick=()=>{const d=+$('jsd').value,en=+$('jen').value,ex=+$('jex').value,q=+$('jq').value,f=(+$('fee').value||0)/100;
 if(!(en>0&&ex>0&&q>0)){$('jw').textContent='Enter entry, exit and quantity.';return}$('jw').textContent='';
 jr.push({sym:$('jsym').value||'-',d,en,ex,q,note:$('jnt').value,pnl:d*(ex-en)*q-f*(en+ex)*q});jsave();$('jex').value='';$('jnt').value='';jdraw()};
$('jlist').onclick=e=>{if(e.target.dataset.i){jr.splice(+e.target.dataset.i,1);jsave();jdraw()}};
addEventListener('resize',()=>show(cur));preset('Long Call');all(true);
