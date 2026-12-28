const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
const expanded = () => menu.getAttribute('aria-expanded') === 'true'
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  menu.querySelector('path').setAttribute('d', open ? 'M4 4l16 16M4 20 20 4' : 'M3 6h18M3 12h18M3 18h18')
}
menu.classList.add('ready')
menu.onclick = () => toggleMenu(!expanded())
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded()) {
    toggleMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !event.target.closest('nav summary')) toggleMenu(false)
})
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false)
})
const hero = document.querySelector('.hero')
if (hero || document.querySelector('.learn')) {
  const root = document.documentElement
  const motion = document.querySelector('.motion')
  motion.hidden = false
  function setPaused(paused) {
    root.classList.toggle('paused', paused)
    motion.setAttribute('aria-label', root.lang==='fa' ? (paused ? 'ادامهٔ حرکت' : 'توقف حرکت') : paused ? 'Resume animations' : 'Pause animations')
    motion.querySelector('path').setAttribute('d', paused ? 'M7 4v16l12-8z' : 'M8 5v14m8-14v14')
  }
  try { setPaused(sessionStorage.getItem('paused') === 'true') } catch {}
  motion.onclick = () => {
    setPaused(!root.classList.contains('paused'))
    try { sessionStorage.setItem('paused', root.classList.contains('paused')) } catch {}
  }
  if (hero) {
    const stars = document.querySelector('.stars')
    const count = innerWidth < 600 ? 22 : 76
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('i')
      dot.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--s:${1+Math.random()*2}px;--delay:-${Math.random()*10}s`
      stars.append(dot)
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => root.classList.toggle('away', !entry.isIntersecting)).observe(hero)
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('enter')
        entry.target.addEventListener('animationend', () => entry.target.classList.remove('enter'), { once:true })
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
  }
}

// Keep direct links and browser history in sync with the component guide.
function showComponent() {
  const item = document.getElementById(location.hash.slice(1))
  if (item?.matches('.stack details')) item.open = true
}
showComponent()
window.addEventListener('hashchange', showComponent)
document.querySelectorAll('.part').forEach(link => {
  link.addEventListener('click', () => {
    const item = document.getElementById(link.hash.slice(1))
    item.open = true
    item.querySelector('summary').focus({ preventScroll: true })
  })
})
