// app.js - VERSIÓN CORREGIDA - Orden de inicialización fixeado

// Estructuras de datos requeridas
const secciones = new Map();
const seccionesIds = new Set();
const serviciosArray = [];
const configuracion = {
    animacion: true,
    tema: 'claro'
};

class RodriguezPeluqueriaApp {
    constructor() {
        this.seccionActual = 'inicio';
    }

    inicializar() {
        console.log('🚀 INICIANDO APLICACIÓN...');
        
        // PRIMERO inicializar servicios (esto llena serviciosArray)
        this.inicializarServicios();
        console.log('✅ Servicios inicializados:', serviciosArray.length);
        
        // LUEGO inicializar secciones (que usa serviciosArray)
        this.inicializarSecciones();
        console.log('✅ Secciones inicializadas');
        
        // FINALMENTE configurar la UI
        this.configurarNavegacion();
        this.configurarBotonesPrincipales();
        
        const seccionInicial = window.location.hash.substring(1) || 'inicio';
        this.cargarSeccion(seccionInicial);
        
        this.añadirFuncionalidades();
        console.log('✅ APLICACIÓN INICIADA CORRECTAMENTE');
    }

    inicializarServicios() {
        console.log('📦 INICIALIZANDO SERVICIOS...');
        
        // LIMPIAR el array primero por si acaso
        serviciosArray.length = 0;
        
        // Añadir servicios al array
        serviciosArray.push(
            { 
                id: 1, 
                nombre: 'Corte Básico', 
                descripcion: 'Corte de cabello estándar con estilo personalizado', 
                precio: 200, 
                icono: '✂️' 
            },
            { 
                id: 2, 
                nombre: 'Corte Premium', 
                descripcion: 'Corte + lavado con productos profesionales + peinado final', 
                precio: 350, 
                icono: '⭐' 
            },
            { 
                id: 3, 
                nombre: 'Corte + Barba', 
                descripcion: 'Combo completo: corte de cabello y arreglo de barba profesional', 
                precio: 400, 
                icono: '🧔' 
            },
            { 
                id: 4, 
                nombre: 'Arreglo de Barba', 
                descripcion: 'Perfilado y arreglo de barba para look impecable', 
                precio: 250, 
                icono: '🧴' 
            },
            { 
                id: 5, 
                nombre: 'Tinte de Cabello', 
                descripcion: 'Aplicación de color profesional con productos de calidad', 
                precio: 400, 
                icono: '🎨' 
            },
            { 
                id: 6, 
                nombre: 'Tratamiento Capilar', 
                descripcion: 'Hidratación y nutrición profunda para tu cabello', 
                precio: 500, 
                icono: '💆' 
            }
        );
        
        console.log('📊 Servicios cargados:', serviciosArray);
    }

    inicializarSecciones() {
        console.log('🗂️ INICIALIZANDO SECCIONES...');
        console.log('Servicios disponibles para secciones:', serviciosArray.length);
        
        secciones.set('inicio', {
            id: 'inicio', 
            titulo: 'Inicio', 
            contenido: this.generarContenidoInicio()
        });
        
        secciones.set('servicios', {
            id: 'servicios', 
            titulo: 'Servicios', 
            contenido: this.generarContenidoServicios()
        });
        
        secciones.set('precios', {
            id: 'precios', 
            titulo: 'Precios', 
            contenido: this.generarContenidoPrecios()
        });
        
        secciones.set('contacto', {
            id: 'contacto', 
            titulo: 'Contacto', 
            contenido: this.generarContenidoContacto()
        });
        
        secciones.set('galeria', {
            id: 'galeria', 
            titulo: 'Galería', 
            contenido: this.generarContenidoGaleria()
        });

        // Limpiar y llenar el Set
        seccionesIds.clear();
        secciones.forEach((seccion, id) => {
            seccionesIds.add(id);
        });
        
        console.log('✅ Secciones creadas:', Array.from(seccionesIds));
    }

