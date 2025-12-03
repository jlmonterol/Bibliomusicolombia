// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-//
// **** DOM (DOCUMENT OBJECT MODEL) **** //
// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-//

// --------------------------------------------------------------------------------------------------------------------------------------------

// Asegura que el JavaScript se ejecute solamente cuando el navegador haya construido completamente el DOM.

// Cuando el DOM termina de cargar (toda la estructura HTML está lista)
document.addEventListener('DOMContentLoaded', () => {
  initDropdownMenu();        // Inicializa el menú desplegable.
  initSlider();              // Inicializa el slider de imágenes.
  initMensajesPersonalizados(); // Inicializa los mensajes de bienvenida.
  initBusquedaGeneros();     // Inicializa la búsqueda de géneros musicales.
  marcarPaginaActual();      // Marca el enlace del menú de la página actual.
  initMenuResponsive();      // Inicializa el menú hamburguesa para móviles.
});

// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*//
// ** MENÚ DESPLEGABLE ** //
// *-*-*-*-*-*-*-*-*-*-*-*//

// --------------------------------------------------------------------------------------------------------------------------------------------

// Función que controla que cuando se pase el curso del mouse por el elemento del menú con submenú, muestre la lista de opciones.
function initDropdownMenu() {
  // Busca el elemento del menú que tiene la clase ".has-submenu" que en este caso sria el li de "Géneros"
  const menuItem = document.querySelector('.has-submenu');
    // Si no existe, se sale de la función
    if (!menuItem) return;

    // Dentro de ese elemento, busca la lista ul con clase ".submenu"
  const submenu = menuItem.querySelector('.submenu');

  // Cuando el mouse entra en el área del li (mouseover), muestra el submenú (add)
  menuItem.addEventListener('mouseover', () => {
    submenu.classList.add('submenu-visible');
  });

  // Cuando el mouse sale del área del li (mouseout), oculta el submenú (remove)
  menuItem.addEventListener('mouseout', () => {
    submenu.classList.remove('submenu-visible');
  });
}

// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*-*-*//
// *** SLIDER DE IMÁGENES *** //
// *-*-*-*-*-*-*-*-*-*-*-*-*-*//

// --------------------------------------------------------------------------------------------------------------------------------------------

// Esta función controla el funcionamiento del slider, cambia de imagen automáticamente cada 4 segundos con setInterval y también permite cambiar las imágenes manualmente con botones.

function initSlider() {
  // Selecciona todas las imágenes dentro de .slider .slides.
  const slides = document.querySelectorAll('.slider .slides img');
  // Selecciona el botón de anterior.
  const prevButton = document.querySelector('.slider .prev');
  // Selecciona el botón de siguiente.
  const nextButton = document.querySelector('.slider .next');

  // Si no hay imágenes, no realice nada.
  if (slides.length === 0) return;

  // Índice de la imagen actual que se está mostrando.
  let currentSlide = 0;
  // Variable para guardar el identificador del intervalo automático.
  let sliderInterval = null;
  // Tiempo en milisegundos entre cada cambio automático de imagen (DEFINIDO EN: 4 segundos).
  const INTERVALO = 4000;

  // Función que muestra solo la imagen en el índice indicado y oculta las demás.
  function mostrarSlide(index) {
    slides.forEach((img, i) => {
      // Si el índice coincide, se muestra; si no, se oculta.
      img.style.display = i === index ? 'block' : 'none';
    });
  }

  // Función que avanza a la siguiente imagen del slider.
  function siguienteImagenSlide() {
    // Suma 1 al índice actual y usa el módulo para volver al inicio al llegar al final.
    currentSlide = (currentSlide + 1) % slides.length;
    mostrarSlide(currentSlide);
  }

  // Función que retrocede a la imagen anterior del slider.
  function anteriorImagenSlide() {
    // Resta 1 al índice actual, y ajusta el valor para evitar índices negativos.
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    mostrarSlide(currentSlide);
  }

  // Función que inicia el cambio automático de imágenes usando setInterval.
  function iniciarAutoSlide() {
    // Llama a siguienteImagenSlide() cada INTERVALO milisegundos (4000 milisegundos = 4 segundos).
    sliderInterval = setInterval(siguienteImagenSlide, INTERVALO);
  }

  // Función que reinicia el intervalo automático.
  function reiniciarAutoSlide() {
    clearInterval(sliderInterval); // Detiene el intervalo actual.
    iniciarAutoSlide();
  }

 // Botón Siguinete.
  if (nextButton) {
    // Cuando se hace clic en el botón "siguiente".
    nextButton.addEventListener('click', () => {
      siguienteImagenSlide();
      reiniciarAutoSlide();
    });
  }

 // Botón Anterior.
  if (prevButton) {
    // Cuando se hace clic en el botón "siguiente".
    prevButton.addEventListener('click', () => {
      anteriorImagenSlide();
      reiniciarAutoSlide();
    });
  }

  // Define el Estado inicial del Slider

  mostrarSlide(currentSlide);
  iniciarAutoSlide();
}

// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* //
// **** MENSAJES PERSONALIZADOS (HORA DEL DÍA + IDIOMA) **** //
// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* //

// --------------------------------------------------------------------------------------------------------------------------------------------

// Esta función muestra un mensaje de bienvenida que depende:
// 1. De la hora del día.
// 2. Del idioma seleccionado (Español o Inglés).

function initMensajesPersonalizados() {
  // Elemento donde se mostrará el mensaje dinámico.
  const mensajeElem = document.getElementById('mensaje-personalizado');
  // Selector del idioma (combo Español/English en el encabezado)
  const languageSelect = document.getElementById('language');

  // Si no existe alguno de los elementos, no hace nada.
  if (!mensajeElem || !languageSelect) return;

  // Función que devuelve un saludo según la hora y el idioma seleccionado.
  function obtenerSaludo(hour, lang) {
    // Si es antes de las 12 horas del mediodía.
    if (hour < 12) {
      return lang === 'es' ? 'Buenos días' : 'Good morning';
    // Si es antes de las 19 horas (7:00 pm).
    } else if (hour < 19) {
      return lang === 'es' ? 'Buenas tardes' : 'Good afternoon';
    // Si son las 19 horas o más.
    } else {
      return lang === 'es' ? 'Buenas noches' : 'Good evening';
    }
  }

  // Función que actualizará el mensaje de bienvenida.
  function actualizarMensaje() {
    const nowTime = new Date();
    const hora = nowTime.getHours();
    const lang = languageSelect.value;

    const saludo = obtenerSaludo(hora, lang);

    // Construye el mensaje según el idioma
    if (lang === 'es') {
      mensajeElem.textContent = `${saludo}, bienvenido(a) a Bibliomusicolombia, un espacio para explorar la música de Colombia, nuestra música folclórica.`;
    } else {
      mensajeElem.textContent = `${saludo}, welcome to Bibliomusicolombia, a space to explore Colombian music, our folk music.`;
    }

    // Reiniciar animación al cambiar de idioma.
        mensajeElem.style.animation = 'none';
    void mensajeElem.offsetWidth;
    mensajeElem.style.animation = null;
  }

  languageSelect.addEventListener('change', actualizarMensaje);

  // Inicialice el mensaje cuando cargue la página.
  actualizarMensaje();
}

// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*-*-*-* //
// **** BÚSQUEDA DE GÉNEROS **** //
// *-*-*-*-*-*-*-*-*-*-*-*-*-*-* //

// --------------------------------------------------------------------------------------------------------------------------------------------

// Esta función permite buscar géneros musicales específicos y desplazarse a su sección en la página de géneros.

function initBusquedaGeneros() {
  const input = document.getElementById('buscar-genero');
  const boton = document.querySelector('.busqueda-genero button');

  if (!input || !boton) return;

// Al hacer clic en el botón de búsqueda, realice:

  boton.addEventListener('click', () => {
    const texto = input.value.toLowerCase().trim();

    if (!texto) {
      alert("Por favor escribe un género para buscar.");
      return;
    }

    // Lista de géneros válidos (Los que tienen un ID).
    const generos = ["bambuco", "pasillo", "porro", "merengue"];

    // Buscar coincidencia.
    const generoEncontrado = generos.find(g =>
      g.includes(texto)
    );

    if (generoEncontrado) {
      // Desplazar a la sección.
      window.location.hash = generoEncontrado;
    } else {
      alert("Género no encontrado. Por favor intenta únicamente con: Bambuco, Pasillo, Porro o Merengue. ;) ");
    }
  });
}

// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*- //
// **** MARCAR ENLACE ACTIVO **** //
// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*- //

// Esta función marca el enlace del menú de navegación correspondiente a la página actual usando el atributo aria-current="page".

function marcarPaginaActual() {
  const links = document.querySelectorAll('.main-nav a');
  const paginaActual = window.location.pathname.split('/').pop();

  links.forEach(link => {
    const href = link.getAttribute('href');

    if (href === paginaActual) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

// --------------------------------------------------------------------------------------------------------------------------------------------

// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*- //
// **** MENU HAMBURGUESA MOVIL **** //
// *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*- //

function initMenuResponsive() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

// --------------------------------------------------------------------------------------------------------------------------------------------