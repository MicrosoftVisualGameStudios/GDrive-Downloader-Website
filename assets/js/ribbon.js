(() => {
  const fa = document.documentElement.lang === 'fa'
  const t = (en,ir) => fa ? ir : en
  const base = fa ? '/fa/' : '/'
  const path = location.pathname
  const $ = (sel,scope=document) => scope.querySelector(sel)
  const all = (sel,scope=document) => Array.from(scope.querySelectorAll(sel))
  const routes = JSON.parse($('#routes').textContent)
  const lessons = Object.keys(routes).filter(url => url.startsWith(base+'tutorials/') && url!==base+'tutorials/')
  const number = n => n.toLocaleString(fa?'fa':'en')
  const normalize = value => value.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک')
    .replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\u064b-\u065f\u200c\s]/g,'')
  const read = k => {try{return localStorage.getItem(k)}catch{return null}}
  const write = (k,v) => {try{localStorage.setItem(k,v);return true}catch{return false}}
  const bookmark = url => 'saved:'+url.replace(/^\/fa\//,'/')
  const progress = url => read('steps:'+url)||''
  const lastKey = 'last-guide:'+base
  const saved = url => read(bookmark(url))==='1'
  const activeIcon = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>'
  const shareIcon = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 15l6-6M7 10 4 13a5 5 0 0 0 7 7l3-3M17 14l3-3a5 5 0 0 0-7-7l-3 3"/></svg>'
  function shareButton(el){
    const label=t('Copy link','کپی پیوند')
    const reset=()=>{el.innerHTML=shareIcon+label}
    reset()
    el.onclick=async()=>{
      try{await navigator.clipboard.writeText(location.href);el.textContent=t('Copied','کپی شد')}
      catch{el.textContent=t('Copy the address from your browser','نشانی را از نوار مرورگر کپی کنید')}
      setTimeout(reset,2400)
    }
  }
  const panels=all('#nav details')
  function closeOutside(target){
    for(const item of panels)if(!item.contains(target))item.open=false
  }
  for(const type of ['click','focusin'])document.addEventListener(type,e=>closeOutside(e.target))
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')for(const item of panels)if(item.open){
      item.open=false
      if(getComputedStyle($('#nav')).display!=='none')$('summary',item).focus()
    }
  })
  // Each result is a link. Up and Down move between links, Tab still works.
  const dialog=document.createElement('dialog')
  dialog.className='palette'
  const hint=t('Search tools, guides or commands','جست‌وجوی ابزار، آموزش یا دستور')
  dialog.setAttribute('aria-label',hint)
  dialog.innerHTML='<div class="query">'+$('.quick').innerHTML+'<input type="search" autocomplete="off" aria-label="'+hint+'" placeholder="'+hint+'"><button aria-label="'+t('Close','بستن')+'">×</button></div><small role="status"></small><div class="matches"></div>'
  document.body.append(dialog)
  const input=$('input',dialog)
  const keywords={google:'/connect oauth google drive',telegram:'/newbot mtproto',restore:'/restore saved messages',storage:'/storage quota',mega:'/restoremega',accounts:'/account',intro:'/start',progress:'eta speed', 'upload-am':'/settings upload.am',calculator:'gb mib mbps',compare:'google drive onedrive upload.am r2', 'drive-404':'404'}
  const matches=(url,query,more='')=>normalize([routes[url],url,keywords[url.split('/').at(-2)]||'',more].join(' ')).includes(normalize(query))
  input.oninput=()=>{
    const urls=Object.keys(routes).filter(u=>matches(u,input.value))
    const rank=u=>saved(u)?0:lessons.includes(u)?2:1
    urls.sort((a,b)=>rank(a)-rank(b))
    $('small',dialog).textContent=urls.length?number(urls.length)+t(' results · ↑ ↓ to navigate',' نتیجه · جابه‌جایی با ↑ ↓'):t('No results. Try a provider name.','نتیجه‌ای پیدا نشد. نام سرویس را امتحان کنید.')
    $('.matches',dialog).replaceChildren(...urls.map(url=>{
      const a=document.createElement('a'),label=document.createElement('small')
      a.href=url;a.textContent=routes[url]
      label.textContent=saved(url)?t('Saved','نشان‌شده'):lessons.includes(url)?t('Guide','آموزش'):t('→','←')
      a.append(label)
      return a
    }))
  }
  $('button',dialog).onclick=()=>dialog.close()
  $('.quick').onclick=()=>{dialog.showModal();input.oninput();input.focus();input.select()}
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){e.preventDefault();if(!document.querySelector('dialog[open]'))$('.quick').click()}
    if(!dialog.open)return
    const links=all('a',dialog)
    if(e.key==='Enter'&&e.target===input)links[0]?.click()
    if(['ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault()
      const items=[input,...links]
      items[(items.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)+items.length)%items.length].focus()
    }
  })
  const lessonbar=$('#lessonbar')
  if(lessonbar){
    write(lastKey,path)
    lessonbar.className='toolshelf'
    lessonbar.innerHTML='<button class="bookmark"></button><button class="share"></button><a href="'+base+'tutorials/">'+t('My guides','آموزش‌های من')+'</a>'
    const btn=$('.bookmark')
    const paint=()=>{
      btn.setAttribute('aria-pressed',String(saved(path)))
      btn.innerHTML=activeIcon+(saved(path)?t('Saved','نشان‌شده'):t('Save guide','نشان کردن'))
    }
    btn.onclick=()=>{
      if(write(bookmark(path),saved(path)?'0':'1'))paint()
      else btn.textContent=t('Storage unavailable','ذخیره‌سازی در دسترس نیست')
    }
    paint()
    shareButton($('.share'))
    const size=document.createElement('button')
    size.className='reading-size'
    size.textContent=t('Large text','متن درشت')
    lessonbar.append(size)
    function setSize(large){
      document.body.classList.toggle('large-copy',large)
      size.setAttribute('aria-pressed',String(large))
    }
    setSize(read('large-text')==='1')
    size.onclick=()=>{
      const large=!document.body.classList.contains('large-copy')
      setSize(large)
      write('large-text',large?'1':'0')
    }
    if(location.hash==='#continue'){
      const steps=all('main ol li')
      const next=steps.find(li=>!$('input',li)?.checked)
      if(next)next.scrollIntoView({block:'center'})
    }
  }
  const shelf=$('#shelf')
  if(shelf){
    const render=()=>{
      const last=read(lastKey),savedUrls=lessons.filter(saved)
      const completed=lessons.filter(u=>/^1+$/.test(progress(u))).length
      const resume=lessons.includes(last)?last:base+'tutorials/intro/'
      const counter=number(completed)+' / '+number(lessons.length)
      shelf.innerHTML='<div class="shelf-row"><div><small>'+t('Completed guides','آموزش‌های کامل‌شده')+'</small><strong dir="ltr">'+counter+'</strong></div><a href="'+resume+(progress(resume).includes('0')?'#continue':'')+'"><small>'+(resume===last?t('Continue reading','ادامهٔ مطالعه'):t('Start here','از اینجا شروع کنید'))+'</small>'+routes[resume]+' '+t('→','←')+'</a><button aria-expanded="false">'+activeIcon+t('Saved','نشان‌ها')+' · '+number(savedUrls.length)+'</button></div><div class="saved-links" hidden></div>'
      const panel=$('.saved-links')
      panel.innerHTML=savedUrls.map(url=>'<a href="'+url+'">'+routes[url]+' '+t('→','←')+'</a>').join('')||t('Choose “Save guide” in any lesson to keep it here.','برای افزودن آموزش به این بخش، در صفحهٔ آن «نشان کردن» را بزنید.')
      $('button',shelf).onclick=e=>{
        panel.hidden=!panel.hidden
        e.currentTarget.setAttribute('aria-expanded',String(!panel.hidden))
      }
      all('main a.card').forEach(a=>{
        $('.mark',a)?.remove()
        const bits=progress(a.pathname)
        if(!saved(a.pathname)&&!bits.includes('1'))return
        const mark=document.createElement('div');mark.className='mark'
        mark.textContent=[saved(a.pathname)?t('Saved','نشان‌شده'):'',bits.includes('1')?number(Math.round(100*bits.split('1').slice(1).length/bits.length))+'%':''].filter(Boolean).join(' · ')
        a.append(mark)
      })
    }
    render()
    window.addEventListener('pageshow',render)
    window.addEventListener('storage',render)
    if(fa){
      const find=$('#findFa'),status=document.createElement('div')
      status.setAttribute('role','status');find.after(status)
      find.oninput=()=>{
        let count=0
        all('.studio .card').forEach(a=>{a.hidden=!matches(a.pathname,find.value,a.textContent);if(!a.hidden)count++})
        all('.studio section').forEach(sec=>sec.hidden=!$('.card:not([hidden])',sec))
        status.textContent=find.value?number(count)+' آموزش پیدا شد':''
      }
      find.oninput()
    }
  }
  const chooser=$('#chooser')
  if(!chooser)return
  const goals=[['all','All routes','همهٔ مسیرها'],['save','Store a file','ذخیرهٔ فایل'],['link','Create a link','ساخت لینک'],['restore','Restore to Telegram','بازگشت به تلگرام']]
  const options=[
    ['Google Drive','google','save restore','GD',t('Authorize Google and check the selected folder.','حساب گوگل را مجاز و پوشهٔ انتخابی را بررسی کنید.'),t('Save to a personal Drive or restore an accessible file to Saved Messages.','فایل را در درایو شخصی ذخیره کنید یا نسخهٔ در دسترس را به پیام‌های ذخیره‌شده برگردانید.'),t('Check space on the selected account.','فضای خالی همان حساب را بررسی کنید.')],
    ['OneDrive','onedrive','save','OD',t('Connect a Microsoft account in setup.','در راه‌اندازی، حساب مایکروسافت را وصل کنید.'),t('Look for the uploaded copy at the top of My files.','نسخهٔ بارگذاری‌شده را در سطح اول My files پیدا کنید.'),t('Verify available space in OneDrive.','فضای خالی وان‌درایو را ببینید.')],
    ['Cloudflare R2','r2','link','R2',t('Ask the operator to configure a bucket.','مدیر باید مخزن را پیکربندی کند.'),t('Deliver a temporary link to a stored object.','یک لینک موقت برای دریافت فایل تحویل بگیرید.'),t('Check expiry and operator cleanup policy.','زمان انقضا و سیاست حذف را بررسی کنید.')],
    ['Upload.am','upload-am','link','UA',t('Configure an API token privately.','توکن API را در محیط خصوصی وارد کنید.'),t('Choose a managed link or provider URL in /settings.','در ‎/settings لینک مدیریت‌شده یا مستقیم را انتخاب کنید.'),t('Expiry and access depend on the link type and account plan.','انقضا و دسترسی به نوع لینک و طرح حساب بستگی دارد.')]
  ]
  const fromQuery=()=>new URLSearchParams(location.search).get('goal')
  const draw=()=>{
    const key=goals.some(g=>g[0]===fromQuery())?fromQuery():'all'
    all('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.goal===key)))
    const rows=options.filter(o=>key==='all'||o[2].split(' ').includes(key))
    $('#matches').textContent=number(rows.length)+t(' matching destinations',' مقصد پیشنهادی')
    $('.compare-grid').innerHTML=rows.map(([name,slug,modes,id,setup,outcome,note])=>{
      const lesson=key==='restore'?'restore':slug
      return '<article><h2 dir="ltr"><b class="planner-icon">'+id+'</b>'+name+'</h2><dl>'+[t('Setup','راه‌اندازی'),t('Delivery','تحویل'),t('Check first','پیش از شروع')].map((v,i)=>'<dt>'+v+'</dt><dd>'+[setup,outcome,note][i]+'</dd>').join('')+'</dl><div><a href="'+base+'tutorials/'+lesson+'/">'+t('Read guide','آموزش')+' '+t('→','←')+'</a>'+(key==='restore'?'':'<a href="'+base+'demo/?to='+encodeURIComponent(name)+'">'+t('Simulate','شبیه‌سازی')+' ▷</a>')+'</div></article>'
    }).join('')
    $('.lang').search=location.search
  }
  chooser.innerHTML='<div class="filters">'+goals.map(([key,en,ir])=>'<button data-goal="'+key+'">'+t(en,ir)+'</button>').join('')+'</div><div class="toolshelf"><small id="matches" role="status"></small><button class="share"></button></div><div class="compare-grid"></div><p>'+t('Only configured routes are available in the bot. Native MEGA Free is disabled in RC1.','در ربات فقط مسیرهای تنظیم‌شده در دسترس‌اند. اتصال مستقیم MEGA Free در RC1 غیرفعال است.')+'</p>'
  all('.filters button').forEach(btn=>btn.onclick=()=>{history.replaceState(null,'','?goal='+btn.dataset.goal);draw()})
  shareButton($('.share'));draw()
})()
