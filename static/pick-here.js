// Piquear una prenda dentro del contenedor abierto: reconoce el código y pide confirmación.
(() => {
  const form = document.getElementById('pick-here-form');
  if (!form) return;
  const input = document.getElementById('pick-here-code');
  const qty = document.getElementById('pick-here-qty');
  const hidden = document.getElementById('pick-here-product');
  const button = document.getElementById('pick-here-button');
  const feedback = document.getElementById('pick-here-feedback');
  const show = (text, ok = true) => { feedback.textContent = text; feedback.classList.toggle('error', !ok); };
  let busy = false;
  const pick = async () => {
    const code = input.value.trim();
    if (!code || busy) return;
    busy = true;
    try {
      const response = await fetch(`${form.dataset.lookup}?code=${encodeURIComponent(code)}`, { headers: { 'Accept': 'application/json' } });
      const data = await response.json();
      if (!data.ok) { show(data.error || 'No se reconoció la prenda.', false); input.select(); return; }
      const p = data.product;
      const amount = Math.max(1, parseInt(qty.value, 10) || 1);
      const details = [p.item && `Item ${p.item}`, p.color && `Color ${p.color}`, p.size && `Talle ${p.size}`].filter(Boolean).join(' · ');
      const message = `¿Agregar ${amount} u. de esta prenda a ${form.dataset.container}?\n\n${p.name}\nSKU ${p.sku}${details ? `\n${details}` : ''}${p.description ? `\n${p.description}` : ''}\n\nEn EXHIBISION: ${p.exhibition_units} u. · Ya en este contenedor: ${p.in_container} u.`;
      if (!confirm(message)) { show('Piqueo cancelado. No se agregó nada.', false); input.value = ''; input.focus(); return; }
      hidden.value = p.id;
      show(`Agregando ${p.name}…`);
      form.submit();
    } catch (error) {
      show('No se pudo consultar la prenda. Revisá la conexión e intentá de nuevo.', false);
    } finally {
      busy = false;
    }
  };
  input.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); pick(); } });
  button.addEventListener('click', pick);
  form.addEventListener('submit', event => { if (!hidden.value) { event.preventDefault(); pick(); } });
  if (location.hash === '#piquear') input.focus();
})();
