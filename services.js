(() => {
  'use strict';
  const {t,ar,panel,dismiss}=window.portfolioUI;
  const $=s=>document.querySelector(s);
  const names=['Basic','Pro','Premium'];
  const services={
    bi:{
      title:['Power BI','Power BI'], label:['Business dashboards','لوحات مؤشرات الأعمال'],
      goal:['Track sales or compare branches','تابع المبيعات وقارن الفروع'],
      price:[25,60,120],days:[2,4,7], example:1,
      scope:[
        ['1 page · One spreadsheet, daily sales and filters','صفحة واحدة · ملف واحد ومبيعات يومية وفلاتر'],
        ['3 pages · SQL, DAX measures and branch targets','٣ صفحات · SQL ومقاييس DAX وأهداف الفروع'],
        ['5 pages · Profit scenarios and refresh setup where licensed','٥ صفحات · سيناريوهات الربح وإعداد التحديث حسب الترخيص والصلاحيات']
      ],
      output:['Power BI file (.pbix) and PDF','ملف Power BI بصيغة PBIX ونسخة PDF'],
      options:[['bi-script',5,'Reusable Python cleaning script','سكريبت Python للتنظيف']]
    },
    data:{
      title:['Data cleaning','تنظيف البيانات'],label:['Clean & validate a dataset','تنظيف البيانات وفحصها'],
      goal:['Fix duplicates and inconsistent files','رتّب ملفاتك واحذف التكرار'],
      price:[10,25,50],days:[1,2,4],example:3,
      scope:[
        ['One file · Up to 5,000 rows, formats and duplicates','ملف واحد · حتى ٥ آلاف صف وتوحيد الصيغ وإزالة التكرار'],
        ['Up to 3 files · 20,000 rows total, merge and check keys','حتى ٣ ملفات · ٢٠ ألف صف إجمالًا ودمج وفحص المفاتيح'],
        ['Up to 5 files · 50,000 rows total and reconciliation by source','حتى ٥ ملفات · ٥٠ ألف صف إجمالًا ومطابقة كل مصدر']
      ],
      output:['Clean CSV or Excel file and quality report','ملف CSV أو Excel نظيف وتقرير جودة'],
      options:[['data-dash',10,'Interactive Plotly chart','رسم Plotly تفاعلي'],['data-script',5,'Reusable Python script','سكريبت Python قابل لإعادة الاستخدام']]
    },
    sql:{
      title:['SQL databases','قواعد SQL'],label:['SQL database design','تصميم قواعد البيانات'],
      goal:['Organize related tables and reports','نظّم الجداول والعلاقات والتقارير'],
      price:[20,45,90],days:[2,4,7],example:0,
      scope:[
        ['Up to 4 tables · Keys and constraints','حتى ٤ جداول مع المفاتيح والقيود'],
        ['Up to 8 tables · 3 reporting views and sample queries','حتى ٨ جداول و٣ عروض تقارير واستعلامات'],
        ['Up to 15 tables · 5 views, indexes and validation checks','حتى ١٥ جدولًا و٥ عروض وفهارس وفحوصات']
      ],
      output:['SQL Server scripts and relationship diagram','سكريبتات SQL Server ومخطط العلاقات'],
      options:[['seed',10,'Synthetic data for testing','بيانات تجريبية للاختبار']]
    },
    auto:{
      title:['Automation','الأتمتة'],label:['Python & Excel automation','أتمتة Python وExcel'],
      goal:['Automate a recurring Excel task','أتمت مهمة Excel متكررة'],
      price:[15,35,70],days:[2,3,5],example:2,
      scope:[
        ['One template · Convert a workbook into a report','قالب واحد · تحويل ملف Excel لتقرير'],
        ['Batch processing · Merge a folder of files and validate totals','تشغيل دفعة ملفات ودمجها ومطابقة الإجماليات'],
        ['Multiple formats · Scheduled local runs, logs and error reports','صيغ متعددة وتشغيل محلي مجدول وسجل أخطاء']
      ],
      output:['Python source, example files and run guide','كود Python وملفات مثال ودليل تشغيل'],
      options:[['excel',10,'Additional Excel output template','قالب Excel إضافي']]
    },
    portfolio:{
      title:['Portfolio','بورتفوليو'],label:['Personal portfolio website','موقع شخصي لعرض أعمالك'],
      goal:['Present your experience and projects','اعرض خبراتك ومشاريعك'],
      price:[10,30,60],days:[2,4,7],example:7,
      scope:[
        ['One responsive page · Up to 4 sections','صفحة متجاوبة واحدة حتى ٤ أقسام'],
        ['Up to 7 sections · Project gallery and contact form','حتى ٧ أقسام مع معرض أعمال ونموذج تواصل'],
        ['Bilingual site · Up to 9 sections, filters and case studies','موقع بلغتين حتى ٩ أقسام مع فلاتر ودراسات حالة']
      ],
      output:['HTML, CSS, JavaScript and setup notes','ملفات HTML وCSS وJavaScript ودليل إعداد'],
      options:[['gsap',5,'GSAP motion effects','حركات GSAP'],['deploy',5,'GitHub Pages deployment','النشر على GitHub Pages']]
    }
  };
  const keys=Object.keys(services), current={};
  const picker=$('#dashboard-studio');
  let selected='bi';
  const box=k=>$('#card-'+k+'-config');
  const stage=k=>$('#stage-'+k);
  const currency=n=>'<bdi>$'+n+'</bdi>';
  const local=(en,arabic)=>'<span class="duo"><span lang="en">'+en+'</span><span lang="ar">'+arabic+'</span></span>';
  const icon=k=>'<img src="assets/renders/'+k+'.webp" width="74" height="74" loading="lazy" alt="">';
  const options=k=>services[k].options.filter(([id])=>$('#addon-'+id+'-toggle').checked);
  function total(k){return services[k].price[current[k]]+options(k).reduce((sum,o)=>sum+o[1],0);}
  const duration=(d,i)=>t(d+' business day'+(d===1?'':'s')+' · '+(i+1)+' revision'+(i?'s':''),(d===1?'يوم عمل':d===2?'يومين عمل':d+' أيام عمل')+' · '+['تعديل واحد','تعديلان','٣ تعديلات'][i]);
  function update(k){
    const s=services[k],i=current[k],card=box(k);
    card.querySelectorAll('[data-tier]').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
    card.querySelector('.estimate').innerHTML=currency(total(k));
    card.querySelector('.delivery').textContent=duration(s.days[i],i);
    card.querySelector('.scope').textContent=t(...s.scope[i]);
    if(['sql','auto','data'].includes(k)) demo(k);
  }
  function selectTier(k,i){
    current[k]=i;update(k);
    if(k==='bi')window.dispatchEvent(new CustomEvent('bi:package',{detail:{tier:i,extra:!!options(k).length}}));
  }
  function select(k){
    selected=k;
    keys.forEach(key=>{
      const active=k===key;
      $('#tab-'+key+'-btn').setAttribute('aria-pressed',active);
      box(key).hidden=!active;
      stage(key).hidden=!active;
      stage(key).classList.toggle('active',active);
      stage(key).style.display=active?'block':'none';
    });
    update(k);
    if(k==='portfolio')window.fitFatmaPreviewToBox?.();
    window.ScrollTrigger?.refresh();
  }
  function compare(k){
    const s=services[k];
    const modal=panel(t(...s.label),t('Compare packages • USD','مقارنة الباقات • دولار أمريكي'),
      '<div class="compare-grid">'+names.map((n,i)=>'<button type="button" data-pick="'+i+'" aria-pressed="'+(i===current[k])+'"><b>'+n+'</b><strong>'+currency(s.price[i])+'</strong><span>'+t(...s.scope[i])+'</span><small>'+duration(s.days[i],i)+'</small></button>').join('')+'</div><p>'+t(...s.output)+'</p><small>'+t('Base estimates exclude add-ons. Choose a package to update your quote.','التقديرات قبل الإضافات. اختار الباقة لتحديث السعر.')+'</small>');
    modal.querySelectorAll('[data-pick]').forEach((b,i)=>b.onclick=()=>{dismiss();selectTier(k,i);});
  }
  keys.forEach(k=>{
    current[k]=0;
    const s=services[k];
    picker.insertAdjacentHTML('beforeend','<button id="tab-'+k+'-btn" type="button">'+icon(k)+'<b>'+local(...s.title)+'</b><small>'+local('From','من')+' '+currency(s.price[0])+'</small></button>');
    $('#tab-'+k+'-btn').onclick=()=>select(k);
    const card=box(k);
    card.className='quote-card';
    card.innerHTML='<div class="quote-head"><h3>'+local(...s.label)+'</h3><button class="inline-link compare">'+local('Compare','قارن')+' ↗</button></div>'+
      '<div class="levels" dir="ltr">'+names.map((n,i)=>'<button data-tier="'+i+'">'+n+' <small>$'+s.price[i]+'</small></button>').join('')+'</div>'+
      '<strong class="scope"></strong><div class="delivery"></div><p>'+local(...s.output)+'</p>'+
      '<div class="extras">'+s.options.map(([id,cost,en,arabic])=>'<label><input type="checkbox" id="addon-'+id+'-toggle">'+local(en,arabic)+'<bdi>+$'+cost+'</bdi></label>').join('')+'</div>'+
      '<div class="quote-head"><div><small class="overline">'+local('Estimate','التقدير')+'</small><strong class="estimate"></strong></div><button class="cta request">'+local('Review request','راجع الطلب')+' ↗</button></div>'+
      '<button class="inline-link work-sample" data-case="'+s.example+'">'+local('See related work','شوف مشروع مرتبط')+' ↗</button>';
    if(k==='auto'){
      const sample=card.querySelector('.work-sample');
      sample.removeAttribute('data-case');sample.onclick=()=>$('#commerce').click();
    }
    card.querySelector('.request').onclick=()=>order(k);
    card.querySelector('.compare').onclick=()=>compare(k);
    card.querySelectorAll('[data-tier]').forEach((b,i)=>b.onclick=()=>selectTier(k,i));
    card.addEventListener('change',()=>selectTier(k,current[k]));
  });
  $('#advisor').onclick=()=>{
    const d=panel(t('What do you need?','محتاج تعمل إيه؟'),t('Service finder','اختيار الخدمة'),
      '<div class="recommend">'+keys.map(k=>'<button data-service="'+k+'">'+icon(k)+'<span>'+t(...services[k].goal)+'</span><small>'+t(...services[k].title)+' ↗</small></button>').join('')+'</div>');
    d.querySelectorAll('[data-service]').forEach(b=>b.onclick=()=>{dismiss();select(b.dataset.service);picker.scrollIntoView({block:'start'})});
  };
  function demo(k,run=false){
    const el=stage(k),level=current[k];
    const labels={data:['quality_check.csv','Data quality','جودة البيانات'],sql:['sales.sql','Order relationships','علاقات الطلبات'],auto:['report.py','Weekly sales report','تقرير المبيعات الأسبوعي']};
    const [file,en,arabic]=labels[k];
    const rows=[['A01','2026-03-02',120],['A02','2026-03-05',95],['A02','2026-03-05',95],['A03','2026-02-31',null]];
    const valid=[...new Map(rows.map(r=>[JSON.stringify(r),r])).values()];
    const flag=r=>r[2]===null || new Date(r[1]).toISOString().slice(0,10)!==r[1];
    const sales=[['Mon',1200,920],['Wed',1750,1100],['Fri',2230,1350]];
    const sum=i=>sales.reduce((n,r)=>n+r[i],0);
    let example,action;
    const row=cols=>'<div class="sample-row" dir="ltr">'+cols.map(v=>'<span>'+v+'</span>').join('')+'</div>';
    if(k==='data'){
      example=row(['ID','Date','EGP','Check'])+(run?valid:rows).map(r=>row([...r.slice(0,2),r[2]??'—',run?(flag(r)?'Review':'OK'):'…'])).join('')+
        '<p>'+ (run?t('1 exact duplicate removed. A03 needs a valid date and amount. Missing values were left blank.','حذفنا صفًا مكررًا. السجل A03 محتاج تاريخًا صحيحًا ومبلغًا. تركنا القيم الناقصة فارغة.'):t('Four sample rows. Find duplicates and flag invalid entries.','٤ سجلات تجريبية. اكتشف التكرار والقيم غير الصحيحة.'))+'</p>';
      action=t('Check sample','افحص العينة');
    }else if(k==='auto'){
      example=row(['Day','Sales','Cost','Profit'])+sales.map(r=>row([...r,run?r[1]-r[2]:'—'])).join('')+(run?row(['Total',sum(1),sum(2),sum(1)-sum(2)]):'')+
        '<p>'+t('Sample workbook · Calculate profit and check the weekly totals in EGP.','ملف تجريبي · احسب الربح وراجع إجمالي الأسبوع بالجنيه.')+'</p>';
      action=t('Build report','جهّز التقرير');
    }else{
      example='<div class="mini-flow"></div><pre dir="ltr">'+(run?'Customer    Orders    Total\nC-01           2        950\nC-02           1        400':'SELECT customer_id, COUNT(*),\n       SUM(amount) AS total\nFROM orders\nGROUP BY customer_id;')+'</pre>';
      action=t('See sample output','اعرض النتيجة التجريبية');
    }
    el.innerHTML='<div class="quote-head"><small dir="ltr">'+file+'</small><small>'+t('Interactive sample','مثال تفاعلي')+' · '+names[level]+'</small></div><h3>'+t(en,arabic)+'</h3>'+example+'<button class="cta">'+(run?t('Reset','ابدأ تاني'):action)+'</button>';
    if(k==='sql') window.flowDiagram(el.querySelector('.mini-flow'),['Customers','Orders','Items'],ar());
    el.querySelector('button').onclick=()=>{demo(k,!run);el.querySelector('button').focus({preventScroll:true})};
  }

  const drafts=new Map();
  let submitting=false;
  function order(k){
    const i=current[k],s=services[k],amount=total(k);
    const addons=options(k).map(o=>t(o[2],o[3])+' (+$'+o[1]+')').join(', ')||t('None','بدون');
    const serial=crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0');
    const ref='OE-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+serial.toUpperCase();
    const headline=t(...s.label)+' · '+names[i];
    const terms=t('Estimated total','الإجمالي التقديري')+' $'+amount+' · '+duration(s.days[i],i);
    const lines=[headline,t(...s.scope[i]),t(...s.output),t('Add-ons','الإضافات')+' — '+addons,terms];
    const modal=panel(headline,t('Review request • No payment','مراجعة الطلب • بدون دفع'),
      '<div class="recap">'+lines.slice(1).map(l=>'<p>'+l.replace(/\+?\$\d+/g,value=>'<bdi dir="ltr">'+value+'</bdi>')+'</p>').join('')+'</div>'+
      '<form class="order-form"><div class="input-pair"><label>'+t('Name','الاسم')+'<input name="name" required autocomplete="name" maxlength="90"></label>'+
      '<label>'+t('Email','البريد الإلكتروني')+'<input type="email" dir="ltr" name="email" autocomplete="email" maxlength="180" required></label></div>'+
      '<label>'+t('Phone (optional)','رقم الهاتف (اختياري)')+'<input type="tel" dir="ltr" autocomplete="tel" name="phone" maxlength="30"></label>'+
      '<label>'+t('What would you like to build?','احكي لي تفاصيل المشروع')+'<textarea name="message" maxlength="3000" rows="3" required></textarea></label>'+
      '<input type="checkbox" name="botcheck" hidden tabindex="-1" autocomplete="off">'+
      '<small>'+t('Omar will confirm the scope, final price and delivery date by email. This request uses Web3Forms. Please leave out passwords and private data.','هأكد معاك التفاصيل والسعر النهائي وموعد التسليم بالإيميل. الطلب عبر Web3Forms. تجنّب كلمات السر والبيانات الخاصة.')+'</small>'+
      '<div class="order-actions"><button type="submit" class="cta">'+t('Send request','إرسال الطلب')+' ↗</button><a class="inline-link" target="_blank" rel="noopener noreferrer">'+t('Review on WhatsApp','راجع على واتساب')+' ↗</a></div>'+
      '<div role="status" aria-live="polite"></div></form>');
    const form=modal.querySelector('form'),send=form.querySelector('button'),notice=form.querySelector('[role=status]');
    const wa=form.querySelector('a'),fields=[...form.querySelectorAll('[name]:not([hidden])')];
    function prepare(){
      drafts.set(k,Object.fromEntries(fields.map(f=>[f.name,f.value])));
      wa.href='https://wa.me/201121024708?text='+encodeURIComponent([...lines,form.elements.message.value].join('\n'));
    }
    for(const f of fields) f.value=drafts.get(k)?.[f.name]||'';
    prepare();
    form.oninput=e=>{e.target.setCustomValidity('');notice.textContent='';prepare()};
    form.onsubmit=async e=>{
      e.preventDefault();
      if(submitting||form.elements.botcheck.checked)return;
      for(const f of fields) if(f.required&&!f.value.trim()){
        f.setCustomValidity(t('Enter a value.','اكتب قيمة هنا.'));f.reportValidity();return;
      }
      const contact=$('#contact-form'),data=new FormData(form);
      data.set('access_key',contact.elements.access_key.value);
      data.set('from_name','Omar Ebied Portfolio');
      data.set('subject','Service request '+ref+' | '+s.title[0]+' '+names[i]+' | $'+amount);
      data.set('request_id',ref);
      data.set('created_utc',new Date().toISOString());
      data.set('service',s.title[0]);data.set('package',names[i]);
      data.set('scope',s.scope[i][0]);data.set('deliverables',s.output[0]);
      data.set('addons',addons);data.set('estimate_usd',String(amount));data.set('business_days',String(s.days[i]));data.set('revisions',String(i+1));
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
      submitting=true;send.disabled=true;wa.hidden=true;
      fields.forEach(f=>f.readOnly=true);
      const cancel=e=>e.preventDefault();
      modal.addEventListener('cancel',cancel);
      modal.querySelector('[data-dismiss]').disabled=true;
      modal.addEventListener('click',blockBackdrop,true);
      function blockBackdrop(e){if(e.target===modal)e.stopImmediatePropagation()}
      notice.textContent=t('Sending…','جاري الإرسال…');
      try{
        const res=await fetch(contact.action,{method:'POST',headers:{Accept:'application/json'},body:data,signal:controller.signal});
        if(!res.ok || (await res.json()).success!==true)throw new Error('Unconfirmed');
        drafts.delete(k);
        form.innerHTML='<div role="status"><h3>✓ '+t('Request sent','تم إرسال الطلب')+'</h3><p dir="ltr">'+ref+'</p><p>'+t('Keep this reference for your follow-up.','احتفظ بالرقم ده للمتابعة.')+'</p></div><button type="button" class="cta" data-dismiss>'+t('Done','تم')+'</button>';
        form.querySelector('button').focus();
      }catch{
        notice.textContent=t('Delivery unconfirmed. Your details are still here. Retry or open WhatsApp to review and send.','مقدرناش نأكد الإرسال. بياناتك لسه موجودة. جرّب تاني أو راجع الطلب وابعته على واتساب.');
      }finally{
        clearTimeout(timer);submitting=false;send.disabled=false;wa.hidden=false;fields.forEach(f=>f.readOnly=false);
        modal.removeEventListener('cancel',cancel);modal.removeEventListener('click',blockBackdrop,true);
        modal.querySelector('[data-dismiss]').disabled=false;
      }
    };
  }
  function faq(){
    const items=[
      ['How do I start?','Choose a package, add any extras and send the request. I’ll reply by email to confirm the scope before work begins.','أبدأ إزاي؟','اختار الباقة والإضافات وابعت الطلب. هرد عليك بالإيميل لتأكيد التفاصيل قبل البداية.'],
      ['Is the displayed price final?','It’s an estimate in USD. The final scope depends on your files, integrations and deadlines. No payment is taken here.','هل السعر نهائي؟','السعر تقديري بالدولار وبيتحدد حسب الملفات والربط وميعاد التسليم. مفيش دفع على الموقع.'],
      ['When does the delivery time start?','Once we agree on the scope and I receive the necessary inputs. A revision covers adjustments within the agreed scope.','مدة التسليم بتبدأ إمتى؟','بعد الاتفاق واستلام المدخلات اللازمة. التعديلات بتكون في حدود الشغل المتفق عليه.'],
      ['What should I send?','Describe your goal, file formats and approximate row counts. Share anonymized samples only after we agree on a transfer method.','أبعت إيه؟','اكتب الهدف ونوع الملفات وحجمها التقريبي. شارك عينات بدون بيانات شخصية بعد الاتفاق على طريقة نقل مناسبة.'],
      ['Are licenses included?','Paid Power BI licenses, third-party hosting and custom domains are separate. Scheduled refresh depends on access to your sources.','هل التراخيص مشمولة؟','تراخيص Power BI المدفوعة والاستضافة الخارجية والدومين منفصلة. التحديث المجدول يتطلب صلاحيات للمصادر.']
    ];
    $('#answers').innerHTML='<div><div class="section-label">08 / FAQ</div><h2 class="section-title">'+t('Before we start','قبل ما نبدأ')+'</h2></div><div>'+items.map(([q,a,qa,aa])=>'<details><summary>'+t(q,qa)+'</summary><p>'+t(a,aa)+'</p></details>').join('')+'</div>';
  }
  window.serviceDesk={order,syncBI(i,extra){
    current.bi=i;$('#addon-bi-script-toggle').checked=extra;update('bi');
  }};
  window.addEventListener('hashchange',()=>{if(location.hash==='#dashboard-studio')select('bi')});
  document.addEventListener('portfolio:language',()=>{select(selected);faq()});
  select('bi');faq();
})();
