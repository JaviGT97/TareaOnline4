// ============================================
// FUNCIONES DE INTERACTIVIDAD
// ============================================

/**
 * Muestra información detallada de un servicio en una nueva ventana
 * @param {string} servicio - ID del servicio
 */
function mostrarInfoServicio(servicio) {
  const servicios = {
    "comida-fresca": {
      titulo: "Comida Fresca",
      imagen:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
      descripcion:
        "En Restaurante Gourmet, la frescura es nuestra prioridad número uno.",
      contenido: `
                <h3 style="color: #8B4513; margin-bottom: 1rem;">Nuestra Filosofía de Frescura</h3>
                <p>Cada mañana, nuestro equipo visita los mercados locales para seleccionar personalmente los mejores ingredientes del día. Trabajamos directamente con agricultores, pescadores y productores de la región para garantizar que solo los productos más frescos lleguen a tu mesa.</p>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Nuestro Compromiso:</h4>
                <ul style="line-height: 1.8;">
                    <li><strong>Productos orgánicos certificados</strong> - Sin pesticidas ni químicos</li>
                    <li><strong>Origen local</strong> - Apoyamos a productores de la región</li>
                    <li><strong>Selección diaria</strong> - Ingredientes frescos cada día</li>
                    <li><strong>Temporada perfecta</strong> - Aprovechamos los productos de estación</li>
                    <li><strong>Calidad garantizada</strong> - Control riguroso de nuestros proveedores</li>
                </ul>
                
                <p style="margin-top: 1.5rem;">Nuestras verduras llegan del huerto a tu plato en menos de 24 horas, nuestro pescado es capturado esa misma mañana, y nuestras carnes provienen de granjas sostenibles que respetan el bienestar animal.</p>
                
                <p style="font-style: italic; color: #666; margin-top: 1rem;">"La diferencia se nota en cada bocado. Cuando pruebas un tomate recién cosechado o un pescado del día, la frescura habla por sí misma."</p>
            `,
    },
    "ambiente-acogedor": {
      titulo: "Ambiente Acogedor",
      imagen:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
      descripcion:
        "Un espacio diseñado para crear momentos memorables en un entorno de elegancia y confort.",
      contenido: `
                <h3 style="color: #8B4513; margin-bottom: 1rem;">Diseño y Atmósfera</h3>
                <p>Nuestro restaurante ha sido cuidadosamente diseñado para ofrecer una experiencia gastronómica completa. Cada detalle, desde la iluminación hasta la disposición de las mesas, ha sido pensado para crear el ambiente perfecto.</p>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Espacios Disponibles:</h4>
                <ul style="line-height: 1.8;">
                    <li><strong>Salón Principal</strong> - Con capacidad para 80 comensales, perfecto para cenas elegantes</li>
                    <li><strong>Sala Privada VIP</strong> - Para eventos íntimos de hasta 20 personas</li>
                    <li><strong>Terraza Exterior</strong> - Vista panorámica con ambiente romántico</li>
                    <li><strong>Bar de Cóctelería</strong> - Espacio moderno para aperitivos</li>
                    <li><strong>Zona de Vinos</strong> - Cava climatizada con más de 200 referencias</li>
                </ul>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Características Especiales:</h4>
                <p>✨ Iluminación ajustable para crear el ambiente perfecto<br>
                🎵 Música en vivo los viernes y sábados<br>
                🕯️ Mesas con velas y arreglos florales frescos<br>
                🎨 Decoración elegante con obras de artistas locales<br>
                🌡️ Climatización perfecta todo el año</p>
                
                <p style="margin-top: 1.5rem;">Ya sea para una cena romántica, una celebración especial o una reunión de negocios, nuestro ambiente se adapta a tus necesidades.</p>
            `,
    },
    "chef-experimentado": {
      titulo: "Chef Experimentado",
      imagen:
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
      descripcion:
        "Chef Alejandro Martínez: Más de 20 años de excelencia culinaria internacional.",
      contenido: `
                <h3 style="color: #8B4513; margin-bottom: 1rem;">Nuestro Chef Executive</h3>
                <p>El Chef Alejandro Martínez lidera nuestra cocina con una visión innovadora que respeta las tradiciones culinarias mientras abraza las técnicas más modernas.</p>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Trayectoria Profesional:</h4>
                <ul style="line-height: 1.8;">
                    <li><strong>2003-2008</strong> - Formación en Le Cordon Bleu, París</li>
                    <li><strong>2008-2012</strong> - Sous Chef en Restaurante El Celler (3 Estrellas Michelin)</li>
                    <li><strong>2012-2016</strong> - Chef de Cocina en diversos restaurantes europeos</li>
                    <li><strong>2016-2020</strong> - Asesor gastronómico internacional</li>
                    <li><strong>2020-Presente</strong> - Chef Executive de Restaurante Gourmet</li>
                </ul>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Reconocimientos:</h4>
                <p>🏆 Premio al Mejor Chef Emergente 2010<br>
                ⭐ Estrella Michelin obtenida en 2014<br>
                📚 Autor de dos libros de cocina gourmet<br>
                🎓 Mentor de jóvenes chefs en formación<br>
                🌍 Colaborador en programas de gastronomía internacional</p>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Filosofía Culinaria:</h4>
                <p style="font-style: italic;">"La cocina es un arte que combina técnica, pasión y respeto por los ingredientes. Cada plato cuenta una historia, y mi misión es que esa historia llegue al corazón de cada comensal."</p>
                
                <p style="margin-top: 1.5rem;">El Chef Martínez supervisa personalmente cada plato que sale de nuestra cocina, asegurando que cumpla con los más altos estándares de calidad y presentación.</p>
            `,
    },
    "servicio-premium": {
      titulo: "Servicio Premium",
      imagen:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      descripcion: "Atención personalizada que supera todas las expectativas.",
      contenido: `
                <h3 style="color: #8B4513; margin-bottom: 1rem;">Excelencia en el Servicio</h3>
                <p>Nuestro equipo de profesionales altamente capacitados está dedicado a hacer que tu experiencia sea verdaderamente excepcional. Cada miembro ha sido cuidadosamente seleccionado y entrenado en las mejores prácticas de servicio de alta gastronomía.</p>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Nuestros Servicios Incluyen:</h4>
                <ul style="line-height: 1.8;">
                    <li><strong>Sommelier Profesional</strong> - Asesoramiento experto en maridaje de vinos</li>
                    <li><strong>Servicio de Mesa</strong> - Atención discreta y elegante durante toda la velada</li>
                    <li><strong>Maitre Personalizado</strong> - Coordinación de eventos especiales</li>
                    <li><strong>Menús Personalizados</strong> - Adaptación a preferencias y alergias alimentarias</li>
                    <li><strong>Valet Parking</strong> - Servicio de aparcacoches de cortesía</li>
                    <li><strong>Reservas Prioritarias</strong> - Sistema de reservas flexible y conveniente</li>
                </ul>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Experiencias Especiales:</h4>
                <p>🎂 <strong>Celebraciones</strong> - Coordinamos cumpleaños, aniversarios y eventos especiales<br>
                💍 <strong>Momentos Románticos</strong> - Decoración especial y detalles personalizados<br>
                🎉 <strong>Eventos Corporativos</strong> - Menús y espacios adaptados para empresas<br>
                🍽️ <strong>Cenas del Chef</strong> - Experiencias gastronómicas exclusivas<br>
                🎁 <strong>Gift Cards</strong> - Tarjetas regalo para compartir la experiencia</p>
                
                <h4 style="color: #D2691E; margin-top: 1.5rem; margin-bottom: 1rem;">Programa de Fidelidad:</h4>
                <p>Únete a nuestro Club Gourmet y disfruta de beneficios exclusivos: reservas prioritarias, descuentos especiales, invitaciones a eventos privados, y mucho más.</p>
                
                <p style="margin-top: 1.5rem; font-weight: 600;">Nuestro compromiso es simple: superar tus expectativas en cada visita. Tu satisfacción es nuestra mayor recompensa.</p>
                
                <p style="margin-top: 1rem; padding: 1rem; background: #f8f9fa; border-left: 4px solid #8B4513; border-radius: 4px;">
                    <strong>Horario de Atención:</strong><br>
                    Lunes a Viernes: 12:00 - 16:00 y 20:00 - 23:00<br>
                    Sábados y Domingos: 12:00 - 23:00 (servicio continuo)<br>
                    <em>Reservas: +34 912 345 678</em>
                </p>
            `,
    },
  };

  const info = servicios[servicio];
  if (!info) return;

  const ventana = window.open(
    "",
    "servicio",
    "width=900,height=700,resizable=yes,scrollbars=yes"
  );

  ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${info.titulo} - Restaurante Gourmet</title>
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    font-family: 'Lato', sans-serif;
                    padding: 2rem;
                    line-height: 1.6;
                }
                .contenedor {
                    max-width: 900px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 15px;
                    overflow: hidden;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                }
                .header-imagen {
                    width: 100%;
                    height: 300px;
                    background-image: url('${info.imagen}');
                    background-size: cover;
                    background-position: center;
                    position: relative;
                }
                .header-overlay {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
                    padding: 2rem;
                    color: white;
                }
                .header-overlay h1 {
                    font-family: 'Playfair Display', serif;
                    font-size: 2.5rem;
                    margin-bottom: 0.5rem;
                }
                .header-overlay p {
                    font-size: 1.1rem;
                    opacity: 0.95;
                }
                .contenido {
                    padding: 2.5rem;
                }
                h3, h4 {
                    font-family: 'Playfair Display', serif;
                }
                p {
                    color: #555;
                    margin-bottom: 1rem;
                }
                ul {
                    margin-left: 1.5rem;
                    color: #555;
                }
                .btn-cerrar {
                    background: linear-gradient(135deg, #8B4513, #D2691E);
                    color: white;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 50px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-top: 2rem;
                    text-decoration: none;
                }
                .btn-cerrar:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.3);
                }
                .btn-cerrar i {
                    font-size: 1.2rem;
                }
                @media (max-width: 768px) {
                    body {
                        padding: 1rem;
                    }
                    .header-overlay h1 {
                        font-size: 2rem;
                    }
                    .contenido {
                        padding: 1.5rem;
                    }
                }
            </style>
        </head>
        <body>
            <div class="contenedor">
                <div class="header-imagen">
                    <div class="header-overlay">
                        <h1>${info.titulo}</h1>
                        <p>${info.descripcion}</p>
                    </div>
                </div>
                <div class="contenido">
                    ${info.contenido}
                    <button class="btn-cerrar" onclick="window.close()">
                        <i class="fas fa-times-circle"></i>
                        Cerrar Ventana
                    </button>
                </div>
            </div>
        </body>
        </html>
    `);
}

/**
 * Abre una imagen en una nueva ventana del navegador
 * @param {string} titulo - Título de la imagen
 * @param {string} imagenUrl - URL de la imagen
 */
function abrirImagen(titulo, imagenUrl) {
  // Crear una ventana emergente con la imagen
  const ventana = window.open(
    "",
    "imagen",
    "width=800,height=600,resizable=yes,scrollbars=yes"
  );

  ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${titulo}</title>
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    background: linear-gradient(135deg, #2C3E50, #34495E);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    font-family: 'Lato', sans-serif;
                    padding: 2rem;
                }
                .contenedor {
                    background: white;
                    padding: 2rem;
                    border-radius: 10px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                    max-width: 90%;
                    text-align: center;
                }
                h1 {
                    color: #8B4513;
                    margin-bottom: 1.5rem;
                    font-family: 'Playfair Display', serif;
                    font-size: 2rem;
                }
                .imagen-container {
                    width: 100%;
                    max-width: 700px;
                    margin: 0 auto 1.5rem;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                }
                .imagen-container img {
                    width: 100%;
                    height: auto;
                    display: block;
                }
                p {
                    color: #666;
                    margin-bottom: 1rem;
                    line-height: 1.6;
                }
                .btn-cerrar {
                    background: linear-gradient(135deg, #8B4513, #D2691E);
                    color: white;
                    border: none;
                    padding: 0.75rem 2rem;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                    transition: all 0.3s ease;
                }
                .btn-cerrar:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.3);
                }
            </style>
        </head>
        <body>
            <div class="contenedor">
                <h1>${titulo}</h1>
                <div class="imagen-container">
                    <img src="${imagenUrl}" alt="${titulo}">
                </div>
                <p>Esta es una vista ampliada de <strong>${titulo}</strong> del Restaurante Gourmet.</p>
                <p>Disfruta de nuestros deliciosos platos preparados con ingredientes frescos y técnicas culinarias de primera clase.</p>
                <button class="btn-cerrar" onclick="window.close()">Cerrar Ventana</button>
            </div>
        </body>
        </html>
    `);
}

