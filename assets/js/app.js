(() => {
  const root = document.documentElement;
  const langBtn = document.querySelector('#lang');
  const themeBtn = document.querySelector('#theme');
  const translated = [...document.querySelectorAll('[data-en]')];
  translated.forEach(el => {el.dataset.fr = el.textContent});
  const read = (key, fallback) => {try{return localStorage.getItem(key) || fallback}catch{return fallback}};
  const save = (key, value) => {try{localStorage.setItem(key,value)}catch{}};
  function language(value){
    const lang = value === 'en' ? 'en' : 'fr';
    root.lang = lang;
    translated.forEach(el => {el.textContent = el.dataset[lang]});
    langBtn.textContent = lang==='fr'?'EN':'FR';
    langBtn.setAttribute('aria-label',lang==='fr'?'Afficher en anglais':'Show in French');
    save('afiss-lang',lang);
  }
  function theme(value){
    const t = value === 'light'?'light':'dark';
    root.dataset.theme=t;
    themeBtn.textContent=t==='dark'?'☀':'☾';
    save('afiss-theme',t);
  }
  language(read('afiss-lang','fr'));
  theme(read('afiss-theme','dark'));
  langBtn.addEventListener('click',()=>language(root.lang==='fr'?'en':'fr'));
  themeBtn.addEventListener('click',()=>theme(root.dataset.theme==='dark'?'light':'dark'));
  const filters=[...document.querySelectorAll('[data-filter]')];
  const cards=[...document.querySelectorAll('[data-category]')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const choice=btn.dataset.filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    cards.forEach(card=>{card.hidden=choice!=='all'&&card.dataset.category!==choice});
  }));
})();

(() => {
  function showWhenLoaded(img, onload) {
    if (img.complete && img.naturalWidth) onload();
    else img.addEventListener('load', onload, {once:true});
  }
  document.querySelectorAll('[data-optional-image]').forEach(img => {
    showWhenLoaded(img, () => {img.hidden=false});
  });
  const gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;
  gallery.querySelectorAll('[data-gallery-item]').forEach(card => {
    const img = card.querySelector('img');
    // Keep unavailable local screenshots hidden rather than show broken previews.
    img.loading='eager';
    showWhenLoaded(img, () => {card.hidden=false; gallery.hidden=false; document.querySelectorAll("[data-evidence-ref]").forEach(ref => {if (ref.querySelector("a").hash === "#"+card.id) ref.hidden=false})});
  });
  const dialog = document.querySelector('#gallery-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const full = document.querySelector('#gallery-image');
  const caption = document.querySelector('#gallery-caption');
  gallery.querySelectorAll('.evidence-link').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    full.src = link.href;
    const label = link.closest('figure').querySelector('h3').textContent;
    full.alt = label; caption.textContent = label;
    dialog.showModal();
  }));
  document.querySelector('#gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {if(e.target === dialog) dialog.close()});
})();

// An optional document is displayed only when the reviewed PDF is present.
(() => {
  document.querySelectorAll('[data-optional-document]').forEach(item => {
    const link = item.querySelector('a');
    fetch(link.href, {method: 'HEAD'}).then(response => {
      if (response.ok && /application\/pdf/i.test(response.headers.get('content-type') || '')) item.hidden = false;
    }).catch(() => {});
  });
})();
