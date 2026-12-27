(()=>{
const fa=document.documentElement.lang==='fa',t=(en,ir)=>fa?ir:en,root=fa?'/fa/':'/',q=(s,e=document)=>e.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const read=k=>{try{return localStorage.getItem(k)}catch{}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
if(location.pathname==='/'&&read('locale')==='fa'&&!location.hash)location.replace('/fa/')
q('.lang').onclick=()=>save('locale',fa?'en':'fa')
const routes=JSON.parse(q('#routes').textContent)
const dialog=document.createElement('dialog')
dialog.innerHTML='<button>×</button><input type="search" placeholder="'+t('Search pages…','جست‌وجوی صفحات…')+'"><div></div>'
document.body.append(dialog)
const input=q('input',dialog)
input.oninput=()=>{
 const items=Object.entries(routes).filter(([k,v])=>(v+' '+k).toLowerCase().includes(input.value.trim().toLowerCase()))
 q('div',dialog).innerHTML=items.map(([k,v])=>'<a href="'+k+'">'+v+'</a>').join('')||t('No results','نتیجه‌ای پیدا نشد')
}
q('button',dialog).onclick=()=>dialog.close()
q('.quick').onclick=()=>{dialog.showModal();input.oninput();input.focus()}
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q('.quick').click()}
 if(e.key==='Enter'&&e.target===input)q('a',dialog)?.click()
 if(e.key==='Escape')all('nav details').forEach(d=>d.open=false)
})
document.addEventListener('click',e=>all('nav details').forEach(d=>{if(!d.contains(e.target))d.open=false}))
if(q('#findFa'))q('#findFa').oninput=e=>all('.studio .card').forEach(a=>a.hidden=!(a.textContent+a.pathname).includes(e.target.value.trim()))
const guide=k=>'<a class="guide" href="'+root+'tutorials/'+k+'/">'+routes[root+'tutorials/'+k+'/']+' ↗</a>'
const providers=['Google Drive','OneDrive','Cloudflare R2','Upload.am']
const select=(name,list)=>'<label>'+name+'<select>'+list.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'
const action=s=>'<button class="button primary">'+s+'</button>'
for(const box of all('.lab')){
 const set=s=>box.innerHTML=s,get=s=>q(s,box),tool=box.dataset.tool
 if(tool==='demo'){
 const files=['Aurora.mp4 · 96 MB','Atlas.zip · 48 MB'],accounts=[t('Personal','شخصی'),t('Work','کاری')]
 const start=()=>{
 set('<div class="bot"><img width="38" src="/assets/images/logo.svg" alt=""> GDrive Downloader <small>DEMO</small></div><p>'+t('Simulated transfer. No file leaves this browser.','شبیه‌سازی محلی است. فایلی ارسال نمی‌شود.')+'</p>'+select(t('Sample file','فایل نمونه'),files)+select(t('Destination','مقصد'),providers)+select(t('Drive account','حساب گوگل'),accounts)+action(t('Send sample','ارسال نمونه')))
 const [file,to,account]=box.querySelectorAll('select')
 to.onchange=()=>account.parentNode.hidden=!!to.selectedIndex
 get('button').onclick=()=>{
 const name=file.value,dest=to.value+(to.selectedIndex?'':' · '+account.value),size=file.selectedIndex?48:96
 set('<div class="bot">DEMO · '+name+'</div><p>Telegram → '+dest+'</p><output></output>'+action(t('Cancel transfer','لغو انتقال')))
 let tick=0,done=0,peak=0
 const finish=ok=>{clearInterval(timer);set('<div class="bot">DEMO · '+(ok?t('Transfer complete','انتقال کامل شد'):t('Cancelled','لغو شد'))+'</div><p>'+name+' → '+dest+'</p>'+action(t('Try again','تکرار')));get('button').onclick=start}
 const timer=setInterval(()=>{
 tick++;const speed=8+Math.sin(tick)*2;peak=Math.max(peak,speed);done=Math.min(size,done+speed/4)
 const pct=Math.floor(done/size*100)
 get('output').innerHTML=t('Overall','پیشرفت کل')+' · '+pct+'%<progress max="100" value="'+pct+'"></progress><p>Telegram · '+Math.min(100,pct+9)+'%<br>'+dest+' · '+pct+'%</p>'+t('Speed / Average / Peak','سرعت / میانگین / اوج')+'<br><bdi>'+[speed,done*4/tick,peak].map(v=>v.toFixed(1)).join(' / ')+' MB/s</bdi><p>'+t('Remaining','باقی‌مانده')+' · '+Math.ceil((size-done)/speed)+' s</p>'
 if(done===size)finish(true)
 },250)
 get('button').onclick=()=>finish(false)
 }
 };start()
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
 set('<label>'+t('File size','حجم فایل')+'<input type="number" min="0" step="any" value="4.2"></label>'+select(t('Unit','واحد'),['GB','MB','GiB','MiB'])+'<label>'+t('Speed','سرعت')+' (MB/s)<input type="number" min="0" step="any" value="8"></label><output></output>')
 box.oninput=()=>{
 const [v,s]=[...box.querySelectorAll('input')].map(i=>+i.value)
 const n=v*[1000,1,1073.741824,1.048576][get('select').selectedIndex]/s
 const time=x=>{let r=Math.ceil(x);return Math.floor(r/3600)+'h '+Math.floor(r%3600/60)+'m '+r%60+'s'}
 get('output').innerHTML=v>0&&s>0&&Number.isSafeInteger(Math.ceil(n*2))?'<h2 dir="ltr">'+time(n)+'</h2>'+t('Estimated at constant speed, excluding setup.','تخمین با سرعت ثابت و بدون زمان آماده‌سازی.')+[.5,1,2].map(f=>'<p dir="ltr">'+(v*f).toFixed(2)+' '+get('select').value+' · '+(s*f).toFixed(2)+' MB/s</p><div>'+t('At original size','با حجم اصلی')+' · '+time(n/f)+'<progress max="2" value="'+1/f+'"></progress>'+t('At original speed','با سرعت اصلی')+' · '+time(n*f)+'<progress max="2" value="'+f+'"></progress></div>').join(''):t('Enter positive values within range.','مقدار مثبت و معتبر وارد کنید.')
 };box.oninput()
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
 ['State','وضعیت','D1 stores account bindings, job progress and history. This site saves tutorial progress and language in your browser.','ارتباط حساب، وضعیت کار و تاریخچه در D1 ثبت می‌شوند. زبان و پیشرفت آموزش در مرورگر شما می‌مانند.'],
 ['Destination','مقصد','Drive receives chunks through resumable uploads. Optional R2 delivery creates a temporary object. Check the link expiry and cleanup policy.','بخش‌ها با آپلود قابل ادامه به درایو می‌رسند. تحویل اختیاری R2 شیء موقت می‌سازد؛ انقضا و سیاست حذف را بررسی کنید.'],
 ['Access','دسترسی','Review OAuth permissions and revoke the app in Google Account security settings. Revocation does not delete uploaded files.','مجوز برنامه را در تنظیمات امنیت گوگل لغو کنید. لغو دسترسی فایل‌های پیشین را حذف نمی‌کند.']
 ].map(([a,b,c,d])=>'<details><summary>'+t(a,b)+'</summary><p>'+t(c,d)+'</p></details>').join('')+guide('permissions')+' · <a href="/privacy-policy/">Privacy Policy (EN)</a>')
}
if(location.pathname.includes('/tutorials/')&&q('main ol')){
 const steps=all('main ol:first-of-type > li'),key='steps:'+location.pathname,bar=document.createElement('div')
 bar.className='check';q('main ol').before(bar)
 const refresh=()=>{
 const n=steps.filter(s=>q('input',s).checked).length
 bar.innerHTML=t('Completed','انجام شده')+' '+n+' / '+steps.length+'<progress value="'+n+'" max="'+steps.length+'"></progress>'
 save(key,steps.map(s=>+q('input',s).checked).join(''))
 }
 steps.forEach((s,i)=>{
 const l=document.createElement('label');l.className='tick';l.innerHTML='<input type="checkbox"> '+t('Done','انجام شد');s.append(l)
 q('input',l).checked=read(key)?.[i]==='1';q('input',l).onchange=refresh
 })
 refresh()
 const meter=document.createElement('progress');meter.className='read';document.body.append(meter)
 const scroll=()=>meter.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 addEventListener('scroll',scroll,{passive:true});scroll()
 if(fa)for(const s of steps){
 const cmd=s.textContent.match(/\/[a-z]+/)
 if(cmd&&navigator.clipboard){const b=document.createElement('button');b.textContent='کپی '+cmd[0];b.onclick=async()=>{try{await navigator.clipboard.writeText(cmd[0]);b.textContent='کپی شد'}catch{b.textContent=cmd[0]}};s.append(b)}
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
