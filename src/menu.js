// Closes the Projects dropdown on Escape or a click elsewhere.
const menu = document.querySelector('.menu')
document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false })
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !menu.open) return
  menu.open = false
  menu.querySelector('summary').focus()
})
