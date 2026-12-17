const $=id=>document.getElementById(id), rnd=(a,b)=>a+Math.random()*(b-a);
const K=[['💧 Water Network',98,'#22d3ee'],['⚡ Power Supply',97,'#facc15'],['🚗 Traffic Flow',94,'#4ade80'],['🍃 Air Quality',92,'#c084fc'],['🛡️ Emergency Ready',96,'#fb7185']];
const S={
 'Fire':{drop:[25,20,15,30,30],color:'#f97316',cause:'Fire in the industrial area',zone:'Zone 5',area:'1.2 km²',people:5000,acts:['Send fire engines','Evacuate nearby blocks','Cut local power']},
 'Pandemic':{drop:[5,6,30,0,45],color:'#34d399',cause:'Fast-spreading infection',zone:'All zones',area:'Whole city',people:90000,acts:['Add hospital beds','Start testing camps','Issue health advisory']},
 'Heavy Rain':{drop:[22,6,28,0,12],color:'#38bdf8',cause:'Heavy rainfall and drainage overflow',zone:'Zone 4',area:'2.8 km²',people:12000,acts:['Open drainage gates','Redirect traffic','Alert nearby hospitals']},
 'Heatwave':{drop:[20,30,5,18,10],color:'#fb923c',cause:'Temperature above 43°C',zone:'Zone 2',area:'6.1 km²',people:30000,acts:['Balance the power grid','Open cooling centres','Supply extra water']},
 'Earthquake':{drop:[30,35,45,10,38],color:'#f87171',cause:'Magnitude 5.8 tremor',zone:'Zone 1',area:'9.4 km²',people:45000,acts:['Dispatch rescue teams','Shut gas lines','Inspect bridges']},
 'Cyber Attack':{drop:[12,40,25,0,20],color:'#a855f7',cause:'Intrusion in the grid control system',zone:'Control centre',area:'City network',people:60000,acts:['Isolate infected servers','Switch to manual control','Restore from backup']}};
let val=K.map(k=>k[1]), pick='Heavy Rain', active=null, ticks=0, flat=false, co2=12.5, saved=4.2;
const hist=[[],[],[]], spark=K.map(k=>Array(24).fill(k[1]));

$('dash').innerHTML=K.map((k,i)=>`<div class="c" style="--a:${k[2]}">${k[0]}<b id="v${i}"></b><canvas id="s${i}" width="160" height="30"></canvas></div>`).join('');
$('types').innerHTML=Object.keys(S).map(n=>`<button data-n="${n}" class="${n===pick?'on':''}">${n}</button>`).join('');
$('types').onclick=e=>{const n=e.target.dataset.n;if(!n||active)return;pick=n;[...$('types').children].forEach(b=>b.classList.toggle('on',b.dataset.n===n));};