    generarContenidoServicios() {
        console.log('🎯 GENERANDO CONTENIDO SERVICIOS...');
        console.log('Número de servicios en array:', serviciosArray.length);
        
        if (serviciosArray.length === 0) {
            console.error('❌ CRÍTICO: serviciosArray está VACÍO');
            return '<div style="padding: 40px; text-align: center; color: red;"><h2>Error: No hay servicios cargados</h2></div>';
        }

        let serviciosHTML = '';
        
        // Usando for para generar todos los servicios
        for (let i = 0; i < serviciosArray.length; i++) {
            const servicio = serviciosArray[i];
            console.log(`   ➕ Generando servicio ${i + 1}:`, servicio.nombre);
            
            serviciosHTML += `
                <div class="tarjeta-servicio">
                    <div class="icono-grande">${servicio.icono}</div>
                    <h3>${servicio.nombre}</h3>
                    <p>${servicio.descripcion}</p>
                    <div class="precio-servicio">$${servicio.precio}</div>
                    <button class="boton" data-servicio="${servicio.id}">Reservar</button>
                </div>
            `;
        }

        const htmlCompleto = `
            <section class="servicios-completos">
                <h2>Todos Nuestros Servicios</h2>
                <div class="grid-servicios">
                    ${serviciosHTML}
                </div>
            </section>
        `;
        
        console.log('✅ HTML de servicios generado correctamente');
        return htmlCompleto;
    }

    generarContenidoInicio() {
        return `
            <section class="primera-parte">
                <img class="imagen" src="imágenes/Foto.jpg" alt="Miguel dueño de Rodriguez Peluqueria en su negocio">
                <div>
                    <section class="descripcion">
                        <h2>Sobre nosotros</h2>
                        <p>En Rodriguez Peluqueria estamos listos para atenderte y cumplir los mayores deseos que tu estilo se merece, ofrecemos los siguientes servicios:</p>
                    </section>

                    <div class="contador-clientes">
                        <p>Hemos servido a <span class="contador-numero">+120</span> clientes felices este mes</p>
                    </div>

                    <ul class="servicios" id="servicios">
                        ${this.generarServiciosDestacados()}
                    </ul>
                </div>
            </section>

            <div class="satisfaccion">
                <div class="barra"></div>
                <p>95% de nuestros clientes satisfechos</p>
            </div>

            <section class="precios">
                <h2>Nuestros Precios Más Populares</h2>
                <div class="tarjetas-precios">
                    <div class="tarjeta-precio economico">
                        <h3>Corte Básico</h3>
                        <div class="precio">$15</div>
                        <p>Corte de cabello estándar</p>
                        <button class="boton" data-servicio="1">Reservar</button>
                    </div>
                    <div class="tarjeta-precio estandar">
                        <h3>Corte Premium</h3>
                        <div class="precio">$25</div>
                        <p>Corte + lavado + peinado</p>
                        <button class="boton" data-servicio="2">Reservar</button>
                    </div>
                    <div class="tarjeta-precio premium">
                        <h3>Corte + Barba</h3>
                        <div class="precio">$30</div>
                        <p>Combo completo</p>
                        <button class="boton" data-servicio="3">Reservar</button>
                    </div>
                </div>
            </section>
        `;
    }

    generarServiciosDestacados() {
        let html = '';
        
        // Usando while para generar servicios destacados
        let i = 0;
        while (i < 4 && i < serviciosArray.length) {
            const servicio = serviciosArray[i];
            html += `
                <li>
                    <div class="icono-servicio">${servicio.icono}</div>
                    <h3>${servicio.nombre}</h3>
                    <p>${servicio.descripcion}</p>
                    <button class="boton boton-servicio" data-servicio="${servicio.id}">Más info</button>
                </li>
            `;
            i++;
        }
        
        return html;
    }

    generarContenidoPrecios() {
        let html = `
            <section class="precios">
                <h2>Nuestros Precios</h2>
                <div class="tarjetas-precios">
        `;
        
        // Usando switch para aplicar diferentes estilos según el precio
        for (let i = 0; i < serviciosArray.length; i++) {
            const servicio = serviciosArray[i];
            let clasePrecio = '';
            
            switch(true) {
                case servicio.precio < 20:
                    clasePrecio = 'economico';
                    break;
                case servicio.precio < 35:
                    clasePrecio = 'estandar';
                    break;
                default:
                    clasePrecio = 'premium';
            }
            
            html += `
                <div class="tarjeta-precio ${clasePrecio}">
                    <h3>${servicio.nombre}</h3>
                    <div class="precio">$${servicio.precio}</div>
                    <p>${servicio.descripcion}</p>
                    <button class="boton" data-servicio="${servicio.id}">Reservar</button>
                </div>
            `;
        }
        
        html += `
                </div>
            </section>
        `;
        
        return html;
    }

