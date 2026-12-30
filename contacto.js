// Contacto: prepara el correo en el navegador del visitante. No envía ni guarda nada.
// Sin JavaScript los enlaces siguen funcionando; solo falta el botón de copiar.
{
  const DIRECCION = 'ingenieroinquieto@gmail.com';
  const motivo = document.getElementById('motivo'), mensaje = document.getElementById('mensaje');
  const app = document.getElementById('correo-app'), gmail = document.getElementById('correo-gmail');

  if (motivo && mensaje) {
    const pedido = new URLSearchParams(location.search).get('motivo');
    const opcion = [...motivo.options].find(o => o.dataset.motivo === pedido);
    if (opcion) motivo.value = opcion.value;

    const prepara = () => {
      const asunto = encodeURIComponent(motivo.value);
      const cuerpo = encodeURIComponent(mensaje.value.trim().replace(/\r?\n/g, '\r\n'));
      app.href = `mailto:${DIRECCION}?subject=${asunto}${cuerpo && '&body=' + cuerpo}`;
      gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${DIRECCION}&su=${asunto}${cuerpo && '&body=' + cuerpo}`;
    };
    motivo.addEventListener('change', prepara);
    mensaje.addEventListener('input', prepara);
    // El navegador puede recuperar lo escrito al volver atrás
    addEventListener('pageshow', prepara);
    prepara();
  }

  const copiar = document.getElementById('copiar'), aviso = document.getElementById('aviso');
  copiar.hidden = false;
  copiar.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(DIRECCION);
      aviso.textContent = 'Dirección copiada.';
    } catch {
      getSelection().selectAllChildren(document.getElementById('direccion'));
      aviso.textContent = document.execCommand('copy') ? 'Dirección copiada.' : 'Dirección seleccionada, ya puedes copiarla.';
    }
  });
}