function line(c,data,color,clear){
 const x=c.getContext('2d');if(clear)x.clearRect(0,0,c.width,c.height);
 x.strokeStyle=color;x.lineWidth=2;x.shadowColor=color;x.shadowBlur=8;x.beginPath();
 data.forEach((v,i)=>x.lineTo(i*c.width/(data.length-1),c.height-v/105*c.height));x.stroke();
}
function calm(){$('alert').style.setProperty('--a','#22c55e');$('alert').innerHTML='<h2>✅ AI monitor</h2><p>All zones are normal. No action needed.</p>';}
$('start').onclick=()=>{
 if(active)return;const s=S[pick];active=pick;ticks=12;$('start').disabled=true;
 $('alert').style.setProperty('--a','#ef4444');
 $('alert').innerHTML=`<h2>⚠️ AI alert</h2><p><b>${pick} in ${s.zone}</b></p><p>Cause: ${s.cause}</p><p>Affected area: ${s.area}</p><p>Est. impact: ${s.people.toLocaleString()}+ people</p><p>Recommended actions:</p><ul>${s.acts.map(a=>'<li>'+a+'</li>').join('')}</ul>`;
};
function tick(){
 const s=S[active];
 val=val.map((v,i)=>{const goal=s&&ticks>5?K[i][1]-s.drop[i]:K[i][1];return Math.max(0,Math.min(100,v+(goal-v)*.4+rnd(-.4,.4)));});
 val.forEach((v,i)=>{spark[i].push(v);spark[i].shift();line($('s'+i),spark[i],K[i][2],true);
  $('v'+i).textContent=i===3?(v>80?'Good':v>65?'Moderate':'Poor'):Math.round(v)+'%';});
 hist.forEach((h,i)=>{h.push(val[i]);if(h.length>40)h.shift();});
 if(hist[0].length>1)hist.forEach((h,i)=>line($('chart'),h,K[i][2],i===0));
 const names=['Water supply','Power grid','Road network','Emergency services'],ix=[0,1,2,4];
 $('infra').innerHTML=names.map((n,j)=>`${n}: ${Math.round(val[ix[j]])}%<div class="bar"><s style="width:${val[ix[j]]}%;background:${K[ix[j]][2]}"></s></div>`).join('');
 co2+=.01;saved+=.002;$('co2').textContent=co2.toFixed(2);$('saved').textContent=saved.toFixed(3);
 const d=new Date();$('clock').textContent=d.toLocaleString();
 $('weather').textContent=active==='Heatwave'?'☀️ 44°C | Humidity 30%':active==='Heavy Rain'?'🌧️ 24°C | Humidity 96%':'⛅ 28°C | Humidity 72%';
 if(active){ticks--;
  const low=Math.min(...val.map((v,i)=>v-K[i][1]));
  $('out').innerHTML=`<b>${active}</b>: ${ticks>5?'impact phase':'recovery phase'}<br>Progress ${Math.round((12-ticks)/12*100)}%<br>Largest drop now: ${Math.round(-low)} points`;
  if(!ticks){
   const worst=s.drop.indexOf(Math.max(...s.drop)),score=Math.round(100-s.drop.reduce((a,b)=>a+b)/5);
   $('out').innerHTML=`<b>${active}: finished</b><br>Hardest hit: ${K[worst][0]}<br>Planned drop: ${s.drop[worst]} points<br>Resilience score: ${score}/100<br>People affected: ${s.people.toLocaleString()}+<br>First action: ${s.acts[0]}`;
   active=null;$('start').disabled=false;calm();
  }
 }
}

const cv=$('city'),c=cv.getContext('2d');
const towers=[];for(let r=0;r<7;r++)for(let q=0;q<13;q++)towers.push({x:25+q*68+(r%2)*25,y:120+r*52,h:rnd(30,100)+(q===6&&r===2?110:0),col:['#1e3a8a','#1d4ed8','#4c1d95','#0e7490'][q*r%4]});
const badges=[['💧 Water healthy',150,90,'#22d3ee',0],['🍃 Air good',600,50,'#4ade80',3],['🚗 Traffic smooth',60,340,'#c084fc',2],['⚡ Power stable',470,350,'#facc15',1]];
function draw(t){
 c.fillStyle='#050d26';c.fillRect(0,0,900,460);
 for(let i=0;i<5;i++){const y=130+i*75;c.strokeStyle='#27346b';c.lineWidth=16;c.beginPath();c.moveTo(0,y);c.lineTo(900,y);c.stroke();
  for(let j=0;j<9;j++){c.fillStyle=j%2?'#facc15':'#f0abfc';c.fillRect((t/(12+i*3)+j*105)%900,y-3,12,5);}}
 towers.forEach((b,i)=>{const h=flat?0:b.h;
  c.fillStyle=b.col;c.fillRect(b.x,b.y-h,30,h+14);
  c.fillStyle='#60a5fa';c.fillRect(b.x,b.y-h,30,4);
  c.fillStyle='#bae6fd';for(let y=b.y-h+10;y<b.y;y+=12)for(let k=0;k<3;k++)if((i+y+k)%3)c.fillRect(b.x+5+k*9,y,3,5);});
 const s=S[active];
 if(s){for(let i=0;i<3;i++){const r=(t/20+i*35)%105;c.strokeStyle=s.color;c.lineWidth=3;c.beginPath();c.ellipse(720,260,r,r/2.5,0,0,7);c.stroke();}
  if(active==='Heavy Rain'){c.lineWidth=1;for(let i=0;i<150;i++){const x=rnd(0,900),y=rnd(0,460);c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+12);c.stroke();}}}
 c.font='bold 16px system-ui';
 badges.forEach(([n,x,y,col,i])=>{const bad=val[i]<K[i][1]-8,text=bad?n.split(' ').slice(0,2).join(' ')+' at risk':n;
  c.fillStyle='#030817dd';c.fillRect(x,y,170,32);c.strokeStyle=bad?'#f87171':col;c.lineWidth=2;c.strokeRect(x,y,170,32);c.fillStyle='#fff';c.fillText(text,x+10,y+22);});
 cv.style.transform=active==='Earthquake'?`translateX(${rnd(-4,4)}px)`:'';
 requestAnimationFrame(draw);
}
$('view').onclick=e=>{flat=!flat;e.target.textContent=flat?'Switch to 3D':'Switch to 2D';};
$('dl').onclick=()=>{
 const text='CityNexus report (simulated)\n'+new Date().toLocaleString()+'\n'+K.map((k,i)=>k[0]+': '+Math.round(val[i])+'%').join('\n')+'\n\n'+$('out').innerText;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='citynexus-report.txt';a.click();
};
calm();tick();setInterval(tick,1000);requestAnimationFrame(draw);

