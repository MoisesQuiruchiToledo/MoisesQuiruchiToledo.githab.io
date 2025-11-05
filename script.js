const contenedor = document.getElementById('modales-container');

// Cargar modales.html
fetch('contenido.html')
  .then(respuesta => respuesta.text())
  .then(html => {
    contenedor.innerHTML = html; // Inserta los modales en la página

    // Una vez cargados los modales, activamos los botones
    inicializarBotones();
  })
  .catch(error => console.error("Error al cargar modales:", error));

function inicializarBotones() {
  const modales = [
    { btn: 'btn-admisiones', modal: 'modal-admisiones', close: 'close-admisiones' },
    { btn: 'btn-noticias', modal: 'modal-noticias', close: 'close-noticias' },
    { btn: 'btn-contacto', modal: 'modal-contacto', close: 'close-contacto' },
    { btn: 'btn-historia', modal: 'modal-historia', close: 'close-historia' },
    { btn: 'btn-inscripciones', modal: 'modal-inscripciones', close: 'close-inscripciones' },
    { btn: 'btn-diseno3d', modal: 'modal-diseno3d', close: 'close-diseno3d' }
  ];

  modales.forEach(m => {
    const btn = document.getElementById(m.btn);
    const modal = document.getElementById(m.modal);
    const closeBtn = document.getElementById(m.close);

    if (btn && modal && closeBtn) {
      btn.addEventListener('click', () => modal.style.display = 'block');
      closeBtn.addEventListener('click', () => modal.style.display = 'none');
      window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
    }
  });
}
