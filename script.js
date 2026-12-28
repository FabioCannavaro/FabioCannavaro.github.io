// Leave figure links usable even without dialog support.
const dialog = document.querySelector('dialog')
const viewer = dialog.querySelector('.viewer')
const image = viewer.querySelector('img')
const scale = document.querySelector('#scale')

function resizeFigure(large) {
  viewer.classList.toggle('large', large)
  scale.textContent = large ? '원래 크기 −' : '확대 +'
  viewer.scrollTo(0, 0)
}
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('a.zoom').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      event.preventDefault()
      image.src = link.href
      image.alt = link.querySelector('img').alt
      dialog.showModal()
      resizeFigure(false)
    })
  })
  scale.addEventListener('click', () => resizeFigure(!viewer.classList.contains('large')))
  document.querySelector('#close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
}

// Mark the section currently under the masthead, including the short footer.
const menu = [...document.querySelectorAll('nav a')]
const sections = menu.map(link => document.querySelector(link.hash))
function indicateSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  let active = -1
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= 102 || bottom) active = index
  })
  menu.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', indicateSection, {passive: true})
window.addEventListener('resize', indicateSection)
window.addEventListener('load', indicateSection)
document.addEventListener('toggle', indicateSection, true)
