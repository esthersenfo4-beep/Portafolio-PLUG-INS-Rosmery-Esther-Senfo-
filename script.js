document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('i');

  // ----- Modo oscuro -----
  function aplicarTema(oscuro) {
    body.classList.toggle('dark', oscuro);
    icon.className = oscuro ? 'fas fa-sun' : 'fas fa-moon';
  }

  let guardado = null;
  try { guardado = localStorage.getItem('tema'); } catch (e) {}

  if (guardado) {
    aplicarTema(guardado === 'dark');
  } else {
    // Detecta la preferencia del sistema
    aplicarTema(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  toggle.addEventListener('click', () => {
    const oscuro = !body.classList.contains('dark');
    aplicarTema(oscuro);
    try { localStorage.setItem('tema', oscuro ? 'dark' : 'light'); } catch (e) {}
  });

  // ----- Desplazamiento suave -----
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const destino = document.querySelector(link.getAttribute('href'));
      if (destino) {
        e.preventDefault();
        destino.scrollIntoView({ behavior: 'smooth' });
        // Cierra el menú en móviles
        const menu = document.getElementById('menu');
        if (menu.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      }
    });
  });

  // ----- Formulario (simulado) -----
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('¡Mensaje enviado! 📧');
    e.target.reset();
  });
});


// =====================================================
// COMPLEMENTOS MULTIMEDIA (agregado)
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  // ----- AOS: animaciones al desplazar (respeta "reducir movimiento") -----
  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  // ----- Lightbox2: textos en español -----
  if (window.lightbox) {
    lightbox.option({
      albumLabel: 'Imagen %1 de %2',
      wrapAround: true,
      fadeDuration: 300,
      resizeDuration: 300
    });
  }

  // ----- Galería: si falta una imagen, muestra un ícono y desactiva el zoom -----
  document.querySelectorAll('.galeria-item').forEach(item => {
    const img = item.querySelector('img');
    const marcarSinImagen = () => {
      item.classList.add('sin-imagen');
      item.removeAttribute('data-lightbox');
      item.addEventListener('click', e => e.preventDefault());
    };
    if (img.complete && img.naturalWidth === 0) marcarSinImagen();
    img.addEventListener('error', marcarSinImagen);
  });

  // ----- Botón "volver arriba": aparece al bajar -----
  const arriba = document.getElementById('irArriba');
  if (arriba) {
    const alternar = () => arriba.classList.toggle('visible', window.scrollY > 400);
    window.addEventListener('scroll', alternar, { passive: true });
    alternar();
  }
});
