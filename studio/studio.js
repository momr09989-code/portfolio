(() => {
  'use strict';
  const card=document.getElementById('card-bi-config');
  const host=document.getElementById(card?'bi-preview':'dashboard-studio');
  if(!host || !window.cafeRows?.length) return;
  const base=new URL('.',document.currentScript.src).href;
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<link rel="stylesheet" href="${base}studio.css?v=2"><div id="hero"></div><dialog data-lenis-prevent aria-labelledby="appName"></dialog>`;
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
  let byProfit=false, tier=card?0:1, branch=-1, period=0, cut=15, view='dash', light=false, extra=false, page=0, running=false;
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
    const values=[sum(rows,'revenue'),sum(rows.filter(r=>r.branch===1),'waste'),sum(rows,'waste')*.15];
    const copy=t(['Monthly sales','Nasr City waste','Save at 15% less waste'],['مبيعات الشهر','هالك مدينة نصر','التوفير بتقليل الهالك ١٥٪']);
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
  function hero(){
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
        <div class="art"><img src="${base}glass.webp" width="760" height="760" alt="" loading="lazy" decoding="async"></div>
        <div class="readout">${readout()}</div><button class="ticket" data-do="sheet" dir="ltr">${icon('file')}<span>march_sales.xlsx<small>${t('Preview 1,420 sample orders','معاينة ١٬٤٢٠ طلب تجريبي')}</small></span>↗</button>
        <div class="stages" dir="ltr" aria-hidden="true">${['01','02','03'].map((v,i)=>`<span class="${i===tier?'on':''}">${v} &nbsp;${t(['Monitor','Analyze','Predict'],['متابعة','تحليل','توقّع'])[i]}</span>`).join('')}</div>
      </div></section>`;
    const scene=$('.scene');
    scene.onpointermove=e=>{
      if(motion.matches||e.pointerType==='touch'||running) return;
      const b=scene.getBoundingClientRect();
      scene.style.setProperty('--x',((e.clientX-b.left)/b.width-.5)*14+'deg');
      scene.style.setProperty('--y',(.5-(e.clientY-b.top)/b.height)*14+'deg')
    };
    scene.onpointerleave=()=>{scene.style.removeProperty('--x');scene.style.removeProperty('--y')};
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
  function chart(a){
    const first=period?32-period:1;
    const daily=Array.from({length:32-first},(_,i)=>sum(a.filter(r=>r.day===first+i),'revenue'));
    const max=Math.ceil(Math.max(...daily)/1000)*1000||1000;
    const x=i=>45+i*570/(daily.length-1), y=v=>152-v*134/max;
    const pts=daily.map((v,i)=>[x(i),y(v)].join(',')).join(' ');
    const peak=daily.indexOf(Math.max(...daily));
    return `<article class="trend"><div class="row"><h3>${t('Daily revenue','الإيراد اليومي')}</h3><output id="amount" dir="ltr"></output></div>
      <svg class="plot" dir="ltr" viewBox="0 0 640 184" role="img" aria-label="${t('Revenue per day, EGP','الإيرادات اليومية بالجنيه')}">
      <defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".36"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
      ${[0,.5,1].map(f=>`<path d="M45 ${y(max*f)}H615" stroke="var(--line)" stroke-dasharray="5 4"/><text x="0" y="${y(max*f)+5}">${max*f/1000}k</text>`).join('')}
      <polygon points="45,152 ${pts} 615,152" fill="url(#shade)"/>
      <polyline fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" points="${pts}"/>
      ${daily.map((v,i)=>`${i%Math.ceil((daily.length-1)/5)===0||i===daily.length-1?`<text x="${x(i)}" y="178" text-anchor="middle">${first+i}</text>`:''}<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="currentColor"/>`).join('')}
      <g id="marker"><line y1="0" y2="152" stroke="currentColor" stroke-dasharray="3 3"/><circle r="6" stroke="var(--panel)" stroke-width="2" fill="currentColor"/></g></svg>
      <input dir="ltr" aria-label="${t('Day of March','اليوم من مارس')}" id="day" type="range" min="${first}" max="31" value="${first+peak}" data-max="${max}">
    </article>`
  }
  function inspect(){
    const el=$('#day'),day=+el.value,value=sum(scope().filter(r=>r.day===day),'revenue');
    const x=45+(day-el.min)*570/(31-el.min);
    $('#marker').setAttribute('transform',`translate(${x} 0)`);
    $('#marker circle').setAttribute('cy',152-value*134/el.dataset.max);
    $('#amount').textContent=t('Mar '+day,day+' مارس')+' · '+num(value)+' '+t('EGP','ج.م');
    el.setAttribute('aria-valuetext',$('#amount').textContent)
  }
  function rank(a){
    const comparison=tier>0&&branch===-1;
    const labels=comparison?branches():products();
    const metric=comparison&&byProfit?'profit':'revenue';
    const list=labels.map((name,i)=>{
      const group=a.filter(r=>r[comparison?'branch':'product']===i);
      return {name,v:sum(group,metric),w:sum(group,'waste'),i}
    }).sort((l,r)=>r.v-l.v);
    const target=(byProfit?14080:64000)*(period||31)/31;
    const max=comparison?Math.max(target,list[0].v):list[0].v;
    return `<article class="rank"><div class="row"><h3>${comparison?t('Branches','الفروع'):t('Top products','أعلى المنتجات مبيعًا')}</h3>${comparison?`<select id="metric" aria-label="${t('Rank branches by','رتّب الفروع حسب')}"><option value="revenue">${t('Revenue','الإيراد')}</option><option value="profit" ${byProfit?'selected':''}>${t('Profit','الربح')}</option></select>`:`<small>${t('EGP','ج.م')}</small>`}</div>
      ${list.slice(0,3).map(d=>`<div class="row"><span>${d.name}</span><b>${num(d.v)}</b></div><div class="bar"><span style="width:${100*d.v/max}%"></span>${comparison?`<u style="left:${100*target/max}%"></u>`:''}</div>`).join('')}
      <small>${comparison?t('┃ Target per branch ','┃ هدف كل فرع ')+num(target):t('Ranked by revenue','حسب إجمالي الإيرادات')}</small>
    </article>`
  }
  function decision(a){
    const worst=branches().map((name,i)=>({name,w:sum(a.filter(r=>r.branch===i),'waste')})).sort((a,b)=>b.w-a.w)[0];
    if(tier===0)return `<article class="tip">${t('Revenue per order','متوسط قيمة الطلب')} <strong>${money(sum(a,'revenue')/a.length)}</strong></article>`;
    if(tier===1)return `<article class="tip">${t('Waste costs','تكلفة الهالك')} · ${worst.name} <strong>${money(worst.w)}</strong> ${branch<0?t('Highest across the three branches','الأعلى بين الفروع الثلاثة'):t('Included in expenses','محسوبة ضمن المصروفات')}</article>`;
    const forecast=sum(a.filter(r=>r.day>=25),'revenue');
    return `<article class="scenario">
      <div><label for="cut">${t('Reduce waste by','قلّل الهالك بنسبة')} <b id="percent"></b></label><input id="cut" type="range" min="0" max="100" step="1" value="${cut}"><small>${t('Waste cost','تكلفة الهالك')} · ${money(sum(a,'waste'))}</small></div>
      <div aria-live="polite">${t('Adjusted profit','الربح بعد التوفير')}<strong id="adjusted"></strong><small id="saving"></small></div>
      <div>${t('Next 7 days · sales','مبيعات الـ٧ أيام الجاية')}<strong>${money(forecast)}</strong><small>${t('Baseline forecast repeats Mar 25–31','تقدير بتكرار مبيعات ٢٥–٣١ مارس')}</small></div>
    </article>`
  }
  function simulate(){
    cut=+$('#cut').value;
    const a=scope(),saved=Math.round(sum(a,'waste')*cut/100);
    $('#percent').textContent=cut+'%';
    $('#adjusted').innerHTML=money(sum(a,'profit')+saved);
    $('#saving').innerHTML=t('Saved ','التوفير ')+money(saved);
  }
  function dash(){
    const a=scope(),rev=sum(a,'revenue'),profit=sum(a,'profit');
    const kpis=[[t('Revenue','الإيراد'),num(rev)],[t('Net profit','صافي الربح'),num(profit)],[t('Margin','هامش الربح'),(100*profit/rev).toFixed(1)+'%'],[t('Orders','الطلبات'),num(a.length)]];
    return `<div class="filters"><h2>${t('Sales overview','نظرة على المبيعات')} <small>${t('EGP','ج.م')}</small></h2>
      ${tier?`<select id="branch" aria-label="${t('Branch','الفرع')}">${[t('All branches','كل الفروع'),...branches()].map((v,i)=>`<option value="${i-1}" ${branch===i-1?'selected':''}>${v}</option>`).join('')}</select>`:''}
      <select id="period" aria-label="${t('March 2026','مارس ٢٠٢٦')}">${[0,14,7].map(p=>`<option value="${p}" ${period===p?'selected':''}>${p?32-p:1}–31 ${t('Mar','مارس')} 2026</option>`).join('')}</select></div>
      <div class="kpis">${kpis.map(k=>`<article><small>${k[0]}</small><strong dir="ltr">${k[1]}</strong></article>`).join('')}</div>
      <div class="analytics">${chart(a)}${rank(a)}</div>${decision(a)}`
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
    const top=dialog.scrollTop;
    dialog.classList.toggle('light',light);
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
    $('[data-do="close"]').focus({preventScroll:true});
    dialog.scrollTop=0;
  }
  function animateWork(){
    if(motion.matches)return;
    const panel=dialog.open?$('.work'):$('.art');
    if(dialog.open && view==='dash' && tier===2 && innerWidth<741)dialog.scrollTop=0;
    panel.animate([{opacity:.48,transform:'perspective(900px) translateY(12px) rotateX(8deg) scale(.965)'},{opacity:1,transform:'perspective(900px) translateY(-2px) rotateX(0deg) scale(1.005)'},{transform:'none'}],{duration:460,easing:'ease-out'});
    if(dialog.open)root.querySelectorAll('article').forEach((el,i)=>el.animate([{transform:'translateY(14px)',opacity:.4},{transform:'none',opacity:1}],{duration:300,delay:i*30,fill:'backwards'}))
  }
  root.addEventListener('click',e=>{
    if(running)return;
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.dataset.tier!=null){
      tier=Number(btn.dataset.tier); setColors();updateCard();
      root.querySelectorAll('[data-tier]').forEach(k=>k.setAttribute('aria-pressed',+k.dataset.tier===tier));
      $('#hero .detail').textContent=details();
      $('.readout').innerHTML=readout();
      if(!motion.matches)$('.readout').animate([{transform:'translateY(8px) rotateX(70deg)',opacity:.3},{transform:'none',opacity:1}],360);
      root.querySelectorAll('.stages span').forEach((s,i)=>s.classList.toggle('on',i===tier));
      if(dialog.open){if(view==='sheet')view='dash';render('[data-tier="'+tier+'"]')}
      animateWork();return
    }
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
    render('#'+id)
  });
  root.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const plot=e.target.closest('.plot');
    if(!plot)return;
    const day=$('#day'),box=plot.getBoundingClientRect();
    const fraction=Math.min(1,Math.max(0,((e.clientX-box.left)/box.width*640-45)/570));
    day.value=Math.round(+day.min+fraction*(31-day.min));
    inspect()
  });
  root.addEventListener('input',e=>{
    if(e.target.id==='day')inspect();
    if(e.target.id==='cut')simulate()
  });
  hero();
  new IntersectionObserver(entries=>{for(const entry of entries)host.classList.toggle('offscreen',!entry.isIntersecting)}).observe(host);
  new MutationObserver(()=>{hero();if(dialog.open)render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