/**
 * Maneja el envío del formulario de registro
 * @param {Event} event - Evento del formulario
 */
function handleFormSubmit(event) {
  event.preventDefault();

  // Obtener datos del formulario
  const form = event.target;
  const nombre = form.querySelector(
    'input[placeholder="Nombre Completo"]'
  ).value;
  const email = form.querySelector(
    'input[placeholder="Correo Electrónico"]'
  ).value;
  const telefono = form.querySelector('input[placeholder="Teléfono"]').value;
  const preferencia = form.querySelector("select").value;

  // Validar que los campos requeridos estén completos
  if (!nombre || !email || !telefono || !preferencia) {
    alert("Por favor, completa todos los campos requeridos.");
    return;
  }

  // Validar formato de email
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    alert("Por favor, ingresa un correo electrónico válido.");
    return;
  }

  // Validar formato de teléfono (al menos 9 dígitos)
  const regexTelefono = /^\d{9,}$/;
  if (!regexTelefono.test(telefono.replace(/\D/g, ""))) {
    alert("Por favor, ingresa un teléfono válido (al menos 9 dígitos).");
    return;
  }

  // Mostrar mensaje de éxito
  mostrarMensajeExito(nombre);

  // Limpiar formulario
  form.reset();
}

/**
 * Muestra un mensaje de éxito después del registro
 * @param {string} nombre - Nombre del usuario registrado
 */
