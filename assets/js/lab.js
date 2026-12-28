(()=>{
const fa=document.documentElement.lang==='fa',t=(en,ir)=>fa?ir:en,root=fa?'/fa/':'/',q=(s,e=document)=>e.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const read=k=>{try{return localStorage.getItem(k)}catch{}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
if(location.pathname==='/'&&read('locale')==='fa'&&!location.hash)location.replace('/fa/')
q('.lang').onclick=()=>save('locale',fa?'en':'fa')
const routes=JSON.parse(q('#routes').textContent)
const guide=k=>'<a class="guide" href="'+root+'tutorials/'+k+'/">'+routes[root+'tutorials/'+k+'/']+' →</a>'
const providers=['Google Drive','OneDrive','Cloudflare R2','Upload.am']
const select=(name,list)=>'<label>'+name+'<select>'+list.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'
const action=s=>'<button class="button primary">'+s+'</button>'
for(const box of all('.lab')){
 const set=s=>box.innerHTML=s,get=s=>q(s,box),tool=box.dataset.tool
 if(tool==='demo'){
  const samples=[['Aurora.mp4',100],['Pulse.flac',250],['Atlas.zip',500],['Studio.psd',750],['Orbit.mov',1000],['Summit.tar',1250],['Nebula.mkv',1500],['Archive.iso',2000]]
  const volume=n=>n<1000?n+' MB':n/1000+' GB'
  const accounts=[t('Personal','شخصی'),t('Work','کاری')]
  const networks=[t('Mixed','متغیر'),t('Limited','محدود'),t('Fast','سریع')]
  const seconds=n=>Math.ceil(n).toLocaleString(fa?'fa':'en')+t(' s',' ثانیه')
  const rate=v=>'<bdi dir="ltr">'+v.toFixed(2)+' MB/s</bdi>'
  const summary=[]
  let chosen=0,target=Math.max(0,providers.indexOf(new URLSearchParams(location.search).get('to'))),user=0,network=0
  const head='<div class="sim-head"><img width="32" src="/assets/images/logo.svg" alt=""><span>'+t('Local simulation · No data sent','شبیه‌سازی محلی · هیچ داده‌ای ارسال نمی‌شود')+'</span><small>DEMO</small></div>'
  const history=()=>summary.length?'<details class="runs"><summary>'+t('Recent results · average speed','نتایج اخیر · میانگین سرعت')+' ('+summary.length+')</summary>'+summary.join('')+'</details>':''
  const start=()=>{
   set(head+'<div class="setup"><div><strong>'+t('Choose a sample','انتخاب فایل نمونه')+'</strong><div class="samples">'+samples.map(([name,size],i)=>
    '<button dir="ltr" aria-pressed="'+(chosen===i)+'"><small>'+name+'</small><b>'+volume(size)+'</b></button>').join('')+'</div></div><div class="options">'+
    select(t('Destination','مقصد'),providers)+select(t('Drive account','حساب گوگل'),accounts)+select(t('Connection','شرایط شبکه'),networks)+
    action(t('Start transfer','شروع انتقال'))+'</div></div>'+history())
   const [to,account,mode]=box.querySelectorAll('select')
   to.selectedIndex=target
   account.selectedIndex=user
   mode.selectedIndex=network
   account.parentNode.hidden=!!target
   to.onchange=()=>account.parentNode.hidden=!!to.selectedIndex
   const buttons=box.querySelectorAll('.samples button')
   buttons.forEach((btn,i)=>btn.onclick=()=>{
    buttons[chosen].setAttribute('aria-pressed','false')
    chosen=i
    btn.setAttribute('aria-pressed','true')
   })
   get('.primary').onclick=()=>{
    target=to.selectedIndex
    user=account.selectedIndex
    network=mode.selectedIndex
    run(to.value+(target?'':' · '+account.value))
   }
  }
  function run(dest){
   const [name,size]=samples[chosen]
   const line='<bdi dir="ltr">'+name+' · '+volume(size)+'</bdi>'
   const path='<div class="sim-path" dir="ltr">Telegram → '+dest+'</div>'
   const metric=(label,id)=>'<div>'+label+'<strong class="'+id+'"></strong></div>'
   set(head+'<div class="sim-row">'+line+'<strong role="status"></strong></div>'+path+
    '<svg class="plot" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#59edda" stop-opacity=".35"/><stop offset="1" stop-color="#59edda" stop-opacity="0"/></linearGradient></defs><polygon fill="url(#wash)"/><polyline fill="none" stroke="#59edda" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>'+
    '<div class="stats">'+metric(t('Telegram · Receive','دریافت تلگرام'),'receive')+metric(dest.split(' · ')[0]+t(' · Active upload',' · ارسال فعال'),'now')+metric(t('Average','میانگین'),'avg')+metric(t('Peak','اوج'),'peak')+'</div>'+
    [t('Received','دریافت'),t('Uploaded','ارسال')].map(label=>'<div class="sim-row">'+label+'<bdi dir="ltr"></bdi></div><progress aria-label="'+label+'" max="'+size+'"></progress>').join('')+
    '<div class="sim-row times"></div><div class="sim-controls">'+action(t('Pause','توقف موقت'))+'<button class="button cancel">'+t('Cancel','لغو')+'</button></div>'+history())
   const bars=box.querySelectorAll('progress'),numbers=box.querySelectorAll('.stats ~ .sim-row bdi')
   const pause=get('.primary'),status=get('[role=status]')
   pause.focus({preventScroll:true})
   const random=(lo,hi)=>lo+Math.random()*(hi-lo)
   const base=[random(11,29),random(4,8),random(32,52)][network]
   const source=base*random(.76,1.48)*[1,.94,1.16,.84][target]
   let received=0,sent=0,elapsed=0,peak=0,speed=0,paused=false
   let incoming=0,next=0,down=0,ratio=1.015
   const points=[0]
   function draw(){
    const pct=Math.floor(sent/size*100)
    status.textContent=paused?t('Paused','متوقف'):sent===size?t('Complete','تکمیل شد'):pct+'%'
    get('.receive').innerHTML=rate(paused||received===size?0:incoming)
    get('.now').innerHTML=rate(paused||sent===size?0:speed)
    get('.avg').innerHTML=rate(elapsed?sent/elapsed:0)
    get('.peak').innerHTML=rate(peak)
    bars.forEach((bar,i)=>{
     const value=i?sent:received
     bar.value=value
     numbers[i].textContent=Math.floor(value)+' / '+size+' MB · '+Math.floor(value/size*100)+'%'
    })
    get('.times').innerHTML='<span>'+t('Elapsed','سپری‌شده')+' · '+seconds(elapsed)+'</span><span>'+t('Remaining','باقی‌مانده')+' · '+(sent?seconds((size-sent)/(.6*speed+.4*sent/elapsed)):'—')+'</span>'
    const coords=points.map((v,i)=>i*10+','+(99-92*v/Math.max(peak,base))).join(' ')
    get('polyline').setAttribute('points',coords)
    get('polygon').setAttribute('points','0,100 '+coords+' '+(points.length-1)*10+',100')
   }
   // Advance both stages in small steps even when the browser throttles timers.
   let last=performance.now()
   function update(){
    if(paused)return
    const now=performance.now()
    let delta=(now-last)/1000
    last=now
    while(delta>0&&sent<size){
     const dt=Math.min(.1,delta)
     delta-=dt
     if(elapsed>=next){
      next=elapsed+random(.8,3.2)
      down=source*random(.7,1.25)
      ratio=target===0?random(1.013,1.017):random(.986,1.014)
     }
     const blend=1-Math.exp(-dt/.65)
     incoming+=(down-incoming)*blend
     // A faster destination waits between chunks. Show its active rate,
     // while average throughput includes the time waiting for Telegram.
     speed=incoming*ratio
     received=Math.min(size,sent+size*.015,received+incoming*dt)
     const buffer=Math.min(incoming*.12,(size-received)*.014)
     sent=Math.min(received,Math.max(sent,Math.min(received-buffer,sent+speed*dt)))
     peak=Math.max(peak,speed)
     elapsed+=dt
    }
    points.push(speed)
    if(points.length>61)points.shift()
    draw()
    if(sent===size)finish(true)
   }
   function finish(ok){
    clearInterval(timer)
    if(ok){
     summary.unshift('<div class="sim-row">'+line+'<span>'+dest+'</span>'+rate(size/elapsed)+'</div>')
     summary.length=Math.min(5,summary.length)
    }
    status.textContent=ok?t('Complete','تکمیل شد'):t('Cancelled','لغو شد')
    get('.receive').innerHTML=rate(0)
    get('.now').innerHTML=rate(0)
    if(!ok)get('.times span:last-child').remove()
    get('.runs')?.remove()
    get('.sim-controls').innerHTML=action(t('New transfer','انتقال جدید'))+'<a class="button" href="'+root+'calculator/?mb='+size+'&amp;rate='+(elapsed&&sent?(sent/elapsed).toFixed(2):8)+'">'+t('Calculator','ماشین حساب')+'</a>'
    box.insertAdjacentHTML('beforeend',history())
    get('.primary').onclick=()=>{start();get('[aria-pressed=true]').focus({preventScroll:true})}
    get('.primary').focus({preventScroll:true})
   }
   draw()
   const timer=setInterval(update,400)
   pause.onclick=()=>{
    paused=!paused
    last=performance.now()
    pause.textContent=paused?t('Resume','ادامه'):t('Pause','توقف موقت')
    draw()
   }
   get('.cancel').onclick=()=>finish(false)
  }
  start()
 }
 if(tool==='architecture'){
 const options=providers.map(p=>'Telegram → '+p).concat('Google Drive → Telegram')
 set(select(t('Source → destination','مبدأ و مقصد'),options)+'<div class="route" dir="ltr"></div><p aria-live="polite"></p><small>Durable Objects · '+t('Coordinate jobs','هماهنگی کارها')+'　 D1 · '+t('Save progress','ثبت پیشرفت')+'</small>')
 const draw=()=>{
 const [a,b]=get('select').value.split(' → ')
 get('.route').innerHTML=[a,'Cloudflare Workers',b].map(x=>'<button>'+x+'</button>').join('<i></i>')
 box.querySelectorAll('.route button').forEach((el,i)=>el.onclick=()=>{
 get('p').textContent=[a==='Telegram'?t('Read authorized file parts through MTProto.','دریافت بخش‌های مجاز فایل با MTProto'):t('Read the selected Drive file.','خواندن فایل انتخابی درایو'),t('Route the transfer and coordinate provider requests.','هدایت انتقال و مدیریت درخواست‌های سرویس‌ها'),[t('Confirm resumable writes to the selected folder.','ثبت بارگذاری در پوشهٔ انتخابی'),t('Write to the connected Microsoft account.','ذخیره در حساب متصل مایکروسافت'),t('Create a temporary object for link delivery.','ایجاد شیء موقت برای تحویل لینک'),t('Confirm multipart upload and issue a link.','تأیید آپلود چندبخشی و صدور لینک'),t('Deliver to Saved Messages.','ارسال به پیام‌های ذخیره‌شده')][get('select').selectedIndex]][i]
 })
 get('.route button:last-child').click()
 };get('select').onchange=draw;draw()
 }
 if(tool==='calculator'){
 const field=(name,value)=>'<label>'+name+'<input type="text" dir="ltr" inputmode="decimal" maxlength="18" autocomplete="off" value="'+value+'"></label>'
 set('<div class="measure">'+field(t('File size','حجم فایل'),'4.2')+select(t('Size unit','واحد حجم'),['GB','MB','GiB','MiB'])+field(t('Speed','سرعت'),'8')+select(t('Speed unit','واحد سرعت'),['MB/s','MiB/s','Mbps'])+'</div><output aria-live="polite"></output>')
 const [sizeUnit,rateUnit]=box.querySelectorAll('select')
 const parseValue=field=>{
  const text=field.value.trim().replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
    .replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[٫,]/,'.')
  return /^(?:\d+\.?\d*|\.\d+)$/.test(text)?Number(text):NaN
 }
 const fmt=x=>x.toLocaleString(fa?'fa':'en',{maximumSignificantDigits:6})
 const time=x=>{
   const r=Math.ceil(x)
   const parts=[Math.floor(r/3600),Math.floor(r%3600/60),r%60]
   return parts.map((v,i)=>v?fmt(v)+t(['h','m','s'][i],[' ساعت',' دقیقه',' ثانیه'][i]):'').filter(Boolean).join(t(' ',' و '))
 }
 box.oninput=()=>{
   const [size,rate]=Array.from(box.querySelectorAll('input'),parseValue)
   const bytes=size*[1e9,1e6,2**30,2**20][sizeUnit.selectedIndex]
   const perSecond=rate*[1e6,2**20,125000][rateUnit.selectedIndex]
   const seconds=bytes/perSecond
   const result=get('output')
   if(!(size>0&&rate>0&&Number.isSafeInteger(Math.ceil(seconds*2)))){
     result.textContent=t('Enter positive numbers within range.','برای حجم و سرعت، عدد مثبت و معتبر وارد کنید.')
     return
   }
   const unit=rateUnit.value
   const stat=(v,u)=>'<bdi dir="ltr">'+fmt(v)+' '+u+'</bdi>'
   const rows=byRate=>[.5,1,2].map(f=>{
     const scale=byRate?1/f:f
     return '<div class="scenario">'+(byRate?stat(rate*f,unit):stat(size*f,sizeUnit.value))+'<strong>'+time(seconds*scale)+'</strong><progress max="2" value="'+scale+'"></progress></div>'
   }).join('')
   result.innerHTML='<div class="estimate">'+t('Estimated duration','زمان تخمینی')+'<h2>'+time(seconds)+'</h2>'+
     stat(rate,unit)+' = '+(unit==='Mbps'?stat(perSecond/1e6,'MB/s'):stat(perSecond*8/1e6,'Mbps'))+'</div><p>'+
     t('Assumes constant speed without setup delays. Mbps measures bits, MB/s measures bytes.','با فرض سرعت ثابت و بدون زمان آماده‌سازی. Mbps مگابیت بر ثانیه و MB/s مگابایت بر ثانیه است.')+
     '</p><h3>'+t('Same size','حجم ثابت')+' · '+stat(size,sizeUnit.value)+'</h3>'+rows(true)+
     '<h3>'+t('Same speed','سرعت ثابت')+' · '+stat(rate,unit)+'</h3>'+rows(false)
 }
 const query=new URLSearchParams(location.search)
 const mb=Number(query.get('mb')),mbps=Number(query.get('rate'))
 if(mb>0&&mb<=2000&&mbps>0&&mbps<1000){
  const inputs=box.querySelectorAll('input')
  inputs[0].value=mb
  inputs[1].value=mbps
  sizeUnit.value='MB'
 }
 box.oninput()
 }
 if(tool==='troubleshooting'){
 const choices=[
 ['Drive 404','Folder error?','خطای پوشه است؟','drive-404','failures'],
 ['OAuth','Is the link expired?','لینک منقضی شده؟','Request a new /connect link.','oauth'],
 ['Slow transfer','Is Telegram behind?','دریافت تلگرام کند است؟','progress','queue'],
 ['Upload failed','Is storage full?','فضا پر است؟','storage','failures'],
 ['Expired link','Was it an R2 link?','لینک R2 بود؟','r2','upload-am'],
 ['Duplicate','Is the old copy accessible?','نسخهٔ قبلی در دسترس است؟','duplicates','drive-404'],
 ['Quota','Multiple Drive accounts?','چند حساب درایو دارید؟','accounts','storage']]
 set(select(t('Problem','مشکل'),fa?['خطای ۴۰۴','مجوز گوگل','کندی انتقال','خطای آپلود','انقضای لینک','تکراری','سهمیه']:choices.map(c=>c[0]))+'<div></div>')
 const ask=()=>{
 const c=choices[get('select').selectedIndex]
 get('div').innerHTML='<p>'+t(c[1],c[2])+'</p>'+action(t('Yes','بله'))+action(t('No','خیر'))+'<output></output>'
 box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>get('output').innerHTML='<p>'+[
 [t('Check the selected parent and account.','پوشه و حساب انتخابی را بررسی کنید.'),t('Check resumable session status before restarting.','پیش از شروع دوباره، نشست بارگذاری را بررسی کنید.')],
 [t(c[3],'با /connect لینک تازه بگیرید.'),t('Compare OAuth callback addresses.','نشانی بازگشت را تطبیق دهید.')],
 [t('Wait for source progress and respect rate limits.','منتظر دریافت بمانید و محدودیت زمانی را رعایت کنید.'),t('Check destination backlog before adding jobs.','صف مقصد را بررسی کنید.')],
 [t('Free space or choose another destination.','فضا آزاد کنید یا مقصد دیگری برگزینید.'),t('Inspect the last failed stage in history.','مرحلهٔ ناموفق را در تاریخچه ببینید.')],
 [t('Request a fresh link if the object remains.','اگر فایل باقی است لینک تازه بگیرید.'),t('Check provider expiry before sharing again.','انقضا را در سرویس بررسی کنید.')],
 [t('Compare size and contents before continuing.','حجم و محتوا را مقایسه کنید.'),t('Verify access to the old folder.','دسترسی پوشه را بررسی کنید.')],
 [t('Review free space per account.','فضای هر حساب را بررسی کنید.'),t('Check the provider reset period.','زمان بازنشانی سهمیه را ببینید.')]
 ][get('select').selectedIndex][i]+'</p>'+guide(c[i+3].includes(' ')?'oauth':c[i+3]))
 };get('select').onchange=ask;ask()
 }
 if(tool==='integrations'){
 box.classList.add('cards')
 set([...providers,'MEGA Free'].map((v,i)=>'<article class="card reveal"><div class="bot">'+(i?['','☁','R2','↑','M'][i]:'<img src="/assets/images/drive.svg" width="35" alt="">')+' '+v+'</div><small>'+[t('Available','قابل استفاده'),t('Available','قابل استفاده'),t('Optional','اختیاری'),t('Available','قابل استفاده'),t('Native disabled · RC1','اتصال مستقیم غیرفعال')][i]+'</small><p>'+[
 t('Connect via Google OAuth. Send and restore accessible files within account quota.','اتصال با مجوز گوگل و ارسال و بازیابی فایل‌های مجاز تا سقف سهمیه.'),
 t('Connect your Microsoft account in setup. Check My files and free space.','حساب مایکروسافت را در راه‌اندازی متصل و فضای My files را بررسی کنید.'),
 t('Configure a bucket for temporary delivery. Check expiry before sharing.','برای تحویل موقت مخزن تنظیم کنید و زمان انقضا را ببینید.'),
 t('Configure a private API token. Managed and direct links follow different expiry policies.','توکن را در محیط خصوصی تنظیم کنید. انقضای لینک مستقیم و مدیریت‌شده متفاوت است.'),
 t('Legacy bridge only. Requires an online host and available quota.','فقط پل قدیمی با میزبان روشن و سهمیهٔ کافی.')][i]+'</p>'+guide(['google','onedrive','r2','upload-am','mega'][i])+'</article>').join(''))
 }
 if(tool==='changelog'){
 const labels=fa?['همه','قابلیت‌ها','عملکرد','رفع خطا','رابط','امنیت']:['All','Features','Performance','Fixes','Interface','Security']
 set(select(t('Filter','فیلتر'),labels)+'<div class="timeline"></div>')
 get('select').onchange=()=>{
 get('.timeline').innerHTML=['1.5.5 RC1','1.5.4 HF1','1.5.4'].map((v,i)=>{
 const entries=[[[2,'Optional parallel Upload.am parts','ارسال موازی اختیاری Upload.am'],[3,'Account-specific Drive folder setup under validation','آماده‌سازی پوشهٔ هر حساب در مرحلهٔ آزمایش'],[4,'Bilingual download page','صفحهٔ دانلود دوزبانه'],[5,'Explicit opt-in for legacy MEGA','فعال‌سازی صریح پل قدیمی MEGA']],[[2,'Experimental paired scheduling','زمان‌بندی آزمایشی دو قطعه'],[1,'Socket telemetry','آمار اتصال‌ها']],[[1,'OneDrive transfers','انتقال به وان‌درایو'],[2,'Turbo pipeline','پردازش هم‌پوشان توربو']]][i].filter(r=>!get('select').selectedIndex||r[0]===get('select').selectedIndex)
 return entries.length?'<article><h3 dir="ltr">v'+v+'</h3>'+entries.map(([j,a,b])=>'<p><small>'+labels[j]+'</small> · '+t(a,b)+'</p>').join('')+'</article>':''
 }).join('')
 };get('select').onchange()
 }
 if(tool==='data-flow')set('<div class="route" dir="ltr"><b>Telegram</b><i></i><b>Worker</b><i></i><b>Drive</b></div>'+[
 ['Source','مبدأ','The private bot receives your selection. MTProto reads authorized Telegram file parts.','ربات انتخاب شما را می‌گیرد و بخش‌های مجاز فایل با MTProto خوانده می‌شوند.'],
 ['State','وضعیت','D1 stores account bindings, job progress and history. This site saves tutorial progress and language and bookmarks in your browser.','ارتباط حساب، وضعیت کار و تاریخچه در D1 ثبت می‌شوند. زبان، نشان‌ها و پیشرفت آموزش در مرورگر شما می‌مانند.'],
 ['Destination','مقصد','Drive receives chunks through resumable uploads. Optional R2 delivery creates a temporary object. Check the link expiry and cleanup policy.','بخش‌ها با آپلود قابل ادامه به درایو می‌رسند. تحویل اختیاری R2 شیء موقت می‌سازد؛ انقضا و سیاست حذف را بررسی کنید.'],
 ['Access','دسترسی','Review OAuth permissions and revoke the app in Google Account security settings. Revocation does not delete uploaded files.','مجوز برنامه را در تنظیمات امنیت گوگل لغو کنید. لغو دسترسی فایل‌های پیشین را حذف نمی‌کند.']
 ].map(([a,b,c,d])=>'<details><summary>'+t(a,b)+'</summary><p>'+t(c,d)+'</p></details>').join('')+guide('permissions')+' · <a href="/privacy-policy/">Privacy Policy (EN)</a>')
}
if(location.pathname.includes('/tutorials/')&&q('main ol')){
 const steps=all('main ol:first-of-type > li'),key='steps:'+location.pathname,bar=document.createElement('div')
 bar.className='check';q('main ol').before(bar)
 const refresh=()=>{
 const n=steps.filter(s=>q('input',s).checked).length
 bar.innerHTML=t('Completed','انجام شده')+' <bdi dir="ltr">'+n.toLocaleString(fa?'fa':'en')+' / '+steps.length.toLocaleString(fa?'fa':'en')+'</bdi><progress value="'+n+'" max="'+steps.length+'"></progress>'
 save(key,steps.map(s=>+q('input',s).checked).join(''))
 }
 steps.forEach((s,i)=>{
 const l=document.createElement('label');l.className='tick';l.innerHTML='<input type="checkbox"> '+t('Done','انجام شد');s.append(l)
 q('input',l).checked=read(key)?.[i]==='1';q('input',l).onchange=refresh
 })
 refresh()
 const meter=document.createElement('progress');meter.setAttribute('aria-label',t('Reading progress','میزان مطالعه'));meter.className='read';document.body.append(meter)
 const scroll=()=>meter.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 addEventListener('scroll',scroll,{passive:true});scroll()
 if(fa)for(const s of steps){
 const controls=document.createElement('div')
 controls.className='step-tools'
 controls.append(q('.tick',s))
 s.append(controls)
 const cmd=s.textContent.match(/\/[a-z]+/)
 if(cmd&&navigator.clipboard){const b=document.createElement('button');b.innerHTML='کپی <bdi dir="ltr">'+cmd[0]+'</bdi>';b.onclick=async()=>{try{await navigator.clipboard.writeText(cmd[0]);b.textContent='کپی شد'}catch{b.textContent=cmd[0]}};controls.append(b)}
 }
}
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)document.addEventListener('pointermove',e=>{
 const card=e.target.closest('.card')
 if(!card||document.documentElement.classList.contains('paused'))return
 const rect=card.getBoundingClientRect()
 card.style.setProperty('--x',e.clientX-rect.left+'px');card.style.setProperty('--y',e.clientY-rect.top+'px')
})
})()
document.querySelectorAll('.shot').forEach(button=>button.onclick=()=>{
 const viewer=document.createElement('dialog')
 viewer.className='zoom'
 viewer.innerHTML='<button aria-label="Close">×</button>'
 viewer.append(button.querySelector('img').cloneNode())
 document.body.append(viewer)
 viewer.onclick=()=>viewer.close()
 viewer.onclose=()=>viewer.remove()
 viewer.showModal()
})