    generarContenidoContacto() {
        return `
            <section class="formulario" id="contacto">
                <div class="titulo-formulario">
                    <h2>Agenda una cita</h2>
                    <form id="formulario-cita">
                        <label for="usuario">Nombre:</label>
                        <input type="text" name="usuario" id="usuario" placeholder="Nombre" required>

                        <label for="telefono">Teléfono:</label>
                        <input type="tel" name="telefono" id="telefono" placeholder="Tu número telefónico" required>

                        <label for="correo">Email:</label>
                        <input type="email" name="correo" id="correo" placeholder="Correo electrónico" required>

                        <label for="servicio-select">Servicio:</label>
                        <select id="servicio-select" name="servicio" required>
                            <option value="">Selecciona un servicio</option>
                            ${this.generarOpcionesServicios()}
                        </select>

                        <label for="calendario">Fecha y hora:</label>
                        <input type="datetime-local" id="calendario" name="calendario" required>

                        <label for="message">Mensaje:</label>
                        <textarea cols="50" rows="10" id="message" name="message" placeholder="Déjanos un mensaje"></textarea>

                        <input type="submit" value="Agendar cita" id="boton">
                    </form>
                </div>
                <img class="imagen-utensilios" src="imágenes/utensilios.jpg" alt="Utensilios de peluquería profesional">
            </section>

            <div class="mapa">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.349231200635!2d-69.9295824250187!3d18.48307197177785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf89c74f6e3c7d%3A0x4d7c8b8b8b8b8b8b!2sSanto%20Domingo%2C%20Rep%C3%BAblica%20Dominicana!5e0!3m2!1ses!2sdo!4v1640000000000!5m2!1ses!2sdo" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" title="Ubicación de Rodriguez Peluquería en Santo Domingo"></iframe>
            </div>
        `;
    }

    generarOpcionesServicios() {
        let opciones = '';
        
        for (let i = 0; i < serviciosArray.length; i++) {
            const servicio = serviciosArray[i];
            opciones += `<option value="${servicio.id}">${servicio.nombre} - $${servicio.precio}</option>`;
        }
        
        return opciones;
    }

    generarContenidoGaleria() {
        const imagenesGaleria = [
            { src: 'imágenes/cabello+barba.jpg', alt: 'Corte de cabello y barba' },
            { src: 'imágenes/Foto.jpg', alt: 'Miguel, dueño de la peluquería' },
            { src: 'imágenes/utensilios.jpg', alt: 'Utensilios profesionales' }
        ];
        
        let html = `
            <section class="galeria">
                <h2>Galería de Nuestro Trabajo</h2>
                <div class="grid-galeria">
        `;
        
        for (let i = 0; i < imagenesGaleria.length; i++) {
            const imagen = imagenesGaleria[i];
            html += `
                <div class="item-galeria">
                    <img src="${imagen.src}" alt="${imagen.alt}" loading="lazy">
                    <div class="overlay-galeria">
                        <button class="boton boton-galeria">Ver más</button>
                    </div>
                </div>
            `;
        }
        
        html += `
                </div>
            </section>
        `;
        
        return html;
    }

    configurarNavegacion() {
        const nav = document.createElement('nav');
        nav.className = 'navegacion-principal';
        
        for (let i = 0; i < Array.from(seccionesIds).length; i++) {
            const seccionId = Array.from(seccionesIds)[i];
            const seccion = secciones.get(seccionId);
            
            const enlace = document.createElement('a');
            enlace.href = `#${seccionId}`;
            enlace.textContent = seccion.titulo;
            enlace.dataset.seccion = seccionId;
            enlace.className = 'enlace-navegacion';
            
            enlace.addEventListener('click', (e) => {
                e.preventDefault();
                this.cambiarSeccion(seccionId);
            });
            
            nav.appendChild(enlace);
        }
        
        const header = document.querySelector('.menu');
        if (header && header.parentNode) {
            header.parentNode.insertBefore(nav, header.nextSibling);
        }
        
        window.addEventListener('popstate', (e) => {
            const seccion = e.state ? e.state.seccion : 'inicio';
            this.cargarSeccion(seccion);
        });
    }

    configurarBotonesPrincipales() {
        const botonesPrincipales = document.querySelectorAll('.botones-principales .boton');
        
        for (let i = 0; i < botonesPrincipales.length; i++) {
            const boton = botonesPrincipales[i];
            boton.addEventListener('click', (e) => {
                e.preventDefault();
                const seccionId = boton.dataset.seccion;
                if (seccionId && seccionesIds.has(seccionId)) {
                    this.cambiarSeccion(seccionId);
                }
            });
        }
    }

    cambiarSeccion(seccionId) {
        if (!seccionesIds.has(seccionId)) {
            console.error(`Sección ${seccionId} no encontrada`);
            this.cargarSeccion('inicio');
            return;
        }
        
        history.pushState({ seccion: seccionId }, '', `#${seccionId}`);
        this.cargarSeccion(seccionId);
    }

