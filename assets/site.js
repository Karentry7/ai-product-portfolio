'use strict';
if (document.body.classList.contains('home')) {
  const nav = [...document.querySelectorAll('[data-nav]')];
  const regions = ['product','atlas','about'].map(id=>document.getElementById(id));
  function activeSection() {
    const marker = Math.min(260,innerHeight*.4);
    let id = 'home';
    for (const section of regions) if (section.getBoundingClientRect().top <= marker) id=section.id;
    if (window.scrollY+innerHeight >= document.documentElement.scrollHeight-5) id='about';
    for (const a of nav) {
      if (a.dataset.nav===id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll',activeSection,{passive:true});
  addEventListener('resize',activeSection);
  activeSection();
}
