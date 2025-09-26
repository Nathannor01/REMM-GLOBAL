document.addEventListener('DOMContentLoaded', () => {
  // year
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

  // mobile nav toggle
  document.querySelector('.nav-toggle')?.addEventListener('click', () => {
    const nav = document.querySelector('.main-nav');
    nav.style.display = nav.style.display === 'block' ? '' : 'block';
  });

  // simple FX loader using exchangerate.host
  (async function loadRates(){
    const pairs = [{k:'USD', id:'rate-usd'},{k:'EUR', id:'rate-eur'},{k:'GBP', id:'rate-gbp'}];
    for(const p of pairs){
      try {
        const res = await fetch(`https://api.exchangerate.host/convert?from=${p.k}&to=NGN`);
        const j = await res.json();
        document.getElementById(p.id).textContent = j.result ? Number(j.result).toLocaleString() + ' NGN' : '—';
      } catch(e){ document.getElementById(p.id).textContent = '—'; }
    }
  })();

  // FAQ toggles
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = btn.nextElementSibling;
      if (!a) return;
      a.style.display = a.style.display === 'block' ? 'none' : 'block';
    });
  });

  // quick search demo
  document.getElementById('searchBtn')?.addEventListener('click', async () => {
    const q = document.getElementById('qText').value.trim();
    if (!q) { alert('Type something like: PayPal 100 USD to NGN'); return; }
    const m = q.match(/([0-9]+(?:\.[0-9]+)?)\s*(USD|EUR|GBP|NGN)/i);
    const currency = (m && m[2]) ? m[2].toUpperCase() : 'USD';
    const amount = (m && m[1]) ? Number(m[1]) : 100;
    try {
      const res = await fetch(`https://api.exchangerate.host/convert?from=${currency}&to=NGN&amount=${amount}`);
      const json = await res.json();
      if(json && json.result) alert(`${amount} ${currency} ≈ ${Number(json.result).toLocaleString()} NGN`);
      else alert('Rate not available.');
    } catch(e){ alert('Failed to fetch rate.'); }
  });
});