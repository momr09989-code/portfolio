(() => {
  const {t,ar,panel}=window.portfolioUI;
  const trigger=document.getElementById('commerce');
  let report;
  trigger.onclick=async()=>{
    const dialog=panel(t('Where did the orders go?','إزاي وصلنا لصافي المبيعات؟'),t('E-commerce lab · Synthetic orders','معمل متجر إلكتروني · طلبات تجريبية'),
      '<div class="pipeline-lab"><div class="layers"></div><div class="audit" aria-live="polite"></div><div class="city-filter chip-row"></div><div class="city-result" aria-live="polite"></div><div class="daily-bars" dir="ltr"></div><div class="dates" dir="ltr"><span>01 Nov</span><span>15 Nov</span><span>30 Nov</span></div><p class="note"></p></div>'+
      '<div class="case-links"><a href="commerce/daily_sales.csv" download>CSV ↓</a><a href="https://github.com/momr09989-code/portfolio/tree/main/commerce" target="_blank" rel="noopener">GitHub ↗</a><a href="commerce/power-query.pq" download>Power Query ↓</a></div>');
    const view=dialog.querySelector('.pipeline-lab');
    const $=s=>view.querySelector(s);
    $('.note').textContent=t('The browser shows the local Python and SQL run. Azure Data Factory, ADLS and Databricks are optional templates.','النتائج من تشغيل محلي لـPython وSQL. ملفات Azure Data Factory وADLS وDatabricks قوالب اختيارية.');
    $('.audit').textContent=t('Loading the ledger…','جاري قراءة العمليات…');
    try{
      if(!report){
        const response=await fetch('commerce/report.json');
        if(!response.ok)throw Error('Report not available');
        report=await response.json();
      }
    }catch{
      $('.audit').textContent=t('Unable to read this report. Try the CSV below.','تعذّر تحميل التقرير. جرّب ملف CSV بالأسفل.');return;
    }
    if(!view.isConnected)return;
    const {audit:a,daily}=report;
    window.flowDiagram($('.layers'),['Bronze · '+a.bronze,'Silver · '+a.silver,'Gold · '+daily.length],ar());
    $('.audit').textContent=t(a.bronze+' rows in. Removed '+a.duplicates+' exact repeats and held '+a.review+' missing amounts for review. The remaining '+a.silver+' orders include refunds. Gold groups these orders by day and city.', 'من '+a.bronze+' سجل حذفنا '+a.duplicates+' تكرارات وحجزنا '+a.review+' مبالغ ناقصة للمراجعة. الـ'+a.silver+' طلب الباقيين فيهم المرتجعات. مرحلة Gold بتجمع الطلبات حسب اليوم والمدينة.');
    const cities=['All','Cairo','Giza','Alexandria'];
    $('.city-filter').innerHTML=cities.map((c,i)=>'<button>'+t(c,['الكل','القاهرة','الجيزة','الإسكندرية'][i])+'</button>').join('');
    function draw(index){
      const values=Array(30).fill(0);
      let orders=0,refund=0;
      for(const [date,city,n,returned,revenue] of daily){
        if(index&&city!==cities[index])continue;
        values[Number(date.slice(-2))-1]+=revenue;orders+=n;refund+=returned;
      }
      const money=n=>n.toLocaleString('en-US')+' EGP';
      const peak=Math.max(...values),net=values.reduce((a,b)=>a+b,0);
      $('.city-result').innerHTML='<strong dir="ltr">'+money(net)+'</strong><small>'+t('Net sales · November 2026','صافي مبيعات نوفمبر ٢٠٢٦')+'</small><p>'+t(orders+' orders · Refunded '+money(refund),orders+' طلب · مرتجعات '+money(refund))+'</p>';
      $('.daily-bars').setAttribute('aria-label',t('Highest daily sales','أعلى مبيعات يومية')+' '+money(peak));
      $('.daily-bars').innerHTML=values.map((v,i)=>'<span title="'+(i+1)+' Nov · '+money(v)+'" style="height:'+100*v/peak+'%"></span>').join('');
      $('.city-filter').querySelectorAll('button').forEach((button,i)=>{
        button.setAttribute('aria-pressed',index===i);button.onclick=()=>draw(i);
      });
    }
    draw(0);
  };
})();
