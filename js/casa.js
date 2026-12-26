import './calma.js';
// O desenho da casa acende o andar que está na tela.
const z = [...document.querySelectorAll('.a-mapa [data-z]')], a = [...document.querySelectorAll('.a-andares [data-z]')];
if (a.length) { const v = () => { const m = innerHeight * .55, at = a.filter(e => e.getBoundingClientRect().top < m).at(-1) || a[0]; z.forEach(e => e.classList.toggle('on', e.dataset.z === at.dataset.z)); }; v(); addEventListener('scroll', v, { passive: true }); }
