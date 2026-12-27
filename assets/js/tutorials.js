// Filter the static links locally. Categories stay usable without scripting.
const finder = document.querySelector('.finder')
if (finder) {
  finder.hidden = false
  const input = finder.querySelector('input')
  const clear = finder.querySelector('button')
  const topics = [...document.querySelectorAll('.topic')]
  const entries = topics.flatMap(topic => [...topic.querySelectorAll('.lesson')].map(card => ({
    card, text: [topic.querySelector('h2').textContent, card.innerText, card.dataset.terms].join(' ').toLowerCase()
  })))
  function filterLessons() {
    const q = input.value.trim().toLowerCase()
    const words = q.split(/\s+/)
    let count = 0
    for (const {card, text} of entries) {
      card.hidden = !words.every(word => text.includes(word))
      if (!card.hidden) count++
    }
    for (const topic of topics) {
      topic.hidden = !topic.querySelector('.lesson:not([hidden])')
      document.querySelector('.categories a[href="#' + topic.id + '"]').hidden = topic.hidden
    }
    clear.hidden = !q
    document.querySelector('#results').textContent = !q ? '' : count ?
      count + (count === 1 ? ' tutorial found' : ' tutorials found') : 'No matches. Try a provider name or a shorter phrase.'
  }
  input.addEventListener('input', filterLessons)
  clear.onclick = () => {
    input.value = ''
    filterLessons()
    input.focus()
  }
  window.addEventListener('pageshow', filterLessons)
}
for (const box of document.querySelectorAll('.snippet')) {
  const copy = box.querySelector('button')
  if (!navigator.clipboard) continue
  copy.hidden = false
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector('code').textContent)
      copy.textContent = 'Copied'
    } catch {
      copy.textContent = 'Select text to copy'
    }
    setTimeout(() => { copy.textContent = 'Copy' }, 2500)
  }
}
