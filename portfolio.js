(() => {
  'use strict';
  const $ = (s, base = document) => base.querySelector(s);
  const $$ = (s, base = document) => [...base.querySelectorAll(s)];
  const ar = () => document.documentElement.lang === 'ar';
  const t = (en, arabic) => ar() ? arabic : en;
  const cards = $$('#projects .project-card');
  const groups = ['data','data','data','data','security','security','web','web','web'];
  let category = 'all';
  const dialog = document.createElement('dialog');
  dialog.className = 'folio-dialog';
  dialog.setAttribute('data-lenis-prevent','');
  dialog.setAttribute('aria-labelledby','folio-dialog-title');
  document.body.append(dialog);
  const dismiss = () => dialog.close();
  dialog.addEventListener('close', () => {
    if (!dialog.open) dialog.replaceChildren();
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('[data-dismiss]')) dismiss();
  });
  function panel(title, kicker, content) {
    dialog.innerHTML = '<div class="folio-inner"><header><div><small class="overline"></small><h2 id="folio-dialog-title"></h2></div><button class="round-x" type="button" data-dismiss>×</button></header>'+content+'</div>';
    $('small',dialog).textContent = kicker;
    $('h2',dialog).textContent = title;
    $('.round-x',dialog).ariaLabel=t('Close','إغلاق');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    return dialog;
  }
  const cases = [
    ['Traffic & GPS|Azure Event Hubs|Stream Analytics|Azure SQL|Streamlit','المرور والمواقع|Event Hubs|تحليل لحظي|Azure SQL|لوحة المرور','How can a dashboard show current conditions when three feeds arrive at different times?','كيف نعرض حالة الطريق مع اختلاف توقيت وصول بيانات المرور والحافلات والطقس؟','Azure SQL • 6 corridors'],
    ['Excel + CSV|SSIS|SQL warehouse|Audit checks|Power BI','ملفات المصدر|SSIS|مستودع SQL|مطابقة الأعداد|Power BI','How do we know every transaction made it into the report?','إزاي نتأكد إن كل معاملة وصلت للتقرير؟','1,056,320 transactions'],
    ['Telemetry|Time alignment|Model training|Holdout test','قراءات القمر|توحيد التوقيت|تدريب النماذج|اختبار زمني','Can a forecast beat the most recent reading without using future information?','هل نقدر نتفوق على آخر قراءة من غير ما نستخدم معلومات مستقبلية؟','0.174 W MAE'],
    ['Lyft quotes|Data audit|Time split|Regression|Desktop app','أسعار الرحلات|فحص البيانات|تقسيم زمني|تنبؤ|تطبيق','Can a model predict unusual fares as reliably as everyday ones?','هل دقة التنبؤ في أوقات الذروة زي الأوقات العادية؟','307,408 quotes'],
    ['Desktop app|Role checks|SQL Server|Published grade','تطبيق|فحص الصلاحيات|SQL Server|نشر الدرجة','How can a student see only their own published grades?','إزاي يشوف الطالب درجاته المنشورة فقط؟','SQL Server • 68 checks'],
    ['Isolated lab|Traffic capture|Protocol review|Findings','معمل معزول|تسجيل الحركة|مراجعة البروتوكولات|النتائج','What can traffic analysis reveal in a controlled lab?','إيه اللي ممكن نتعلمه من تحليل حركة الشبكة في المعمل؟','NTI • Network lab'],
    ['Catalog|Book details|Cart|Order preview','الفهرس|تفاصيل الكتاب|السلة|مراجعة الطلب','Can readers explore a catalog and review a cart from a phone?','إزاي يتصفح القارئ الكتب ويراجع السلة من موبايله؟','HTML • CSS • JS'],
    ['CV content|Page layout|Motion|Live site','السيرة الذاتية|تقسيم الصفحة|الحركة|النشر','How can an economics graduate present her internships and credentials together?','إزاي تعرض خريجة اقتصاد تدريباتها وشهاداتها في صفحة واحدة؟','Portfolio • Finance'],
    ['Experience|Navigation|Responsive UI|Live site','الخبرة|التنقل|تصميم متجاوب|النشر','How can visitors quickly find banking experience and leadership work?','إزاي الزائر يوصل بسرعة للخبرات البنكية والقيادية؟','Portfolio • Banking']
  ];
  function showCase(index) {
    const card = cards[index], [en,arabic,q,qa,tag] = cases[index];
    const heading = $('h3',card), video = $('[data-video]',card)?.dataset.video || ({7:'assets/projects/fatma-tour.mp4',8:'assets/projects/hamdy-tour.mp4'})[index];
    const links = $$('.project-actions a',card).filter(a=>!a.hash || a.origin!==location.origin);
    const gallery = links.find(a=>/\.(jpg|webp|png)$/i.test(a.pathname));
    const img = heading.dataset.previewImg;
    panel(heading.textContent,tag,
      '<div class="case-media"></div><h3 class="case-q">'+t(q,qa)+'</h3><div class="case-flow"></div>'+
      '<div class="case-copy"></div><div class="case-links"></div>');
    const media=document.createElement(video?'video':'img');
    if (video) {
      media.controls=true; media.playsInline=true; media.preload='none'; media.poster=img; media.src=video;
    } else {media.src=img; media.alt=heading.textContent;}
    $('.case-media',dialog).append(media);
    window.flowDiagram($('.case-flow',dialog),t(en,arabic).split('|'),ar());
    const copy=$('.case-copy',dialog);
    copy.append($('.project-desc',card).cloneNode(true));
    for (const row of $$('.project-breakdown p',card)) {
      const line = row.cloneNode(true);
      copy.append(line);
    }
    if (gallery || index===1) {
      const link=document.createElement('a');
      link.href=gallery?.href || 'assets/projects/banking.webp';
      link.target='_blank';link.rel='noopener';
      const image=document.createElement('img');
      image.loading='lazy';image.alt=t('Project screenshots','صور المشروع');image.src=link.href;
      link.append(image);copy.append(link);
    }
    const bar=$('.case-links',dialog), seen = new Set();
    links.reverse().forEach(a=>{
      if(seen.has(a.href))return;
      seen.add(a.href);
      const link=document.createElement('a');
      link.target='_blank';link.rel='noopener noreferrer';link.href=a.href;
      link.textContent=a.classList.contains('project-repo-btn')?'GitHub ↗':a.textContent.trim();
      bar.append(link);
    });
    const sourceLinks = [
      [['Azure SQL', 'https://github.com/ahmeddaoud07/nabd-masr-data-platform/blob/main/sql-and-alerts/sql/analytics_views.sql']],
      [['SSIS','https://github.com/momr09989-code/banking-transactions-segmentation/blob/main/ssis/Banking.dtsx'],
       ['SQL checks','https://github.com/momr09989-code/banking-transactions-segmentation/blob/main/sql/03-validate.sql']]
    ];
    for (const [label,url] of sourceLinks[index] || []) {
      const source=document.createElement('a');
      source.target='_blank';source.rel='noopener';source.textContent=label+' ↗';source.href=url;
      bar.append(source);
    }
    const next=document.createElement('button');
    next.textContent=t('Next project →','المشروع التالي ←');
    next.onclick=()=>{
      const list=cards.filter(c=>!c.hidden);
      showCase(cards.indexOf(list[(list.indexOf(card)+1)%list.length]));
    };
    bar.append(next);
  }
  function filter() {
    const filters=[['all','All','الكل'],['data','Data & ML','البيانات والتعلم الآلي'],['security','Security','الأمن'],['web','Web','الويب']];
    $('#filters').innerHTML=filters.map(([id,en,arabic])=>'<button data-filter="'+id+'" aria-pressed="'+(category===id)+'">'+t(en,arabic)+' <small>'+ (id==='all'?cards.length:groups.filter(g=>g===id).length)+'</small></button>').join('');
    cards.forEach((card,i)=>{
      card.hidden=category!=='all' && category!==groups[i];
      if(!card.hidden && category!=='all')card.classList.add('is-visible','aos-animate');
    });
    requestAnimationFrame(()=>{ window.ScrollTrigger?.refresh();window.AOS?.refresh();window.dispatchEvent(new Event('projectsfiltered')); });
  }
  $('#filters').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    category=b.dataset.filter;filter();$('#filters [aria-pressed=true]').focus({preventScroll:true});
  };
  const tools=[
    ['sql','Data engineering','هندسة البيانات',{'SQL Server':1,'T-SQL':0,SSIS:1,'ETL validation':1,'Star schema':1}],
    ['bi','Analytics','التحليلات',{'Power BI':1,DAX:1,Excel:1,pandas:2}],
    ['auto','Machine learning','التعلم الآلي',{'scikit-learn':2,Regression:3,'Time series':2,'Model evaluation':3}],
    ['cloud','Cloud & big data','السحابة والبيانات الضخمة',{'Azure SQL':0,'Event Hubs':0,'Stream Analytics':0,'Databricks Fundamentals':'#cert-modal-databricks'}],
    ['code','Programming','البرمجة',{Python:3,'C#':4,JavaScript:6,'HTML / CSS':7,'C++ · Java':'#education'}],
    ['shield','Security','الأمن السيبراني',{Wireshark:5,'Kali Linux':5,'SQL permissions':4,'Network analysis':5}],
    ['portfolio','Development tools','أدوات التطوير',{SSMS:1,'Visual Studio':4,GitHub:'https://github.com/momr09989-code',Git:'https://github.com/momr09989-code?tab=repositories'}]
  ];
  function toolkit(){
    const box=$('#toolbox');box.replaceChildren();
    tools.forEach(([id,en,arabic,items])=>{
      const tile=document.createElement('article');
      tile.innerHTML='<img loading="lazy" width="72" height="72" alt="" src="assets/renders/'+id+'.webp"><div><h3>'+t(en,arabic)+'</h3><div class="skill-links"></div></div>';
      Object.entries(items).forEach(([label,target])=>{
        const internal=typeof target==='number', cert=target==='#cert-modal-databricks';
        const a=document.createElement(internal||cert?'button':'a');
        if(internal) {
          a.dataset.case=target;
          a.title=$('h3',cards[target]).textContent;
        }else if(cert) a.onclick=()=>document.querySelector('[data-open-modal="cert-modal-databricks"]')?.click();
        else { a.href=target;if(target.startsWith('https:')){a.target='_blank';a.rel='noopener';} }
        a.textContent=label+' ↗';$('.skill-links',tile).append(a);
      });
      box.append(tile);
    });
  }
  cards.forEach((card,i)=>{
    const b=document.createElement('button'); b.className='case-button';b.dataset.case=i;b.type='button';
    $('.project-actions',card).prepend(b);
    if(i<2){
      const tag=document.createElement('span');tag.className='featured-label';tag.dataset.ar='مشروع مميز';tag.textContent='Featured work';
      $('.project-details',card).prepend(tag);
    }
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-case]'); if(b) showCase(Number(b.dataset.case));
  });
  function localize(){
    $$('[data-ar]').forEach(el=>{el.dataset.en ||= el.textContent;el.textContent=t(el.dataset.en,el.dataset.ar)});
    $$('.case-button').forEach(b=>b.textContent=t('Case study ↗','تفاصيل المشروع ↗'));
    toolkit();filter();
  }
  const activity=$('#gh-activity');
  activity.innerHTML='<a href="https://github.com/momr09989-code?tab=repositories" target="_blank" rel="noopener"><span data-ar="آخر تحديثات GitHub">Latest on GitHub</span> ↗</a>';
  async function loadActivity(){
    try {
      const res=await fetch('https://api.github.com/users/momr09989-code/repos?type=owner&sort=pushed&per_page=10',{referrerPolicy:'no-referrer'});
      if(!res.ok)return;
      const repos=await res.json();
      for (const repo of repos.filter(r=>!r.fork && !r.private && r.pushed_at).slice(0,3)){
        const a=document.createElement('a');a.href='https://github.com/momr09989-code/'+encodeURIComponent(repo.name);
        a.target='_blank';a.rel='noopener';a.dir='ltr';a.textContent=repo.name;
        const date=document.createElement('small');date.textContent=repo.pushed_at.slice(0,10);a.append(date);activity.append(a);
      }
    }catch{ /* The profile link remains available offline. */ }
  }
  const watcher = new IntersectionObserver(([entry])=>{if(entry.isIntersecting){watcher.disconnect();loadActivity()}},{rootMargin:'500px'});
  watcher.observe(activity);
  window.portfolioUI={ar,t,panel,dismiss,showCase};
  document.addEventListener('portfolio:language',localize);
  localize();
})();