function mostrarMensajeExito(nombre) {
  // Crear elemento de alerta
  const alerta = document.createElement("div");
  alerta.className = "alerta-exito";
  alerta.innerHTML = `
        <div class="alerta-contenido">
            <i class="fas fa-check-circle"></i>
            <h4>¡Registro Exitoso!</h4>
            <p>Hola ${nombre}, gracias por registrarte en nuestro newsletter.</p>
            <p>Pronto recibirás nuestras ofertas especiales y novedades.</p>
        </div>
    `;

  // Agregar estilos a la alerta si no existen
  if (!document.getElementById("estilos-alerta")) {
    const estilo = document.createElement("style");
    estilo.id = "estilos-alerta";
    estilo.textContent = `
            .alerta-exito {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #4CAF50, #45a049);
                color: white;
                padding: 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                z-index: 9999;
                animation: slideInRight 0.5s ease-out;
                max-width: 400px;
            }
            
            .alerta-contenido {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
            }
            
            .alerta-contenido i {
                font-size: 2.5rem;
                margin-bottom: 1rem;
            }
            
            .alerta-contenido h4 {
                margin: 0.5rem 0;
                color: white;
            }
            
            .alerta-contenido p {
                margin: 0.5rem 0;
                font-size: 0.95rem;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
            
            @media (max-width: 768px) {
                .alerta-exito {
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
    document.head.appendChild(estilo);
  }

  document.body.appendChild(alerta);

  // Remover la alerta después de 5 segundos
  setTimeout(() => {
    alerta.style.animation = "slideOutRight 0.5s ease-out";
    setTimeout(() => {
      alerta.remove();
    }, 500);
  }, 5000);
}

/**
 * Inicializa efectos de scroll
 */
function inicializarEfectosScroll() {
  const elementos = document.querySelectorAll(
    ".card-servicio, .galeria-panel, .info-box"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "0";
          entry.target.style.transform = "translateY(30px)";

          // Pequeño delay para que la animación se vea
          setTimeout(() => {
            entry.target.style.transition =
              "opacity 0.6s ease-out, transform 0.6s ease-out";
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, 100);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  elementos.forEach((elemento) => {
    observer.observe(elemento);
  });
}

/**
 * Suaviza el desplazamiento al hacer clic en enlaces de anclaje
 */
function inicializarEnlacesAnclaje() {
  document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && document.querySelector(href)) {
        e.preventDefault();
        const elemento = document.querySelector(href);

        // Obtener la altura del navbar
        const navbar = document.querySelector(".navbar-custom");
        const navbarHeight = navbar ? navbar.offsetHeight : 0;

        // Calcular la posición del elemento menos la altura del navbar
        const elementPosition = elemento.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

/**
 * Inicializa el comportamiento responsive del carrusel
 */
function inicializarCarrusel() {
  const carousel = document.querySelector("#carouselHero");
  if (carousel && typeof bootstrap !== "undefined") {
    new bootstrap.Carousel(carousel, {
      interval: 5000,
      wrap: true,
      pause: "hover",
    });
  }
}

/**
 * Agrega efecto de paralaje al hero
 */
function inicializarParalaje() {
  const heroSection = document.querySelector(".hero-section");

  if (!heroSection) return;

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          const carouselImages =
            heroSection.querySelectorAll(".carousel-image");
          carouselImages.forEach((img) => {
            img.style.transform = `translateY(${scrollY * 0.5}px)`;
          });
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

/**
 * Inicializa validación en tiempo real del formulario
 */
function inicializarValidacionFormulario() {
  const form = document.querySelector(".form-registro");
  if (!form) return;

  const inputs = form.querySelectorAll("input, select, textarea");

  inputs.forEach((input) => {
    input.addEventListener("blur", () => {
      validarCampo(input);
    });

    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        validarCampo(input);
      }
    });
  });
}

/**
 * Valida un campo individual
 * @param {HTMLElement} campo - Campo a validar
 */
function validarCampo(campo) {
  let esValido = true;
  let mensaje = "";

  // Solo validar si el campo tiene contenido
  if (campo.value.trim() === "" && campo.hasAttribute("required")) {
    esValido = false;
    mensaje = "Este campo es requerido";
  } else if (campo.value.trim() !== "") {
    if (campo.type === "email") {
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      esValido = regexEmail.test(campo.value);
      mensaje = "Correo electrónico inválido";
    } else if (campo.type === "tel") {
      const regexTelefono = /^\d{9,}$/;
      esValido = regexTelefono.test(campo.value.replace(/\D/g, ""));
      mensaje = "Teléfono inválido (mínimo 9 dígitos)";
    } else if (campo.tagName === "SELECT") {
      esValido = campo.value !== "";
      mensaje = "Selecciona una opción";
    }
  }

  if (!esValido) {
    campo.classList.add("is-invalid");
    campo.classList.remove("is-valid");
    mostrarMensajeError(campo, mensaje);
  } else {
    campo.classList.remove("is-invalid");
    if (campo.value.trim() !== "") {
      campo.classList.add("is-valid");
    }
    removerMensajeError(campo);
  }
}

/**
 * Muestra un mensaje de error bajo un campo
 * @param {HTMLElement} campo - Campo con error
 * @param {string} mensaje - Mensaje de error
 */
function mostrarMensajeError(campo, mensaje) {
  removerMensajeError(campo);

  const div = document.createElement("div");
  div.className = "invalid-feedback";
  div.textContent = mensaje;
  div.style.display = "block";
  div.style.color = "#dc3545";
  div.style.fontSize = "0.875em";
  div.style.marginTop = "0.25rem";

  campo.parentNode.insertBefore(div, campo.nextSibling);
}

/**
 * Remueve el mensaje de error de un campo
 * @param {HTMLElement} campo - Campo
 */
function removerMensajeError(campo) {
  const feedback = campo.nextElementSibling;
  if (feedback && feedback.classList.contains("invalid-feedback")) {
    feedback.remove();
  }
}

/**
 * Agrega comportamiento sticky al navbar
 */
function inicializarNavbarSticky() {
  const navbar = document.querySelector(".navbar-custom");
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.boxShadow = "none";
    }

    lastScroll = currentScroll;
  });
}

/**
 * Inicializa el contador de caracteres para textarea
 */
function inicializarContadorCaracteres() {
  const textarea = document.querySelector(".form-registro textarea");
  if (!textarea) return;

  const maxLength = 500;
  textarea.setAttribute("maxlength", maxLength);

  const contador = document.createElement("small");
  contador.className = "form-text text-muted";
  contador.style.display = "block";
  contador.style.textAlign = "right";
  contador.textContent = `0 / ${maxLength} caracteres`;

  textarea.parentNode.insertBefore(contador, textarea.nextSibling);

  textarea.addEventListener("input", () => {
    const length = textarea.value.length;
    contador.textContent = `${length} / ${maxLength} caracteres`;

    if (length > maxLength * 0.9) {
      contador.style.color = "#dc3545";
    } else {
      contador.style.color = "#6c757d";
    }
  });
}

/**
 * Inicializa todos los efectos y funcionalidades
 */
function inicializarPagina() {
  // Inicializar diferentes componentes
  inicializarCarrusel();
  inicializarEnlacesAnclaje();
  inicializarEfectosScroll();
  inicializarValidacionFormulario();
  inicializarParalaje();
  inicializarNavbarSticky();
  inicializarContadorCaracteres();

  // Log de inicialización
  console.log("✓ Página web responsive inicializada correctamente");
  console.log("✓ Todas las funcionalidades están activas");
}

/**
 * Ejecutar cuando el DOM esté completamente cargado
 */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarPagina);
} else {
  inicializarPagina();
}

/**
 * Agregar soporte para tecla Escape
 */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    // Cerrar alertas si existen
    const alertas = document.querySelectorAll(".alerta-exito");
    alertas.forEach((alerta) => alerta.remove());
  }
});

/**
 * Prevenir envío accidental del formulario
 */
document.addEventListener("submit", (e) => {
  if (e.target.classList.contains("form-registro")) {
    // El evento ya está manejado por handleFormSubmit
    return;
  }
});