    cargarSeccion(seccionId) {
        console.log('📂 CARGANDO SECCIÓN:', seccionId);
        const seccion = secciones.get(seccionId);
        const contenedorPrincipal = document.getElementById('contenido-dinamico');
        
        if (!contenedorPrincipal) {
            console.error('❌ NO SE ENCONTRÓ EL CONTENEDOR DINÁMICO');
            return;
        }
        
        this.seccionActual = seccionId;
        this.actualizarNavegacionActiva(seccionId);
        contenedorPrincipal.innerHTML = seccion.contenido;
        
        if (configuracion.animacion) {
            this.aplicarAnimacionEntrada(contenedorPrincipal);
        }
    }

    actualizarNavegacionActiva(seccionActiva) {
        const enlaces = document.querySelectorAll('.enlace-navegacion');
        
        for (let i = 0; i < enlaces.length; i++) {
            const enlace = enlaces[i];
            
            if (enlace.dataset.seccion === seccionActiva) {
                enlace.classList.add('activo');
            } else {
                enlace.classList.remove('activo');
            }
        }
    }

    aplicarAnimacionEntrada(elemento) {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            elemento.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            elemento.style.opacity = '1';
            elemento.style.transform = 'translateY(0)';
        }, 50);
    }

    añadirFuncionalidades() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('boton-servicio') || 
                (e.target.classList.contains('boton') && e.target.dataset.servicio)) {
                e.preventDefault();
                this.mostrarDetalleServicio(e.target.dataset.servicio);
            }
        });
        
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'formulario-cita') {
                e.preventDefault();
                this.procesarFormularioCita(e.target);
            }
        });
        
        this.iniciarContadorClientes();
    }

    mostrarDetalleServicio(servicioId) {
        const servicio = serviciosArray.find(s => s.id == servicioId);
        
        if (!servicio) return;
        
        let mensaje = '';
        
        switch(servicio.id) {
            case 1:
                mensaje = 'Nuestro corte básico incluye un estilo personalizado según tu preferencia.';
                break;
            case 2:
                mensaje = 'El corte premium incluye lavado con productos profesionales y peinado final.';
                break;
            case 3:
                mensaje = 'Combo completo que incluye corte de cabello y arreglo de barba profesional.';
                break;
            case 4:
                mensaje = 'Perfilado y arreglo de barba para mantener tu look impecable.';
                break;
            case 5:
                mensaje = 'Aplicación de color profesional con productos de primera calidad.';
                break;
            case 6:
                mensaje = 'Tratamiento capilar para hidratar y nutrir tu cabello.';
                break;
            default:
                mensaje = 'Servicio personalizado según tus necesidades.';
        }
        
        alert(`${servicio.nombre}\nPrecio: $${servicio.precio}\n\n${mensaje}`);
    }

    procesarFormularioCita(formulario) {
        const datos = new FormData(formulario);
        const servicioId = datos.get('servicio');
        const servicio = serviciosArray.find(s => s.id == servicioId);
        
        if (servicio) {
            alert(`¡Cita agendada!\nServicio: ${servicio.nombre}\nPrecio: $${servicio.precio}\n\nTe contactaremos pronto para confirmar.`);
            formulario.reset();
        } else {
            alert('Por favor selecciona un servicio válido.');
        }
    }

    iniciarContadorClientes() {
        const elementoContador = document.querySelector('.contador-numero');
        if (!elementoContador) return;
        
        let contador = 0;
        const objetivo = 120;
        const duracion = 3000;
        const incremento = objetivo / (duracion / 16);
        
        const animarContador = () => {
            contador += incremento;
            
            if (contador < objetivo) {
                elementoContador.textContent = `+${Math.floor(contador)}`;
                requestAnimationFrame(animarContador);
            } else {
                elementoContador.textContent = `+${objetivo}`;
            }
        };
        
        setTimeout(() => {
            requestAnimationFrame(animarContador);
        }, 500);
    }
}

// INICIALIZACIÓN CORREGIDA
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM CARGADO - INICIANDO APP...');
    const contenedorDinamico = document.getElementById('contenido-dinamico');
    
    if (contenedorDinamico) {
        console.log('✅ CONTENEDOR DINÁMICO ENCONTRADO');
        const app = new RodriguezPeluqueriaApp();
        app.inicializar();
    } else {
        console.error('❌ NO SE ENCONTRÓ EL CONTENEDOR DINÁMICO');
    }
});