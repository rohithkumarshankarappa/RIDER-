window.onerror=()=>{const m=document.getElementById('main');if(m&&!m.innerHTML.trim())m.innerHTML='<p>Something went wrong. <button onclick="localStorage.removeItem(\'rh2\');location.reload()">Reset and reload</button></p>'};
const LV=['Beginner','Intermediate','Pro'];
const Q=[['How long have you been riding?',['Under 1 year','1 to 3 years','Over 3 years']],['Longest ride in one day?',['Under 100 km','100 to 300 km','Over 300 km']],['What do you wear on a highway?',['Helmet only','Helmet, jacket, gloves and boots','Sunglasses and a cap'],1],['Braking on a wet road, you should',['Grab the front brake','Brake gently and early with both','Use only the clutch'],1],['On an open straight, a group rides',['Side by side','Staggered with a safe gap','Bumper to bumper'],1]];
const P={
  Bengaluru:[12.97,77.59],
  'Nandi Hills':[13.37,77.68],
  Chikmagalur:[13.32,75.77],
  Coorg:[12.42,75.74],
  Wayanad:[11.61,76.08],
  Ooty:[11.41,76.7],
  Mysuru:[12.3,76.64],
  Gokarna:[14.55,74.32]
};
const M=[12.52,76.9],
Y=[12.3,76.64];
const VIA={
  'Nandi Hills':[[13.25,77.71]],
  Chikmagalur:[[13,76.1]],
  Coorg:[M,Y,[12.46,75.96]],
  Wayanad:[M,Y,[11.81,76.69]],
  Ooty:[M,Y,[11.81,76.69]],
  Mysuru:[M],
  Gokarna:[[13.34,77.1],[13.93,75.57]]
};
const SOLO={
  'Nandi Hills':'Short morning ride, a good first solo',
  Mysuru:'Easy day trip; check which roads allow two-wheelers',
  Chikmagalur:'Hills and coffee estates for a weekend',
  Coorg:'Winding roads; avoid heavy monsoon days',
  Gokarna:'Long coastal trip with a night halt'
};
const RENT=[['Royal Brothers','Bikes, several pickup points','https://www.royalbrothers.com/'],['MotoRentIndia','Bikes, Shantinagar','https://www.motorentindia.com/'],['Twist Throttle','Bikes, BTM Layout','https://twistthrottle.in/'],['RideX Bengaluru','Bikes and scooters','https://www.ridexblr.in/'],['TREKKERS','Riding gear, Nagasandra','https://trekkers.co.in/'],['Outdoor Gear Rental','Riding gear, Bommanahalli','https://www.xdogtrekking.com/']];
let S={},
tab='Home',
dest='Coorg',
roads='',
note='';
try{
  S=JSON.parse(localStorage.getItem('rh2'))||{};
  roads=localStorage.getItem('rvroads')||''
}catch(e){}
S={
  user:null,
  joined:[],
  trips:[],
  set:{},
  mine:[],
  ...S
};
let mode='signup',
msg='';
if(S.user&&!S.user.guest&&(!S.user.email||(DB_URL&&!S.user.auth)))S.user=null;
const save=()=>{
  try{
    localStorage.setItem('rh2',JSON.stringify(S))
  }catch(e){}
};
const esc=s=>String(s).replace(/[<>&"'`]/g,'');
const xy=([a,o])=>[(o-73.8)/4.4*400,(15-a)/4.1*372];
const join=n=>`<button data-a="join" data-v="${n}" aria-pressed="${S.joined.includes(n)}">${S.joined.includes(n)?'Joined ✓':'Join'}</button>`;
const card=(h,p,x='')=>`<div class="card"><h3>${h}</h3><p>${p}</p>${x}</div>`;
const go=(t,l)=>`<button data-t="${t}">${l}</button>`;
const see=n=>`<button data-a="see" data-v="${n}">View route</button>`;
const link=(u,l,c='')=>`<a class="btn ${c}" target="_blank" rel="noopener" href="${u}">${l}</a>`;
const ride=()=>`<div class="card ride"><img src="assets/photo-4.jpg" alt="Hill road"><div><h3>Coorg Ride</h3>📅 Sat, 2 Jan<br>📍 Bengaluru → Coorg<br>👥 12 going <small>(sample)</small><br>${join('Coorg Ride')}</div></div>`;
const map=()=>`<svg viewBox="0 0 400 372" role="img" aria-label="Route sketch to ${dest}"><path fill="none" stroke="var(--mute)" stroke-width=".8" d="${roads}"/><polyline fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="7 6" points="${[P.Bengaluru,...VIA[dest]||[],P[dest]].map(xy).join(' ')}"/>${Object.entries(P).map(([n,p])=>{const[x,y]=xy(p);return`<circle cx="${x}" cy="${y}" r="${n==dest?8:4}" fill="var(--red)"/><text x="${x>340?x-8:x+8}" y="${y-6}" text-anchor="${x>340?'end':'start'}">${n}</text>`}).join('')}</svg>`;
let style='All',only=false;
const STYLE={'Nandi Hills':'Short rides',Chikmagalur:'Mountains',Coorg:'Mountains',Wayanad:'Touring',Ooty:'Mountains',Mysuru:'Short rides',Gokarna:'Coast'};
const planner=()=>`<h2>Plan by your interest</h2><select id="style" aria-label="Riding style">${['All',...new Set(Object.values(STYLE))].map(x=>`<option ${x==style?'selected':''}>${x}</option>`).join('')}</select><div class="grid">${Object.keys(STYLE).filter(n=>style=='All'||STYLE[n]==style).map(n=>card(n,STYLE[n],see(n))).join('')}</div>`;
const V={
  Home:()=>`<div class="hero"><h1>RIDE<b>VIBE</b></h1><h2>Plan. Ride. Explore.</h2><p>Find riding partners, discover new routes,<br>and hit the roads together!</p><button class="cta" data-t="Explore Routes">Start Planning →</button></div><div class="strip">${[['Community','👥','Find Riding Partners'],['Explore Routes','🗺️','Discover New Routes'],['Safety Hub','🛡️','Ride Safely'],['Find Rides','📅','Plan Group Rides']].map(x=>`<button data-t="${x[0]}"><span>${x[1]}</span>${x[2]}</button>`).join('')}</div><div class="cols"><div><h2>Upcoming Rides</h2>${ride()}<button data-t="Find Rides">View all →</button></div><div><h2>Popular Routes</h2><div class="card"><img class="photo" src="assets/photo-5.jpg" alt="Coastal road"><h3>Nandi Hills</h3>📍 60 km <button data-a="see" data-v="Nandi Hills">View route</button></div><button data-t="Explore Routes">View all →</button></div><div class="card quick"><h3>Quick Access</h3><button data-soon="Live tracking isn’t connected yet.">➤ Live Tracking</button><button data-t="Safety Hub">🛡️ Safety Check</button><button data-t="Find Rides">📅 My Rides</button><button data-soon="Messages aren’t connected yet.">💬 Messages</button></div></div><div class="cols"><div style="grid-column:span 2"><h2>Rider Community</h2><img class="faces" src="assets/photo-6.jpg" alt="Sample rider portraits"><br><button data-t="Community">View all →</button></div><div class="card promo"><h3>Join a community of riders like you!</h3>${S.user.guest?'<button data-a="out">Sign Up Now →</button>':'<button data-t="Community">Join a crew →</button>'}</div></div>`,
  'Find Rides':()=>`<h2>Upcoming rides</h2>${ride()}${planner()}<h2>My trips</h2>${S.trips.map(t=>card(t,'Saved trip',see(t)+` <button data-a="drop" data-v="${t}">Remove</button>`)).join('')||'<p>No trips yet. Save one under Explore Routes.</p>'}`,
  'Explore Routes':()=>`<h2>Route map</h2><p><select id="dest" aria-label="Destination">${Object.keys(VIA).map(n=>`<option ${n==dest?'selected':''}>${n}</option>`).join('')}</select> <button class="cta" data-a="trip">Save trip</button></p>${map()}<p><small>Sketch through main towns, not for navigation.</small></p><p>${link('https://www.google.com/maps/dir/?api=1&destination='+P[dest],'Open in Google Maps','cta')} ${link('https://organicmaps.app/','Get Organic Maps')}</p>${card('Import road map',`GeoJSON from ${link('https://overpass-turbo.eu','Overpass Turbo')}`,`<input type="file" id="mapfile" accept=".geojson,.json,.txt"><p role="status">${note}</p><small>Road data © OpenStreetMap contributors.</small>`)}<h2>World map</h2><div id="w" class="card" style="height:300px">The world map needs internet to load.</div><h2>Solo rides</h2><p><small>Tell someone your route and return time.</small></p><div class="grid">${Object.entries(SOLO).map(([n,d])=>card(n,d,see(n))).join('')}</div>`,
  Community:()=>`${card('Good next steps for a '+LV[S.user.l],['Take a safety course, join a short breakfast ride and practise braking in an empty lot.','Try a weekend ride to Coorg and practise riding sweep.','Lead a crew ride or mentor a beginner.'][S.user.l])}<h2>Crews</h2><button data-a="only" aria-pressed="${only}">Verified only</button><p><small>“Verified” badges are sample labels. No real checks have been done.</small></p><div class="grid">${[['Ghat Runners','Mountains',2,1],['Coastline Riders','Coast',1,1],['Sunday Breakfast Club','Short rides',0,1],...S.mine].filter(g=>!only||g[3]===1).map(g=>card(g[0],`${g[3]===1?'✓ Verified (sample)<br>':''}${g[1]}<br><small>Usual level: ${LV[g[2]]}. Everyone can join.${g[2]<=S.user.l?' Recommended.':''}</small>`,join(g[0]))).join('')}</div><h2>Riders</h2><div class="grid">${['Asha','Imran','Joel'].map(n=>card(n,'Sample rider',join(n))).join('')}</div><form class="card"  id="g"><h2>Register your group</h2><label>Group name <input name="n" required maxlength="40"></label><label>Meeting point and next ride <input name="s" required maxlength="80"></label><label>Usual level <select name="l">${LV.map((l,i)=>`<option value="${i}">${l}</option>`).join('')}</select></label><button class="cta">Register group</button><p><small>Saved on this device only.</small></p></form>`,
  Rent:()=>`<h2>Rent bikes and gear in Bengaluru</h2><p><small>No tie-up with RideVibe. Confirm price, deposit and availability with them.</small></p><div class="grid">${RENT.map(r=>card(r[0],r[1],link(r[2],'Website','cta')+' '+link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r[0]+' Bengaluru'),'Map'))).join('')}</div>`,
  'Safety Hub':()=>safety(),
  Profile:()=>card(esc(S.user.n),'Level: <b>'+LV[S.user.l]+'</b><br>'+esc(S.user.phone)+'<br>'+esc(S.user.email)+(S.user.auth?'':'<br><small>Saved on this device only.</small>'),'<button data-a="out">Sign out</button>')+card('Group connectivity',['Share live location on rides','Stop alerts for my crew','Messages from crew only'].map((x,i)=>`<label><input type="checkbox" data-s="${i}" ${S.set[i]?'checked':''}> ${x}</label>`).join(''),'<small>Choices are saved. Live features aren’t connected yet.</small>')
};
const PW=(label,auto)=>`<label>${label} <input name="pw" type="password" required minlength="8" maxlength="72" autocomplete="${auto}"></label>`;
const GUEST='<p><button type="button" data-a="guest">Explore as guest</button><br><small>No account is created and nothing is sent.</small></p>';
const login=()=>mode=='login'?`<form class="card" id="f"><h2>Log in</h2><label>Email <input name="email" type="email" required autocomplete="username" value="${esc(S.email||'')}"></label>${PW('Password','current-password')}<button class="cta">Log in</button> <button type="button" data-a="mode">Create an account</button><p id="err" role="alert">${msg}</p>${GUEST}</form>`:`<form class="card" id="f"><h2>Create your rider account</h2><label>Rider name <input name="n" required maxlength="30" autocomplete="name"></label><label>Phone number <input name="phone" type="tel" required pattern="[0-9+ ]{10,15}" maxlength="15" autocomplete="tel"></label><label>Email <input name="email" type="email" required maxlength="100" autocomplete="email"></label>${PW('Password, at least 8 characters','new-password')}<label>Confirm password <input name="pw2" type="password" required minlength="8" maxlength="72" autocomplete="new-password"></label>${Q.map((q,i)=>`<label>${q[0]}<select name="q${i}" required><option value="">Pick one</option>${q[1].map((o,j)=>`<option value="${j}">${o}</option>`).join('')}</select></label>`).join('')}<label><input type="checkbox" required> I’m 18 or older and agree that RideVibe may store my name, phone, email and level. I can ask for them to be deleted. <a href="privacy.html" target="_blank">Privacy notice</a></label><button class="cta">Create account</button> <button type="button" data-a="mode">I already have an account</button><p><small>Level answers don’t verify identity or licence.${DB_URL?'':' Preview mode: no database is connected, so your password isn’t saved or checked.'}</small></p><p id="err" role="alert">${msg}</p>${GUEST}</form>`;
let W;
let SF={
  name:'',
  phone:'',
  blood:'',
  med:'',
  due:0
};
try{
  Object.assign(SF,JSON.parse(localStorage.getItem('rvsafe'))||{})
}catch(e){}
const keep=()=>{
  try{
    localStorage.setItem('rvsafe',JSON.stringify(SF))
  }catch(e){}
};
let loc='';
const msgs=()=>{
  const t=encodeURIComponent('I need help. Please call me.'+loc),
  w=document.getElementById('wa'),
  m=document.getElementById('sms');
  if(w)w.href='https://wa.me/?text='+t;
  if(m)m.href='sms:'+SF.phone.replace(/[^0-9+]/g,'')+'?&body='+t
};
const ticks=a=>a.map(x=>`<label><input type="checkbox" class="chk"> ${x}</label>`).join('');
const field=(k,l,t='text')=>`<label>${l}<input data-k="${k}" type="${t}" maxlength="80" value="${esc(SF[k])}"></label>`;
const near=q=>link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' near me'),q);
const safety=()=>`<h2>Safety Hub</h2>`+card('Emergency contact and medical ID',field('name','Contact name')+field('phone','Contact phone','tel')+field('blood','Your blood group')+field('med','Allergies, conditions, medicines'),(SF.phone?`<a class="btn cta" href="tel:${SF.phone.replace(/[^0-9+]/g,'')}">Call ${esc(SF.name)||'contact'}</a><br>`:'')+'<small>Saved on this phone only. Also set up your phone’s own medical ID and crash alerts.</small>')
+card('Ride check-in timer',SF.due?'Check in by '+new Date(SF.due).toLocaleTimeString():'Set how long until you should be safe.',SF.due?'<button class="cta" data-x="safe">I’m safe</button>':'<button data-x="t60">1 hour</button> <button data-x="t90">90 min</button> <button data-x="t180">3 hours</button>')+'<p><small>Alerts only on this phone while the site is open. Nobody else is notified.</small></p>'
+card('Fit to ride?',ticks(['No alcohol or drugs','Slept well and feel alert','Not unwell or on medicine that causes drowsiness']),'')
+card('Bike and gear check',ticks(['Tyre pressure and tread','Both brakes','Chain, clutch and cables','Lights, horn, indicators, mirrors','Fuel and oil, no leaks','Full-face ISI-marked helmet, strapped','Jacket, gloves, boots, knee guards','Licence, RC, insurance, PUC','First-aid and puncture kit, water','Route and return time shared']),'<p id="ready" role="status">Tick everything before you start.</p>')
+card('Find help nearby',['Hospital','Police station','Fuel station','Puncture repair'].map(near).join(' '),'')
+card('If there’s a crash','<ul><li>Make the area safe and warn traffic.</li><li>Call 112 and follow the operator’s instructions.</li><li>Don’t move the injured person unless there is immediate danger.</li><li>Leave the helmet on unless you can’t check or support breathing.</li><li>Press firmly on heavy bleeding with clean cloth.</li><li>If they aren’t breathing normally, start CPR.</li></ul>','<small>A first-aid course is the best preparation.</small>')
+card('On the road','<ul><li>Keep a two-second gap, more in rain.</li><li>Stagger in groups; single file on bends.</li><li>Brief hand signals, a lead and a sweep.</li><li>Take a break about every 90 minutes.</li><li>Check the weather and avoid riding when exhausted.</li></ul>','');
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-x]');
  if(!b)return;
  const x=b.dataset.x;
  if(x=='loc'){
    const n=document.getElementById('locs'),
    no=()=>n.textContent='Location unavailable. Tell them where you are.';
    n.textContent='Finding you…';
    if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{
      loc=' My location: https://maps.google.com/?q='+p.coords.latitude+','+p.coords.longitude;
      msgs();
      n.textContent='Location added. Choose WhatsApp or text.'
    },no,{
      timeout:8000
    });
    else no();
    return
  }
  SF.due=x=='safe'?0:Date.now()+x.slice(1)*60000;
  keep();
  draw()
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.k){
    SF[t.dataset.k]=t.value;
    keep();
    msgs()
  }
  if(t.className=='chk'){
    const all=[...document.querySelectorAll('.chk')],
    n=all.filter(c=>!c.checked).length;
    document.getElementById('ready').textContent=n?n+' checks left.':'All checks done. Ride safe.'
  }
});
let rang=0;
if(window.setInterval)window.setInterval(()=>{
  if(SF.due&&Date.now()>SF.due&&rang!=SF.due){
    rang=SF.due;
    document.getElementById('sos').open=true;
    document.getElementById('locs').textContent='Check-in overdue. Are you safe? Mark it in Safety Hub.';
    if(navigator.vibrate)navigator.vibrate([500,200,500])
  }
},15000);
msgs();
const IC={Home:'M3 11l9-8 9 8M5 10v10h14V10','Find Rides':'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5','Explore Routes':'M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4',Community:'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-7 12-7 12 0M17 6a3 3 0 010 6M18 15c2 1 3 2 3 5',Rent:'M5 19a3 3 0 100-6 3 3 0 000 6zM19 19a3 3 0 100-6 3 3 0 000 6zM5 16l5-7h5l4 7M13 6h3','Safety Hub':'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6',Profile:'M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-9 16-9 16 0'};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-soon]');document.getElementById('soon').textContent=b?b.dataset.soon:''});
document.addEventListener('keydown',e=>{if(e.target.id!='q'||e.key!='Enter'||!S.user)return;const v=e.target.value.trim().toLowerCase(),n=Object.keys(VIA).find(n=>v&&n.toLowerCase().includes(v));if(n){dest=n;tab='Explore Routes';draw()}else document.getElementById('soon').textContent='No matching destination.'});
function draw(){
  nav.innerHTML=S.user?Object.keys(V).map(t=>`<button data-t="${t}" aria-pressed="${t==tab}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[t]}"/></svg><span>${t}</span></button>`).join(''):'';
  main.innerHTML=S.user?V[tab]():login();
  if(W){
    W.dispose();
    W=null
  }
  const el=document.getElementById('w');
  if(el&&window.echarts&&echarts.getMap('world')){
    el.textContent='';
    W=echarts.init(el);
    W.setOption({
      geo:{
        map:'world',
        roam:true,
        itemStyle:{
          areaColor:'#44444c'
        }
      },
      series:[{
        type:'scatter',
        coordinateSystem:'geo',
        itemStyle:{
          color:'#ee463d'
        },
        data:Object.values(P).map(p=>[p[1],p[0]])
      }]
    })
  }
}
document.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const{
    t,
    a,
    v
  }=b.dataset;
  if(!t&&!a)return;
  if(t)tab=t;
  if(a=='join')S.joined=S.joined.includes(v)?S.joined.filter(x=>x!=v):[...S.joined,v];
  if(a=='see'){
    dest=v;
    tab='Explore Routes'
  }
  if(a=='trip'){
    if(!S.trips.includes(dest))S.trips.push(dest);
    tab='Find Rides'
  }
  if(a=='drop')S.trips=S.trips.filter(x=>x!=v);
  if(a=='only')only=!only;
  if(a=='guest'){
    S.user={n:'Guest',phone:'',email:'',l:0,guest:true}
  }
  if(a=='out'){
    S.user=null;
    mode=DB_URL?'login':'signup';
    msg=''
  }
  if(a=='mode'){
    mode=mode=='login'?'signup':'login';
    msg=''
  }
  save();
  draw()
};
document.onsubmit=async e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  msg='';
  if(e.target.id=='g'){
    S.mine.push([esc(f.get('n')),esc(f.get('s')),+f.get('l')]);
    save();
    draw();
    return
  }
  const email=f.get('email').trim(),
  password=f.get('pw'),
  err=document.getElementById('err'),
  b=e.target.querySelector('.cta');
  const api=async(path,body)=>{
    const r=await fetch(DB_URL+'/auth/v1/'+path,{
      method:'POST',
      headers:{
        apikey:DB_KEY,
        'Content-Type':'application/json'
      },
      body:JSON.stringify(body)
    });
    const j=await r.json();
    if(!r.ok)throw j.msg||j.error_description||'Request failed';
    return j
  };
  const live=DB_URL&&DB_KEY;
  let u;
  if(mode!='login'&&password!==f.get('pw2')){
    err.textContent='Passwords don’t match. Type the same password twice.';
    return
  }
  if(mode=='login'){
    if(!live){
      err.textContent='Log in works after the database is connected.';
      return
    }
  }
  else{
    const a=Q.map((q,i)=>+f.get('q'+i)),
    exp=a[0]+a[1],
    ok=Q.filter((q,i)=>i>1&&a[i]==q[2]).length;
    u={
      n:f.get('n').trim(),
      phone:f.get('phone').trim(),
      email,
      l:exp>=3&&ok==3?2:exp>=2&&ok>=2?1:0
    }
  }
  if(live){
    b.disabled=true;
    try{
      if(mode=='login'){
        const j=await api('token?grant_type=password',{
          email,
          password
        }),
        m=j.user.user_metadata;
        u={
          n:String(m.name||'Rider'),
          phone:String(m.phone||''),
          email,
          l:[0,1,2].includes(m.level)?m.level:0,
          auth:true
        }
      }
      else{
        const j=await api('signup',{
          email,
          password,
          data:{
            name:u.n,
            phone:u.phone,
            level:u.l,
            consent:true
          }
        });
        if(!j.access_token){
          S.email=email;
          save();
          mode='login';
          msg='Check your email to confirm your account, then log in.';
          draw();
          return
        }u.auth=true
      }
    }
    catch(x){
      b.disabled=false;
      err.textContent=typeof x=='string'?x:'Couldn’t connect. Try again.';
      return
    }
  }
  S.user=u;
  S.email=email;
  tab='Home';
  save();
  draw()
};
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.id=='style'){
    style=t.value;
    draw()
  }
  if(t.id=='dest'){
    dest=t.value;
    draw()
  }
  if(t.dataset&&t.dataset.s){
    S.set[t.dataset.s]=t.checked;
    save()
  }
  if(t.id!='mapfile'||!t.files[0])return;
  try{
    let d='',
    n=0;
    for(const f of JSON.parse(await t.files[0].text()).features){
      const g=f.geometry||{};
      for(const l of g.type=='LineString'?[g.coordinates]:g.type=='MultiLineString'?g.coordinates:[]){
        const p=l.filter((c,i)=>i%4==0||i==l.length-1).map(c=>xy([c[1],c[0]]));
        if(p.some(([x,y])=>x>=0&&x<=400&&y>=0&&y<=372)){
          d+='M'+p.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L');
          n++
        }
      }
    }
    if(!n)throw 0;
    roads=d;
    note=n+' road segments imported.';
    try{
      localStorage.setItem('rvroads',d)
    }catch(x){
      note+=' Too large to keep.'
    }
  }
  catch(x){
    note='No roads found in that file.'
  }draw()
});
draw();
window.onresize=()=>W&&W.resize();
