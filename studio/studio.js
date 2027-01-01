(() => {
  'use strict';
  const card=document.getElementById('card-bi-config');
  const host=document.getElementById(card?'bi-preview':'dashboard-studio');
  if(!host || !window.cafeRows?.length) return;
  const base=new URL('.',document.currentScript.src).href;
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<link rel="stylesheet" href="${base}studio.css?v=5"><div id="hero"></div><dialog data-lenis-prevent aria-labelledby="appName"></dialog>`;
  const $=sel=>root.querySelector(sel), dialog=$('dialog'), rows=window.cafeRows;
  const plans=['Basic','Pro','Premium'], price=[25,60,120], num=n=>Math.round(n).toLocaleString('en-US');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const t=(e,a)=>document.documentElement.lang==='ar'?a:e;
  const branches=()=>t(['Maadi','Nasr City','Sheikh Zayed'],['المعادي','مدينة نصر','الشيخ زايد']);
  const products=()=>t(['Spanish latte','Espresso & Turkish','Pastry','Cold brew & matcha','Beans & gift boxes'],['سبانش لاتيه','إسبريسو وتركي','مخبوزات','كولد برو وماتشا','بن وعلب هدايا']);
  const icons={
    arrow:'M4 12H20M13 5l7 7-7 7', close:'M6 6l12 12M18 6L6 18',
    play:'M7 4l13 8-13 8z', expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    file:'M5 2h10l5 5v15H5ZM14 2v6h6M9 12l6 6M9 18l6-6',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    cup:'M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M7 2v2m5-2v2',
    back:'M20 12H4m7-7-7 7 7 7',download:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4'
  };
  const icon=id=>`<svg class="ic ${id}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[id]}"/></svg>`;
  let byProfit=false, tier=card?0:1, branch=-1, period=0, cut=15, view='dash', light=tier===0, extra=false, page=0, running=false;
  const sum=(a,k)=>a.reduce((s,r)=>s+r[k],0);
  const money=n=>`<bdi>${num(n)} ${t('EGP','ج.م')}</bdi>`;
  function setColors(){host.dataset.level=tier}
  function keys(){
    return `<div class="keys" dir="ltr" role="group" aria-label="${t('Select package','اختر الباقة')}">${plans.map((p,i)=>`<button data-tier="${i}" aria-pressed="${i===tier}"><i></i><strong>${p}</strong><small>$${price[i]}</small></button>`).join('')}</div>`
  }
  function details(){
    return t(['1 page · Clean data and track daily sales','3 pages · Compare branches and targets with SQL & DAX','5 pages · Automate updates and model profit scenarios'],
      ['صفحة واحدة · تنظيف البيانات ومتابعة المبيعات اليومية','٣ صفحات · مقارنة الفروع والأهداف باستخدام SQL وDAX','٥ صفحات · تحديث تلقائي ومحاكاة تأثير القرارات على الأرباح'])[tier]
  }
  function readout(){
    const values=[sum(rows,'revenue'),sum(rows.filter(r=>r.product===2),'revenue'),sum(rows,'waste')*.15];
    const copy=t(['Monthly sales','Pastry sales','Save at 15% less waste'],['مبيعات الشهر','مبيعات المخبوزات','التوفير بتقليل الهالك ١٥٪']);
    return `<small>${copy[tier]}</small><strong>${money(values[tier])}</strong>`
  }
  function updateCard(){
    if(!card)return;
    const total=price[tier]+(extra?5:0);
    card.querySelector('#bi-total-price').textContent=total;
    card.querySelector('#bi-plan').textContent='/ '+plans[tier];
    card.querySelector('#bi-details').textContent=details();
    card.querySelector('#bi-order-price').textContent='($'+total+')';
    card.querySelector('#addon-bi-script-toggle').checked=extra;
  }
  if(card){
    card.querySelector('#bi-order').onclick=()=>open('quote');
    card.querySelector('#addon-bi-script-toggle').onchange=e=>{extra=e.target.checked;updateCard()};
  }
  // Load the renderer only as the service approaches the viewport.
  let model, loadModel, near=false, onscreen=false;
  function loadScript(file){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=base+file;
      script.onload=resolve;script.onerror=reject;
      document.head.append(script)
    })
  }
  function syncModel(){
    model?.visible(onscreen&&!dialog.open&&!document.hidden);
  }
  function showPose(){
    const image=$('.art img');
    image.src=base+'pose-'+tier+'.webp';
    image.alt=t(['Five crystal columns on a sales grid','A segmented ring of product shares','A forecast globe with three orbits'],
      ['خمسة أعمدة على شبكة المبيعات','حلقة مقسمة حسب حصة كل صنف','كرة التوقعات ومداراتها الثلاثة'])[tier];
    model?.change(tier,dialog.open)
  }
  async function mount(){
    if(!near||model)return;
    const canvas=$('.art canvas');
    if(!canvas||canvas.dataset.attempted)return;
    canvas.dataset.attempted='true';
    try{
      loadModel??=Promise.all([loadScript('three.min.js'),loadScript('sculpture.js')]);
      await loadModel;
      if(!canvas.isConnected||!near){canvas.removeAttribute('data-attempted');return}
      if(!canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))return;
      model=window.mountSculpture(window.THREE,canvas,tier,motion);
      canvas.parentElement.classList.add('rendered');
      canvas.addEventListener('webglcontextlost',()=>{
        canvas.parentElement?.classList.remove('rendered');
        model?.dispose();model=null
      },{once:true});
      syncModel()
    }catch(error){
      console.warn('Using rendered tier previews',error)
    }
  }
  document.addEventListener('visibilitychange',syncModel);
  dialog.addEventListener('close',syncModel);

  function hero(){
    model?.dispose();model=null;
    finishMotion();
    updateCard();
    setColors();
    host.dir=t('ltr','rtl');
    $('#hero').innerHTML=`<section class="display">
      <div class="pitch">
        <div class="eyebrow"><span class="led"></span>${t('Featured service','خدمة مميزة')} <span class="divider">/</span> POWER BI</div>
        <h2>${t('From Excel to<br><em>clear decisions.</em>','من إكسل<br><em>لقرار أوضح.</em>')}</h2>
        <p>${t('Which café is losing the most to waste? Explore a month of sales, then test how much you could save.','أنهي فرع بيخسر أكتر بسبب الهالك؟ استكشف مبيعات شهر وجرّب بنفسك ممكن توفّر كام.')}</p>
        ${keys()}<div class="detail" aria-live="polite">${details()}</div>
        <div class="actions"><button class="primary" data-do="transform">${t('Transform data','حوّل البيانات')} ${icon('arrow')}</button>
        <button class="quiet" data-do="dash">${icon('expand')} ${t('Skip to demo','افتح الديمو')}</button></div>
      </div>
      <div class="scene">
        <div class="art"><img width="960" height="960" alt="" loading="lazy" decoding="async"><canvas aria-hidden="true"></canvas></div>
        <div class="readout">${readout()}</div><button class="ticket" data-do="sheet" dir="ltr">${icon('file')}<span>march_sales.xlsx<small>${t('Preview 1,420 sample orders','معاينة ١٬٤٢٠ طلب تجريبي')}</small></span>↗</button>
        <div class="stages" dir="ltr" aria-hidden="true">${['01','02','03'].map((v,i)=>`<span class="${i===tier?'on':''}">${v} &nbsp;${t(['Monitor','Analyze','Predict'],['متابعة','تحليل','توقّع'])[i]}</span>`).join('')}</div>
      </div></section>`;
    const scene=$('.scene');
    showPose();mount();
    scene.onpointermove=e=>{
      if(motion.matches||running||!model)return;
      const b=scene.getBoundingClientRect();
      model.aim((e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5)
    };
    scene.onpointerleave=()=>model?.aim(0,0);
  }
  async function transform(){
    if(running) return;
    if(motion.matches) return open('dash');
    running=true;
    const scene=$('.scene'),card=$('.ticket'), box=scene.getBoundingClientRect(), rect=card.getBoundingClientRect();
    if(box.bottom>innerHeight || box.top<0) scene.scrollIntoView({block:'center',behavior:'instant'});
    const dx=rect.left-box.left+rect.width/2,dy=rect.top-box.top+rect.height/2;
    const fx=[];
    // Rotate actual grid planes in 3D around their shared centre as the sheet splits.
    const stack=document.createElement('div');
    stack.className='stack';
    scene.append(stack); fx.push(stack);
    const count=tier+1;
    for(let n=0;n<count;n++){
      const plane=document.createElement('div');
      stack.append(plane);
      plane.animate([
        {transform:'rotateX(0deg) rotateZ(0deg) translateZ(0) scale(.25)',opacity:0},
        {transform:`rotateX(54deg) rotateZ(-38deg) translateZ(${(n-(count-1)/2)*54}px) scale(1)`,opacity:.88,offset:.46},
        {transform:`rotateX(56deg) rotateZ(-46deg) translateZ(${(n-(count-1)/2)*64}px)`,opacity:.8,offset:.73},
        {transform:'rotateX(0deg) rotateZ(0deg) translateZ(120px) scale(1.8)',opacity:0}
      ],{duration:1030,easing:'ease-in-out',fill:'both'})
    }
    for(let j=0;j<34;j++){
      const dot=document.createElement('span');
      dot.className='particle';dot.textContent=String(rows[40*j].revenue);
      scene.append(dot);fx.push(dot);
      let x=dx+(j%7-3)*19, y=dy+Math.sin(j)*14;
      dot.animate([{transform:`translate(${x}px,${y}px)`,opacity:0},
        {transform:`translate(${box.width*(.1+.8*Math.random())}px,${box.height*(.12+.55*Math.random())}px)`,opacity:1,offset:.55},
        {transform:`translate(${box.width*.5}px,${box.height*.45}px) scale(.3)`,opacity:0}],{duration:760,delay:j*8,easing:'ease-in-out',fill:'both'})
    }
    card.animate([{opacity:1},{opacity:0,transform:'scale(.6)'},{opacity:0},{opacity:1}],1100);
    await $('.art').animate([{filter:'brightness(1)'},{filter:'brightness(.35)',transform:'scale(.92)'},{filter:'brightness(1.6)',transform:'scale(1.1)'},{filter:'none'}],1050).finished;
    fx.forEach(x=>x.remove());running=false;open('dash')
  }
  function scope(){
    return rows.filter(r=>(tier===0||branch<0||r.branch===branch)&&(!period||r.day>31-period))
  }
  // Keep each tier on the same invoice set so comparisons reconcile.
  const pct=(part,total)=>total?(100*part/total).toFixed(1)+'%':'—';
  const days=()=>period||31;
  const series=a=>Array.from({length:days()},(_,i)=>a.filter(r=>r.day===32-days()+i));
  function summary(a){
    const sales=sum(a,'revenue'),net=sum(a,'profit'),waste=sum(a,'waste');
    return {sales,net,waste,margin:pct(net,sales),orders:a.length,avg:sales/(a.length||1)}
  }
  function spark(values){
    const low=Math.min(...values),range=Math.max(...values)-low||1;
    const points=values.map((v,i)=>[2+i*94/(values.length-1),27-(v-low)*23/range].join(','));
    return `<svg class="spark" viewBox="0 0 99 31" aria-hidden="true"><polygon points="2,31 ${points.join(' ')} 96,31" fill="currentColor" opacity=".10"/><polyline points="${points.join(' ')}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/></svg>`
  }
  function metrics(a){
    const totals=summary(a),daily=series(a).map(summary);
    const labels=t(['Revenue','Net profit','Orders','Avg. order'],['الإيراد','صافي الربح','الطلبات','متوسط الطلب']);
    return `<div class="metrics">${['sales','net','orders','avg'].map((key,i)=>`<div>
      <small>${labels[i]}</small><strong dir="ltr">${num(totals[key])}</strong>
      ${tier?spark(daily.map(d=>d[key])):''}
    </div>`).join('')}</div>`
  }
  function chart(a){
    const first=32-days(),daily=series(a).map(r=>sum(r,'revenue'));
    const max=Math.ceil(Math.max(...daily)/1000)*1000||1000;
    const x=i=>45+i*570/(daily.length-1),y=v=>168-v*148/max;
    const pts=daily.map((v,i)=>[x(i),y(v)].join(',')).join(' ');
    const peak=daily.indexOf(Math.max(...daily));
    const bw=Math.min(34,340/daily.length);
    const target=64000*(branch<0?3:1)/31;
    return `<article class="trend"><div class="row"><h3>${t('Daily revenue','الإيراد اليومي')}</h3><output id="amount"></output></div>
      <div class="plotbox" dir="ltr"><svg class="plot" viewBox="0 0 660 200" role="img" aria-label="${t('Daily sales in EGP','المبيعات اليومية بالجنيه')}">
      <defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
      ${[0,.25,.5,.75,1].map(f=>`<path d="M38 ${y(max*f)}H640" stroke="var(--line)" stroke-dasharray="4 5"/><text x="0" y="${y(max*f)+5}">${max*f/1000}k</text>`).join('')}
      ${tier?`<polygon points="45,168 ${pts} 615,168" fill="url(#shade)"/>
      <polyline fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" points="${pts}"/>
      <path d="M40 ${y(target)}H638" stroke="var(--target)" stroke-dasharray="6 5" stroke-width="1.5"/>`:''}
      ${daily.map((v,i)=>`${i%Math.ceil((days()-1)/5)===0||i===days()-1?`<text x="${x(i)}" y="194" text-anchor="middle">${first+i}</text>`:''}${tier?`<circle cx="${x(i)}" cy="${y(v)}" r="2.5" fill="currentColor"/>`:`<rect class="column" x="${x(i)-bw/2}" y="${y(v)}" width="${bw}" height="${168-y(v)}" rx="3" fill="currentColor"/>`}`).join('')}
      <g id="marker"><line y1="0" y2="168" stroke="currentColor" stroke-dasharray="3 3"/><circle r="6" stroke="var(--panel)" stroke-width="2" fill="currentColor"/></g></svg>
      <input aria-label="${t('Day of March','اليوم من مارس')}" id="day" type="range" min="${first}" max="31" value="${first+peak}" data-max="${max}"></div>
      <small class="caption">${tier?`<i></i> ${t('Daily target','الهدف اليومي')} · ${money(target)}`:t('Select a bar to inspect a day in March.','اختار عمود لعرض مبيعات اليوم.')}</small></article>`
  }
  function inspect(){
    const el=$('#day'),day=+el.value,value=sum(scope().filter(r=>r.day===day),'revenue');
    const x=45+(day-el.min)*570/(31-el.min);
    $('#marker').setAttribute('transform',`translate(${x} 0)`);
    $('#marker circle').setAttribute('cy',168-value*148/el.dataset.max);
    root.querySelectorAll('.column').forEach((bar,i)=>bar.classList.toggle('picked',day===i+Number(el.min)));
    $('#amount').textContent=t('Mar '+day,day+' مارس')+' · '+num(value)+' '+t('EGP','ج.م');
    el.setAttribute('aria-valuetext',$('#amount').textContent)
  }
  function mix(a){
    const sales=sum(a,'revenue'),list=products().map((name,i)=>({name,sales:sum(a.filter(r=>r.product===i),'revenue'),i})).sort((l,r)=>r.sales-l.sales);
    let offset=0;
    const segments=list.map(d=>{
      const start=offset;offset+=360*d.sales/sales;
      return `var(--mix${d.i}) ${start}deg ${offset-.9}deg, var(--panel) ${offset-.9}deg ${offset}deg`
    });
    return `<article class="mix"><div class="row"><h3>${t('Sales by product','المبيعات حسب الصنف')}</h3><small>${t('Margin','الهامش')} <bdi>${summary(a).margin}</bdi></small></div>
      <div class="distribution"><div class="ring" style="background:conic-gradient(${segments.join(',')})"><div><strong>${num(sales)}</strong><small>${t('EGP','ج.م')}</small></div></div>
      <div class="legend">${list.map(d=>`<div><i style="background:var(--mix${d.i})"></i><span>${d.name}</span><b dir="ltr">${pct(d.sales,sales)}</b></div>`).join('')}</div></div></article>`
  }
  function compare(a){
    const all=branch===-1;
    const groups=(all?branches():products()).map((name,i)=>({name,i,...summary(a.filter(r=>r[all?'branch':'product']===i))}));
    const key=byProfit?'net':'sales';
    groups.sort((l,r)=>r[key]-l[key]);
    const max=groups[0][key];
    const target=64000*days()/31*(all?3:1);
    const hit=sum(a,'revenue')/target;
    const worst=groups.reduce((l,r)=>l.waste>r.waste?l:r);
    const headers=t([all?'Branch':'Product','Revenue','Profit','Margin','Waste','Orders'],[all?'الفرع':'الصنف','الإيراد','الربح','الهامش','الهالك','الطلبات']);
    return `<article class="comparison">
      <div class="row"><h3>${all?t('Branch performance','أداء الفروع'):t('Product performance','أداء الأصناف')}</h3>
      <select id="metric" aria-label="${t('Rank by','ترتيب حسب')}"><option value="revenue">${t('By revenue','حسب الإيراد')}</option><option value="profit" ${byProfit?'selected':''}>${t('By profit','حسب الربح')}</option></select></div>
      <div class="ledger"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${groups.map(g=>`<tr><td>${all?`<button data-drill="${g.i}">${g.name} ↗</button>`:g.name}</td>
      ${['sales','net','margin','waste','orders'].map(k=>`<td class="${k===key?'sorted':k==='waste'&&g===worst?'warn':''}">${k===key?`<i style="width:${100*g[k]/max}%"></i>`:''}<bdi>${k==='margin'?g.margin:num(g[k])}</bdi></td>`).join('')}</tr>`).join('')}</tbody></table></div></article>
      <article class="target"><h3>${t('Revenue vs. target','الإيراد مقابل الهدف')}</h3>
      <div class="dial" style="--arc:${Math.min(1,hit)*180}deg"><div><strong dir="ltr">${pct(hit,1)}</strong><small>${t('of','من')} ${money(target)}</small></div></div>
      <div class="row gap"><span>${t('Gap to target','الفرق عن الهدف')}</span><b dir="ltr">${hit>=1?'+':'−'}${num(Math.abs(sum(a,'revenue')-target))}</b></div>
      <div class="row loss"><span>${t('Most waste','أعلى هالك')} · ${worst.name}</span><b>${num(worst.waste)}</b></div></article>`
  }
  let growth=0, expanded=false;
  function outlook(a){
    const daily=series(a).map(r=>sum(r,'revenue')), baseline=daily.slice(-7);
    const n=daily.length-1, values=daily.concat(baseline.map(v=>v*(1+growth/100)));
    const max=Math.ceil(Math.max(...daily,...baseline.map(v=>v*1.3))/2000)*2000;
    const x=i=>46+i*580/(n+7),y=v=>178-v/max*148;
    const line=(v,i)=>x(i)+','+y(v);
    const actual=daily.map(line).join(' ');
    const project=values.slice(n).map((v,i)=>line(v,n+i)).join(' ');
    const ticks=[0,Math.floor(n/2),n,n+7];
    return `<svg viewBox="0 0 666 214" class="forecast" dir="ltr" role="img" aria-label="${t('Actual and projected daily sales','الإيرادات اليومية الفعلية والمتوقعة')}">
      <defs><linearGradient id="gold" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".29"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
      <rect x="${x(n)}" width="${650-x(n)}" height="175" y="5" fill="var(--aqua)" opacity=".07" rx="6"/>
      ${[0,.25,.5,.75,1].map(f=>`<path d="M40 ${y(max*f)}H650" stroke="var(--line)" stroke-dasharray="4 4"/><text x="0" y="${y(max*f)+4}">${max*f/1000}k</text>`).join('')}
      <path d="M${x(n)} 5V178" stroke="var(--aqua)" stroke-dasharray="4 4" opacity=".6"/>
      ${ticks.map(i=>`<text text-anchor="middle" x="${x(i)}" y="204">${i===n+7?t('Apr 7','٧ أبريل'):t('Mar '+(31-n+i),(31-n+i)+' مارس')}</text>`).join('')}
      <polygon points="46,178 ${actual} ${x(n)},178" fill="url(#gold)"/>
      <polyline points="${actual}" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" fill="none"/>
      <polyline points="${project}" stroke="var(--aqua)" stroke-width="3" stroke-dasharray="6 4" stroke-linejoin="round" fill="none"/>
      ${[n,n+7].map(i=>`<circle cx="${x(i)}" cy="${y(values[i])}" r="5" fill="${i===n?'currentColor':'var(--aqua)'}" stroke="var(--panel)" stroke-width="2"/>`).join('')}</svg>`
  }
  function planner(a){
    const d=summary(a);
    return `<div class="planning">
      <article class="model">
        <div class="row"><h3>${t('Scenario inputs','إعدادات السيناريو')}</h3><button data-do="reset">${t('Reset','إعادة ضبط')}</button></div>
        <label for="cut">${t('Waste reduction','تقليل الهالك')}<output id="percent" dir="ltr"></output></label>
        <input id="cut" type="range" min="0" max="100" step="1" value="${cut}">
        <small>${t('Current waste','تكلفة الهالك')} · ${money(d.waste)}</small>
        <label for="growth">${t('Sales growth','نمو المبيعات')}<output id="rate" dir="ltr"></output></label>
        <input id="growth" type="range" min="-30" max="30" value="${growth}">
        <small>${t('April 1–7 vs. March 25–31','١–٧ أبريل مقارنة بـ٢٥–٣١ مارس')}</small>
        <div class="balance"><small>${t('Profit after waste reduction','الربح بعد تقليل الهالك')}</small><strong id="adjusted"></strong>
        <span id="saving"></span></div>
      </article>
      <div class="projection">
        <article class="outlook"><div class="row"><h3>${t('Daily sales outlook','توقّعات المبيعات اليومية')}</h3>
        <small class="series"><i></i>${t('Actual','فعلي')} <i></i>${t('Scenario','سيناريو')}</small></div>
        <div id="forecastChart"></div>
        <div class="row next"><small>${t('Projected sales · April 1–7','المبيعات المتوقعة · ١–٧ أبريل')}</small><strong id="projected"></strong></div>
        </article>
        <article class="impact">
         <h3>${t('Profit impact','أثر تقليل الهالك على الأرباح')}</h3>
         <div class="row"><small>${t('Actual','فعلي')}</small><span><i id="actualBar"></i></span><b>${num(d.net)}</b></div>
         <div class="row"><small>${t('Scenario','سيناريو')}</small><span><i id="newBar"></i></span><b id="after"></b></div>
         <small id="marginNote"></small>
        </article>
      </div></div>`
  }
  function simulate(){
    cut=+$('#cut').value;growth=+$('#growth').value;
    const a=scope(),d=summary(a),saved=Math.round(d.waste*cut/100),adjusted=d.net+saved;
    $('#percent').textContent=cut+'%';
    $('#rate').textContent=(growth>0?'+':'')+growth+'%';
    $('#adjusted').innerHTML=money(adjusted);
    $('#saving').innerHTML=t('Savings · ','التوفير · ')+money(saved);
    $('#projected').innerHTML=money(sum(a.filter(r=>r.day>=25),'revenue')*(1+growth/100));
    $('#forecastChart').innerHTML=outlook(a);
    $('#actualBar').style.width=100*d.net/(d.net+d.waste)+'%';
    $('#newBar').style.width=100*adjusted/(d.net+d.waste)+'%';
    $('#after').textContent=num(adjusted);
    $('#marginNote').textContent=t('Net margin: '+d.margin+' → '+pct(adjusted,d.sales)+' at unchanged sales.','هامش الربح من '+d.margin+' إلى '+pct(adjusted,d.sales)+' مع ثبات المبيعات.');
  }
  function dash(){
    const a=scope();
    const titles=t(['Sales overview','Branch analytics','Profit & forecast studio'],['ملخص المبيعات','تحليل الفروع','تخطيط الأرباح والتوقعات']);
    return `<div class="filters"><h2>${titles[tier]} <small>${t('EGP','ج.م')}</small></h2>
      ${tier?`<select id="branch" aria-label="${t('Branch','الفرع')}">${[t('All branches','كل الفروع'),...branches()].map((v,i)=>`<option value="${i-1}" ${branch===i-1?'selected':''}>${v}</option>`).join('')}</select>`:''}
      <select id="period" aria-label="${t('March 2026','مارس ٢٠٢٦')}">${[0,14,7].map(p=>`<option value="${p}" ${period===p?'selected':''}>${p?32-p:1}–31 ${t('Mar','مارس')} 2026</option>`).join('')}</select></div>
      ${reportBody(a)}`
  }
  function reportBody(a){
    const overview=metrics(a)+'<div class="reports">'+chart(a)+(tier?compare(a):mix(a))+'</div>';
    if(!tier)return overview;
    const premium=tier===2;
    const title=premium?t('Explore actual sales & performance','راجع المبيعات والأداء الفعلي'):t('Explore product mix','شوف توزيع المبيعات حسب الصنف');
    return (premium?planner(a):overview)+`<details class="more" ${expanded?'open':''}><summary>${title}</summary>${premium?overview:''}${mix(a)}</details>`
  }
  function sheet(){
    return `<div class="filters"><h2 dir="ltr">march_sales.xlsx</h2><button data-do="csv">${icon('download')} CSV</button></div>
      <div class="table" tabindex="0"><table><thead><tr>${t(['March 2026','Branch','Product','Sales','Profit','Waste'],['مارس ٢٠٢٦','الفرع','الصنف','إيراد','ربح','هالك']).map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>
      ${rows.slice(page*10,page*10+10).map(r=>`<tr><td>${r.day}</td><td>${branches()[r.branch]}</td><td>${products()[r.product]}</td><td>${r.revenue}</td><td>${r.profit}</td><td>${r.waste}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="row"><button data-do="previous" ${page?'':'disabled'}>${t('Previous','السابق')}</button><bdi>${page*10+1}–${page*10+10} / ${num(rows.length)} · EGP</bdi><button data-do="next" ${(page+1)*10>=rows.length?'disabled':''}>${t('Next','التالي')}</button></div>`
  }
  function csv(){
    const data=['Date,Branch,Product,Revenue_EGP,Net_profit_EGP,Waste_EGP',...rows.map(r=>['2026-03-'+('0'+r.day).slice(-2),branches()[r.branch],products()[r.product],r.revenue,r.profit,r.waste].join(','))];
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\ufeff'+data.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='mahrousa-demo.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  }
  function quote(){
    const total=price[tier]+(extra?5:0);
    const copy=t("Hi Omar, I'd like a Power BI dashboard. Package: ","أهلًا يا عمر، محتاج داشبورد Power BI. الباقة ")+plans[tier]+' — '+details()+(extra?t(' + Python cleaning script',' + سكريبت تنظيف بايثون'):'')+t('. Estimated price $','، السعر المبدئي $')+total+t('. Can we confirm scope and timing?','، ممكن نتفق على التفاصيل وميعاد التسليم؟');
    const wa=document.querySelector('a[href^="https://wa.me/"]')?.href||'https://wa.me/201121024708';
    return `<article class="quote"><div class="eyebrow">POWER BI / ${plans[tier]}</div>
      <h2>${t('Build my dashboard','اطلب لوحة بياناتك')}</h2>
      <p>${details()}</p>
      <p>${t('Includes file cleanup, interactive filters and the Power BI report file.','تشمل تنظيف الملف والفلاتر التفاعلية وتسليم ملف Power BI.')} ${tier===2?t('Refresh and forecasting depend on data access and history.','التحديث والتوقعات حسب صلاحيات الوصول وتوفّر بيانات سابقة.'):''}</p>
      <label class="row"><input type="checkbox" id="extra" ${extra?'checked':''}> ${t('Reusable Python cleaning script','سكريبت بايثون لإعادة التنظيف')} <bdi>+$5</bdi></label>
      <div class="row">${t('Starting at','يبدأ من')} <strong aria-live="polite">$${total}</strong></div>
      <small>${t('Estimate only. Confirm sources, licenses and delivery before ordering.','السعر تقديري. نتفق على مصادر البيانات والتراخيص ووقت التسليم قبل الطلب.')}</small>
      <a class="primary" href="${wa}?text=${encodeURIComponent(copy)}" target="_blank" rel="noopener noreferrer">${t('Review in WhatsApp','راجع الرسالة في واتساب')} ↗</a>
      </article>`
  }
  function render(focus){
    finishMotion();
    const top=dialog.scrollTop;
    dialog.classList.toggle('light',light);
    dialog.dataset.plan=plans[tier];
    dialog.innerHTML=`<div class="shell">
      <header><div class="logo">${icon('cup')}</div><div class="identity"><b id="appName">${t('Mahrousa Coffee','بن المحروسة')}</b><small>${t('Sample data · March 2026','بيانات تجريبية · مارس ٢٠٢٦')}</small></div>
      <button data-do="theme" aria-pressed="${light}" aria-label="${t('Light theme','المظهر الفاتح')}">${icon('sun')}</button>
      <button data-do="full" aria-pressed="${dialog.classList.contains('full')}" aria-label="${t('Full screen','ملء الشاشة')}">${icon('expand')}</button>
      <button data-do="close" aria-label="${t('Close','إغلاق')}">${icon('close')}</button></header>
      <div class="tools">${keys()}<div class="detail">${details()}</div></div>
      <div class="work">${view==='sheet'?sheet():view==='quote'?quote():dash()}</div>
      <footer>${view==='dash'?`<button data-do="sheet">${icon('file')} ${t('Source data','المصدر')}</button><button class="primary" data-do="quote">${t('Build mine','اطلب الباقة')} · $${price[tier]+(extra?5:0)} ${icon('arrow')}</button>`:`<button class="primary" data-do="dash">${icon('back')} ${t('Explore dashboard','جرّب اللوحة')}</button>`}</footer></div>`;
    if(view==='dash'){inspect();if(tier===2)simulate()}
    if(focus) $(focus)?.focus({preventScroll:true});
    dialog.scrollTop=focus?top:0;
  }
  function open(next){
    view=next;
    render();
    if(!dialog.open) dialog.showModal();
    syncModel();
    $('[data-do="close"]').focus({preventScroll:true});
    dialog.scrollTop=0;
  }
  // There is only one tier transition, including when switching rapidly.
  let transition;
  function finishMotion(){
    const active=transition;
    transition=null;
    if(!active)return;
    active.ctx.revert();
    active.overlays.forEach(node=>node.remove());
  }
  motion.addEventListener('change',finishMotion);
  dialog.addEventListener('close',finishMotion);

  function playMotion(build){
    finishMotion();
    const gs=window.gsap;
    if(motion.matches||!gs?.context)return;
    const active={overlays:[]};
    const overlay=(parent,cls)=>{
      const node=document.createElement('div');
      node.className=cls;
      node.setAttribute('aria-hidden','true');
      parent.append(node);
      active.overlays.push(node);
      return node;
    };
    active.ctx=gs.context(()=>{
      const tl=gs.timeline({defaults:{ease:'power3.out'},onComplete:()=>{
        if(transition===active)finishMotion()
      }});
      build(tl,overlay);
    });
    transition=active;
  }

  function previewMotion(tl,overlay,dir){
    tl.from($('.readout'),{y:12,scale:.93,opacity:0,duration:.48},.11)
      .from($('.ticket'),{x:-dir*19,y:7,opacity:.52,duration:.48},.06);
    if(card)tl.from(card.querySelector('.pricing-val'),{rotationX:-55*dir,transformPerspective:360,y:8,opacity:.25,duration:.39},0);
    if(!model)tl.from($('.art img'),{opacity:.25,scale:.85,rotation:dir*8,duration:.5},0);
  }

  function animateWork(){
    if(dialog.open&&view==='dash')dialog.scrollTop=0;
    playMotion(tl=>tl.from($('.work'),{opacity:.35,y:10,duration:.28},0));
  }

  function selectTier(next){
    if(next===tier && view!=='sheet')return;
    finishMotion();
    const previous=tier;
    const dir=(next>previous?1:-1)*(host.dir==='rtl'?-1:1);
    const inside=dialog.open;
    const previousColor=getComputedStyle(dialog).backgroundColor;
    const previousHeight=dialog.offsetHeight;
    tier=next;
    light=tier===0;
    expanded=false;
    setColors();updateCard();showPose();
    root.querySelectorAll('#hero [data-tier]').forEach(k=>k.setAttribute('aria-pressed',+k.dataset.tier===tier));
    $('#hero .detail').textContent=details();
    $('.readout').innerHTML=readout();
    root.querySelectorAll('.stages span').forEach((s,i)=>s.classList.toggle('on',i===tier));
    if(inside){
      if(view==='sheet')view='dash';
      render('[data-tier="'+tier+'"]');
      dialog.scrollTop=0;
    }
    playMotion((tl,overlay)=>{
      const keys=$(inside?'dialog .keys':'#hero .keys');
      const button=keys.children[tier];
      const old=keys.children[previous];
      const glint=overlay(keys,'selector-glint');
      Object.assign(glint.style,{left:button.offsetLeft+'px',top:button.offsetTop+'px',width:button.offsetWidth+'px',height:button.offsetHeight+'px'});
      tl.fromTo(glint,{x:old.offsetLeft-button.offsetLeft,opacity:.9},{x:0,duration:.34},0)
        .to(glint,{opacity:0,scale:1.05,duration:.24},.29)
        .from(button.querySelector('strong'),{y:3,scale:.91,duration:.37,ease:'back.out(2)'},.05);
      if(!inside)return previewMotion(tl,overlay,dir);
      const work=$('.work');
      const newHeight=dialog.offsetHeight;
      if(!dialog.classList.contains('full') && innerWidth>740 && previousHeight!==newHeight){
        tl.fromTo(dialog,{height:previousHeight},{height:newHeight,duration:.36},0);
      }
      tl.from(dialog,{backgroundColor:previousColor,duration:.32},0);
      if(view!=='dash'){
        tl.from(work,{x:dir*18,opacity:0,duration:.36},0);
        return;
      }
      tl.from(work.querySelector('.filters h2'),{x:dir*16,opacity:0,duration:.31},0);
      if(tier===0){
        tl.from(work.querySelectorAll('.metrics>div'),{y:-13,opacity:0,duration:.29,stagger:.038},0)
          .from(work.querySelectorAll('.trend,.mix'),{y:18,opacity:0,duration:.38,stagger:.06},.03);
      }else if(tier===1){
        tl.from(work.querySelectorAll('.metrics>div'),{x:dir*24,y:7,opacity:0,duration:.32,stagger:.043},0)
          .from(work.querySelector('.trend'),{x:dir*18,opacity:0,duration:.36},.04)
          .from(work.querySelector('.target'),{scale:.92,opacity:0,duration:.46,ease:'back.out(1.4)'},.1)
          .from(work.querySelector('.dial'),{clipPath:'inset(0% 100% 0% 0%)',duration:.47},.18);
      }else{
        tl.from(work.querySelector('.model'),{x:-dir*24,rotationY:dir*14,transformPerspective:750,opacity:0,duration:.46},0)
          .from(work.querySelectorAll('.outlook,.impact'),{y:22,scale:.974,opacity:0,duration:.45,stagger:.065},.04)
          .from(work.querySelector('.balance'),{y:10,opacity:0,duration:.4},.21);
      }
      revealCharts(tl,work,tier,dir);
    })
  }
  function revealCharts(tl,work,plan,dir){
    const q=s=>work.querySelector(s);
    const many=s=>Array.from(work.querySelectorAll(s)).filter(el=>!el.closest('details:not([open])'));
    const order=dir>0?'start':'end';
    const trace=(line,at,duration,ease)=>{
      const length=line.getTotalLength()+1;
      tl.fromTo(line,{strokeDasharray:length+' '+length,strokeDashoffset:length},
        {strokeDashoffset:0,duration,ease},at);
    };
    if(plan===0){
      tl.from(many('rect.column'),{scaleY:0,opacity:0,transformOrigin:'50% 100%',duration:.45,ease:'expo.out',stagger:{amount:.24,from:order}},.03)
        .from(q('.ring'),{rotation:-36*dir,opacity:0,scale:.86,duration:.54,ease:'back.out(1.35)'},.1);
    }else if(plan===1){
      trace(q('.plot polyline'),.03,.52,'power3.out');
      const sparks=many('.spark polyline');
      if(dir<0)sparks.reverse();
      sparks.forEach((el,i)=>trace(el,.16+i*.05,.42,'power2.out'));
      tl.from(many('.plot circle,.plot polygon,.spark polygon'),{opacity:0,duration:.34},.22)
        .from(many('.ledger tbody tr'),{opacity:0,y:10*dir,stagger:{amount:.18,from:order},duration:.36},.2);
    }else{
      const [actual,projected]=many('.forecast polyline');
      trace(actual,.03,.42,'power2.inOut');
      // Wipe across the forecast's own bounds without altering its dash pattern.
      tl.fromTo(projected,{clipPath:'inset(-8% 100% -8% -2%) fill-box'},
        {clipPath:'inset(-8% -2% -8% -2%) fill-box',duration:.46,ease:'power2.out'},.36)
        .from(q('.forecast polygon'),{opacity:0,duration:.34},.17)
        .from(many('.forecast circle'),{opacity:0,duration:.14,stagger:.32},.34);
      const origin=host.dir==='rtl'?'100% 50%':'0% 50%';
      tl.from(q('#actualBar'),{scaleX:0,transformOrigin:origin,duration:.42,ease:'expo.out'},.14)
        .from(q('#newBar'),{scaleX:0,transformOrigin:origin,duration:.52,ease:'back.out(1.45)'},.28);
    }
  }
  root.addEventListener('click',e=>{
    if(running)return;
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.dataset.drill!=null){
      branch=Number(btn.dataset.drill);expanded=!!$('.more')?.open;
      render();$('#branch').focus({preventScroll:true});animateWork();if(tier===2) $('.more').scrollIntoView({block:'nearest'});return
    }
    if(btn.dataset.do==='reset'){
      finishMotion();
      $('#cut').value=0;$('#growth').value=0;simulate();return
    }
    if(btn.dataset.tier!=null){
      selectTier(Number(btn.dataset.tier));
      return;
    }
    finishMotion();
    const action=btn.dataset.do;
    switch(action){
      case 'transform':transform();break;
      case 'full':btn.setAttribute('aria-pressed',dialog.classList.toggle('full'));break;
      case 'close':dialog.close();break;
      case 'theme':light=!light;dialog.classList.toggle('light',light);btn.setAttribute('aria-pressed',light);break;
      case 'csv':csv();break;
      case 'previous':case 'next':page+=action==='next'?1:-1;render('[data-do="'+action+'"]');break;
      case 'sheet':case 'quote':case 'dash':open(action);animateWork();break
    }
  });
  root.addEventListener('change',e=>{
    const id=e.target.id;
    if(id==='metric')byProfit=e.target.value==='profit';
    else if(id==='branch')branch=+e.target.value;
    else if(id==='period')period=+e.target.value;
    else if(id==='extra'){extra=e.target.checked;updateCard()}
    else return;
    expanded=!!$('.more')?.open;
    render('#'+id)
  });
  root.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||e.target.id!=='day'||e.buttons)return;
    const el=e.target,b=el.getBoundingClientRect();
    el.value=Math.round(+el.min+(e.clientX-b.left)/b.width*(31-el.min));
    inspect()
  });
  root.addEventListener('input',e=>{
    if(e.target.id==='day')inspect();
    if(e.target.id==='cut'||e.target.id==='growth'){finishMotion();simulate()}
  });
  hero();
  new IntersectionObserver(entries=>{
    near=entries[entries.length-1].isIntersecting;
    if(near)mount();
  },{rootMargin:'550px'}).observe(host);
  new IntersectionObserver(entries=>{
    onscreen=entries[entries.length-1].isIntersecting;
    syncModel();
  }).observe(host);
  new MutationObserver(()=>{hero();if(dialog.open)render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