const Z=[['Zone 1','Old market'],['Zone 2','IT park'],['Zone 3','University'],['Zone 4','Riverside'],['Zone 5','Industrial'],['Zone 6','Airport']];
function zones(){const f=$('find').value.toLowerCase(),s=S[active];
 $('zt').innerHTML='<tr><th>Zone</th><th>Area</th><th>Status</th></tr>'+Z.filter(z=>z.join(' ').toLowerCase().includes(f)).map(z=>`<tr><td>${z[0]}</td><td>${z[1]}</td><td>${s&&(s.zone===z[0]||s.zone==='All zones')?'🔴 Alert':'🟢 Normal'}</td></tr>`).join('');}
$('find').oninput=zones;
$('ask').onclick=()=>{const q=$('q').value.trim();if(!q)return;const i=['water','power','traffic','air','emergency'].findIndex(w=>q.toLowerCase().includes(w));
 const a=i>=0?`${K[i][0]} is at ${Math.round(val[i])}%. ${val[i]<85?'It needs attention.':'It is healthy.'}`:active?`A ${active} simulation is running. First action: ${S[active].acts[0]}.`:`City average is ${Math.round(val.reduce((x,y)=>x+y)/5)}%.`;
 const p=document.createElement('p');p.textContent='You: '+q+' | AI: '+a;$('chat').prepend(p);$('q').value='';};
$('q').onkeydown=e=>{if(e.key==='Enter')$('ask').click();};
let list=[];try{list=JSON.parse(localStorage.getItem('cn-inc'))||[];}catch(e){}
function showInc(){$('list').textContent='';list.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t+' (tap to resolve)';b.onclick=()=>{list.splice(i,1);showInc();};$('list').append(b);});
 try{localStorage.setItem('cn-inc',JSON.stringify(list));}catch(e){}}
$('add').onclick=()=>{const p=$('place').value.trim();if(!p){$('place').placeholder='Enter a location first';return;}list.unshift($('type').value+' at '+p);$('place').value='';showInc();};
const bar=(n,v,c)=>`${n}: ${Math.round(v)}%<div class="bar"><s style="width:${v}%;background:${c}"></s></div>`;
let last=null;const runs=[];
function extra(){const sol=+$('solar').value;
 $('energy').innerHTML=bar('Solar',sol,'#facc15')+bar('Wind',(100-sol)*.3,'#22d3ee')+bar('Thermal',(100-sol)*.7,'#fb7185');
 $('services').innerHTML=bar('Hospital beds free',val[4]*.45,'#fb7185')+bar('Ambulances ready',val[4]*.9,'#c084fc')+bar('Buses on time',val[2]*.93,'#4ade80')+bar('Metro on time',val[1]*.98,'#22d3ee');
 const h=new Date().getHours();
 $('fc').innerHTML='<tr><th>Hour</th><th>Power MW</th><th>Traffic</th></tr>'+[1,2,3,4,5,6].map(n=>{const t=(h+n)%24,peak=(t>=8&&t<11)||(t>=17&&t<21);return `<tr><td>${t}:00</td><td>${peak?520:t<6?310:420}</td><td>${peak?'Heavy':t<6?'Light':'Medium'}</td></tr>`;}).join('');
 zones();
 if(last&&!active){const d=S[last].drop,score=Math.round(100-d.reduce((a,b)=>a+b)/5),time=new Date().toLocaleTimeString();runs.push([time,last,score]);
  const r=$('hist').insertRow(1);[time,last,score].forEach(x=>r.insertCell().textContent=x);}
 last=active;
}
$('csv').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Time,Scenario,Score\n'+runs.map(r=>r.join(',')).join('\n')],{type:'text/csv'}));a.download='citynexus-history.csv';a.click();};
$('light').onchange=e=>document.body.classList.toggle('light',e.target.checked);
setInterval(()=>{if($('auto').checked&&!active){const n=Object.keys(S);$('types').querySelector(`[data-n="${n[Math.random()*n.length|0]}"]`).click();$('start').click();}},18000);
showInc();extra();setInterval(extra,1000);

