/* ===== SITE SETTINGS =====
   Paste your links between the quotes after you set up Substack
   (substack.com → create a publication → Settings → Payments to turn on paid plans).
   Until a link is filled in, its button shows "Opening soon" instead of going nowhere. */
window.SITE = {
  finnhubKey: 'dcbfp31r01qu5jr5dp70dcbfp31r01qu5jr5dp7g',
  refreshSeconds: 60, // how often live prices refresh while a page is open   // free key from finnhub.io: powers live prices and the Stock research page
  freeSignup: '',   // e.g. 'https://maxnelson.substack.com/subscribe'
  proMonthly: '',   // e.g. 'https://maxnelson.substack.com/subscribe?plan=monthly'
  proAnnual: '',    // e.g. 'https://maxnelson.substack.com/subscribe?plan=annual'
  // Pro tools access code, stored as a SHA-256 fingerprint of the code in CAPITALS.
  // Current code: FOUNDER2026. To change it, ask Claude or run in a browser console:
  // crypto.subtle.digest('SHA-256',new TextEncoder().encode('NEWCODE')).then(b=>console.log([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')))
  proCodeHash: '67a9464364c6f818e5ee997ee0a2b4ce41132639b4498d2a8ceedf70b0d90834'
};
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-link]').forEach(a => {
    const url = (window.SITE || {})[a.dataset.link];
    if (url) { a.href = url; a.rel = 'noopener'; }
    else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('soon'); a.textContent = 'Opening soon'; }
  });
});
