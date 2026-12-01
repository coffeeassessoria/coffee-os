// Coffee OS: revelar ao rolar à prova de falha + barra fixa no celular. Propriedade da Coffee Assessoria.
// A página nasce visível. Só esconde se o navegador consegue animar, e duas redes mostram tudo de qualquer jeito.
(() => {
  const mostrarTudo = () => document.querySelectorAll('.revela').forEach((e) => e.classList.add('visivel'))
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('anima')
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -10% 0px' })
    document.querySelectorAll('.revela').forEach((e) => io.observe(e))
    setTimeout(() => document.querySelectorAll('.revela').forEach((e) => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('visivel') }), 2500)
    setTimeout(mostrarTudo, 5000)
    document.addEventListener('visibilitychange', () => { if (document.hidden) mostrarTudo() })
  }
  const principal = document.querySelector('.hero [data-principal]'); const barra = document.querySelector('.barra-fixa')
  if (principal && barra && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { barra.hidden = e.intersectionRatio === 1 || innerWidth > 900 }, { threshold: 1 }).observe(principal)
  }
})()