const score=n=>Math.round(100-S[n].drop.reduce((a,b)=>a+b)/5);
const verdict=v=>v>=85?'🟢 City handles it well':v>=75?'🟡 Needs attention':'🔴 Critical';
function single(n){const s=S[n];
 return `<h2>${n}: ${verdict(score(n))} (${score(n)}/100)</h2><table><tr><th>System</th><th>Normal</th><th>Planned low</th><th>Change</th></tr>`+
 K.map((k,i)=>`<tr><td>${k[0]}</td><td>${k[1]}%</td><td>${k[1]-s.drop[i]}%</td><td>-${s.drop[i]}</td></tr>`).join('')+
 `</table><p>Result: ${s.people.toLocaleString()}+ people affected in ${s.zone}. Start with: ${s.acts.join(', ').toLowerCase()}.</p>`;}
let prev=null;
setInterval(()=>{if(prev&&!active)$('final').innerHTML=single(prev);
 if(active&&!prev)$('final').textContent=active+' is running. Results appear when it ends.';prev=active;},500);
$('all').onclick=()=>{const n=Object.keys(S).sort((a,b)=>score(a)-score(b));
 $('final').innerHTML='<table><tr><th>Scenario (worst first)</th><th>Score</th><th>People</th><th>Verdict</th></tr>'+n.map(x=>`<tr><td>${x}</td><td>${score(x)}</td><td>${S[x].people.toLocaleString()}</td><td>${verdict(score(x))}</td></tr>`).join('')+'</table>'+n.map(single).join('');};

// ===== LIVE DATA: change these two lines to customise =====
const DEFAULT_CITY='Kolkata';
const HOURS=8;
async function getJSON(u){const r=await fetch(u);if(!r.ok)throw new Error(r.status);return r.json();}
async function live(name){
 $('now').textContent='Loading...';$('next').innerHTML='';
 try{
  const g=await getJSON('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(name));
  if(!g.results){$('now').textContent='City not found. Check the spelling.';return;}
  const p=g.results[0],at=`latitude=${p.latitude}&longitude=${p.longitude}&timezone=auto`;
  const [w,a]=await Promise.all([
   getJSON(`https://api.open-meteo.com/v1/forecast?${at}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&hourly=temperature_2m,precipitation_probability&forecast_hours=${HOURS}`),
   getJSON(`https://air-quality-api.open-meteo.com/v1/air-quality?${at}&current=us_aqi,pm2_5`)]);
  const c=w.current,q=a.current,tips=[];
  if(c.temperature_2m>=38)tips.push('Very hot: stay indoors at noon and drink water.');
  if(Math.max(...w.hourly.precipitation_probability)>=60)tips.push('Rain likely: carry an umbrella.');
  if(q.us_aqi>100)tips.push('Air is unhealthy for sensitive people: consider a mask.');
  $('now').textContent=`${p.name}, ${p.country||''}: ${c.temperature_2m}°C, humidity ${c.relative_humidity_2m}%, wind ${c.wind_speed_10m} km/h, rain ${c.precipitation} mm. US AQI ${q.us_aqi??'n/a'}, PM2.5 ${q.pm2_5??'n/a'} µg/m³. ${tips.join(' ')||'No special advice right now.'}`;
  $('next').innerHTML='<tr><th>Time</th><th>Temp</th><th>Rain chance</th></tr>'+w.hourly.time.map((t,i)=>`<tr><td>${t.slice(11)}</td><td>${w.hourly.temperature_2m[i]}°C</td><td>${w.hourly.precipitation_probability[i]}%</td></tr>`).join('');
 }catch(e){$('now').textContent='Live data could not load. Check your internet and try again.';}
}
$('go').onclick=()=>{const n=$('cityname').value.trim();if(n)live(n);};
$('cityname').onkeydown=e=>{if(e.key==='Enter')$('go').click();};
$('cityname').value=DEFAULT_CITY;live(DEFAULT_CITY);
                                                           
