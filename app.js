
// =====================================================
// EVA - ENTORNO VIRTUAL DE APRENDIZAJE
// VERSION MEJORADA - FIREBASE + ACTIVIDADES + PROGRESO
// =====================================================

// FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyAeAEzuC5iXEA3xo512Z2KIymflHPTZABc",
    authDomain: "eva-plataforma-educativa-612ce.firebaseapp.com",
    projectId: "eva-plataforma-educativa-612ce",
    storageBucket: "eva-plataforma-educativa-612ce.firebasestorage.app",
    messagingSenderId: "580657115197",
    appId: "1:580657115197:web:566a81b68ae3504e86fa54"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

// MATERIAS: SE CARGAN DESDE js/data.js
const listaMaterias = typeof materias !== "undefined"
    ? materias
    : (typeof subjects !== "undefined" ? subjects : []);

let usuario = "";
let correoUsuario = "";
let progreso = {};
let calificaciones = {};
let respuestasPracticas = {};
let datosCargados = false;
let materiaSeleccionada = null;
let moduloSeleccionado = null;

const main = document.getElementById("main-content");

// =====================================================
// BANCO DE ACTIVIDADES POR MATERIA
// Cada materia tiene preguntas relacionadas con su tema.
// =====================================================

const actividades = [
    {
        pregunta: "¿Qué es un algoritmo?",
        opciones: ["Una secuencia ordenada de pasos", "Un componente físico", "Un programa para dibujar"],
        correcta: 0,
        explicacion: "Un algoritmo es una serie de pasos ordenados para resolver un problema.",
        verdadero: "Un algoritmo permite organizar los pasos para resolver un problema.",
        falso: "Un algoritmo solamente puede utilizarse en computadoras.",
        concepto: "Algoritmo",
        definicion: "Conjunto ordenado de instrucciones para resolver un problema.",
        reto: "Escribe los pasos de un algoritmo para calcular el promedio de tres calificaciones."
    },
    {
        pregunta: "¿Qué lenguaje se utiliza para estructurar el contenido de una página web?",
        opciones: ["HTML", "Excel", "Python únicamente"],
        correcta: 0,
        explicacion: "HTML organiza los elementos y el contenido de una página web.",
        verdadero: "HTML permite crear la estructura de una página web.",
        falso: "CSS es el lenguaje principal para almacenar datos en una página web.",
        concepto: "HTML",
        definicion: "Lenguaje de marcado utilizado para estructurar páginas web.",
        reto: "Describe cómo organizarías una página web para una institución educativa."
    },
    {
        pregunta: "¿Para qué sirve una base de datos?",
        opciones: ["Almacenar y organizar información", "Aumentar el brillo", "Editar fotografías"],
        correcta: 0,
        explicacion: "Una base de datos permite guardar, organizar, consultar y administrar información.",
        verdadero: "Una base de datos permite organizar información.",
        falso: "Una base de datos no permite realizar consultas.",
        concepto: "Base de datos",
        definicion: "Conjunto organizado de información que puede consultarse y actualizarse.",
        reto: "Diseña una pequeña tabla para registrar estudiantes, nombres y calificaciones."
    },
    {
        pregunta: "¿Cuál es una función de un sistema operativo?",
        opciones: ["Administrar los recursos del equipo", "Fabricar electricidad", "Crear conexiones físicas"],
        correcta: 0,
        explicacion: "El sistema operativo administra el hardware, los programas y los recursos del dispositivo.",
        verdadero: "El sistema operativo administra los recursos de una computadora.",
        falso: "Un sistema operativo no permite ejecutar aplicaciones.",
        concepto: "Sistema operativo",
        definicion: "Software que administra los recursos de un dispositivo.",
        reto: "Menciona tres tareas que realizas en una computadora y explica cómo interviene el sistema operativo."
    },
    {
        pregunta: "¿Qué identifica una dirección IP?",
        opciones: ["Un dispositivo dentro de una red", "El tamaño de una pantalla", "La marca de un teclado"],
        correcta: 0,
        explicacion: "La dirección IP identifica un dispositivo dentro de una red para permitir la comunicación.",
        verdadero: "Las direcciones IP permiten identificar dispositivos en una red.",
        falso: "Una dirección IP es un tipo de memoria RAM.",
        concepto: "Dirección IP",
        definicion: "Identificador numérico asignado a un dispositivo en una red.",
        reto: "Explica por qué los dispositivos conectados a una red necesitan identificarse."
    },
    {
        pregunta: "¿Qué se debe hacer primero ante una falla técnica?",
        opciones: ["Identificar y analizar el problema", "Desarmar todo inmediatamente", "Eliminar todos los archivos"],
        correcta: 0,
        explicacion: "Un diagnóstico adecuado permite encontrar la causa del problema antes de intervenir el equipo.",
        verdadero: "El diagnóstico ayuda a identificar la causa de una falla.",
        falso: "Siempre es necesario reemplazar todas las piezas cuando un equipo falla.",
        concepto: "Diagnóstico",
        definicion: "Proceso de identificación de la causa de un problema técnico.",
        reto: "Un computador no enciende. Escribe tres comprobaciones iniciales que realizarías de forma segura."
    },
    {
        pregunta: "¿Para qué sirve una hoja de cálculo?",
        opciones: ["Organizar datos y realizar cálculos", "Reparar componentes", "Instalar redes"],
        correcta: 0,
        explicacion: "Las hojas de cálculo permiten organizar datos, utilizar fórmulas y crear gráficos.",
        verdadero: "Una hoja de cálculo permite realizar operaciones matemáticas.",
        falso: "Las hojas de cálculo no permiten organizar información.",
        concepto: "Hoja de cálculo",
        definicion: "Herramienta digital para organizar datos y realizar operaciones.",
        reto: "Imagina una tabla de gastos mensuales. Escribe qué columnas incluirías y qué cálculo realizarías."
    },
    {
        pregunta: "¿Cuál es una buena práctica de ciberseguridad?",
        opciones: ["Utilizar contraseñas seguras", "Compartir contraseñas", "Abrir todos los enlaces desconocidos"],
        correcta: 0,
        explicacion: "Las contraseñas seguras y únicas ayudan a proteger las cuentas y la información.",
        verdadero: "La autenticación en dos pasos ayuda a proteger las cuentas.",
        falso: "Es seguro compartir una contraseña con cualquier persona.",
        concepto: "Ciberseguridad",
        definicion: "Prácticas y herramientas para proteger sistemas y datos digitales.",
        reto: "Escribe cinco recomendaciones para proteger una cuenta en internet."
    },
    {
        pregunta: "¿Qué es el aprendizaje automático?",
        opciones: ["Una técnica que permite aprender patrones a partir de datos", "Un tipo de teclado", "Un sistema de impresión"],
        correcta: 0,
        explicacion: "El aprendizaje automático permite que un sistema identifique patrones a partir de datos.",
        verdadero: "La inteligencia artificial puede utilizar datos para reconocer patrones.",
        falso: "La inteligencia artificial siempre funciona sin datos.",
        concepto: "Aprendizaje automático",
        definicion: "Método que permite a los sistemas aprender patrones a partir de datos.",
        reto: "Propón una situación cotidiana en la que la inteligencia artificial pueda ayudar."
    },
    {
        pregunta: "¿Qué significa ser un ciudadano digital responsable?",
        opciones: ["Respetar a otras personas y actuar responsablemente en internet", "Publicar datos privados", "Difundir información sin verificar"],
        correcta: 0,
        explicacion: "La ciudadanía digital implica respeto, responsabilidad y pensamiento crítico en los espacios digitales.",
        verdadero: "Debemos respetar la privacidad de otras personas en internet.",
        falso: "En internet no existen responsabilidades por nuestras acciones.",
        concepto: "Ciudadanía digital",
        definicion: "Participación responsable, segura y respetuosa en entornos digitales.",
        reto: "Escribe tres reglas para convivir respetuosamente en una comunidad virtual."
    },
    {
        pregunta: "¿Cuál es el resultado de 8 × 7?",
        opciones: ["56", "48", "64"],
        correcta: 0,
        explicacion: "Ocho multiplicado por siete es igual a cincuenta y seis.",
        verdadero: "La multiplicación es una operación matemática.",
        falso: "La división y la multiplicación son operaciones sin relación.",
        concepto: "Multiplicación",
        definicion: "Operación matemática que representa una suma repetida.",
        reto: "Crea un problema cotidiano que se resuelva utilizando una multiplicación."
    },
    {
        pregunta: "¿Cómo se calcula la velocidad media?",
        opciones: ["Distancia dividida para tiempo", "Tiempo dividido para masa", "Masa multiplicada por volumen"],
        correcta: 0,
        explicacion: "La velocidad media se calcula dividiendo la distancia recorrida para el tiempo empleado.",
        verdadero: "La velocidad relaciona la distancia recorrida con el tiempo.",
        falso: "La velocidad se mide únicamente en kilogramos.",
        concepto: "Velocidad",
        definicion: "Magnitud que relaciona la distancia recorrida con el tiempo.",
        reto: "Un vehículo recorre 100 kilómetros en 2 horas. Calcula su velocidad media."
    },
    {
        pregunta: "¿Qué permite la comprensión lectora?",
        opciones: ["Interpretar y entender un texto", "Contar palabras sin leer", "Cambiar el tamaño de una hoja"],
        correcta: 0,
        explicacion: "La comprensión lectora permite interpretar ideas, reconocer información y analizar textos.",
        verdadero: "Comprender un texto implica identificar sus ideas principales.",
        falso: "Leer consiste solamente en pronunciar palabras.",
        concepto: "Idea principal",
        definicion: "Información central que desarrolla un texto.",
        reto: "Escribe un párrafo breve y señala cuál sería su idea principal."
    },
    {
        pregunta: "¿Cuál es la traducción de 'Good morning'?",
        opciones: ["Buenos días", "Buenas noches", "Hasta luego"],
        correcta: 0,
        explicacion: "'Good morning' es una expresión que se utiliza para saludar por la mañana.",
        verdadero: "Hello es una forma de saludar en inglés.",
        falso: "Goodbye significa buenos días.",
        concepto: "Greeting",
        definicion: "A word or expression used to say hello to someone.",
        reto: "Escribe cinco saludos en inglés y su traducción al español."
    },
    {
        pregunta: "¿Qué es un emprendimiento?",
        opciones: ["Una iniciativa para desarrollar una idea o negocio", "Una operación matemática", "Un sistema operativo"],
        correcta: 0,
        explicacion: "Un emprendimiento transforma una idea en un proyecto que busca generar valor.",
        verdadero: "Un plan de negocios ayuda a organizar un emprendimiento.",
        falso: "Para emprender no es necesario identificar las necesidades de los clientes.",
        concepto: "Emprendimiento",
        definicion: "Iniciativa que busca desarrollar una idea y crear valor.",
        reto: "Propón una idea de negocio para resolver una necesidad de tu comunidad."
    }
];

// =====================================================
// UTILIDADES
// =====================================================

function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[caracter]));
}

function nombreMateria(materia) {
    return materia.nombre || materia.name || "Materia";
}

function modulosMateria(materia) {
    return materia.modulos || materia.modules || [];
}

function nombreModulo(modulo) {
    return typeof modulo === "string"
        ? modulo
        : (modulo.nombre || modulo.titulo || modulo.title || "Módulo");
}

function claveModulo(i, j) {
    return `${i}-${j}`;
}

function totalModulos() {
    return listaMaterias.reduce((total, materia) =>
        total + modulosMateria(materia).length, 0);
}

function totalCompletados() {
    return Object.values(progreso).filter(Boolean).length;
}

function porcentajeGeneral() {
    const total = totalModulos();
    return total ? Math.round(totalCompletados() / total * 100) : 0;
}

function mostrarMensaje(elemento, mensaje, error = false) {
    if (!elemento) return;
    elemento.textContent = mensaje;
    elemento.style.color = error ? "#ff7777" : "#35d6a0";
}

// =====================================================
// REGISTRO E INICIO DE SESIÓN
// =====================================================

function mostrarFormulario(tipo) {
    const login = document.getElementById("login-form");
    const registro = document.getElementById("register-form");

    if (login) login.style.display = tipo === "login" ? "block" : "none";
    if (registro) registro.style.display = tipo === "registro" ? "block" : "none";

    const mensajeLogin = document.getElementById("login-message");
    const mensajeRegistro = document.getElementById("register-message");

    if (mensajeLogin) mensajeLogin.textContent = "";
    if (mensajeRegistro) mensajeRegistro.textContent = "";
}

function mensajeErrorFirebase(error) {
    const errores = {
        "auth/email-already-in-use": "Este correo ya tiene una cuenta registrada.",
        "auth/invalid-email": "El correo electrónico no es válido.",
        "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
        "auth/user-not-found": "No existe una cuenta con ese correo.",
        "auth/wrong-password": "La contraseña es incorrecta.",
        "auth/invalid-credential": "El correo o la contraseña son incorrectos.",
        "auth/too-many-requests": "Demasiados intentos. Intenta más tarde.",
        "auth/network-request-failed": "Revisa tu conexión a internet."
    };

    return errores[error.code] || "Ocurrió un error. Intenta nuevamente.";
}

document.addEventListener("DOMContentLoaded", () => {
    const registroForm = document.getElementById("register-form");

    if (registroForm) {
        registroForm.addEventListener("submit", async event => {
            event.preventDefault();

            const nombre = document.getElementById("register-name").value.trim();
            const correo = document.getElementById("register-email").value.trim();
            const password = document.getElementById("register-password").value;
            const confirmacion = document.getElementById("register-confirm").value;
            const mensaje = document.getElementById("register-message");

            if (!nombre || !correo || !password || !confirmacion) {
                mostrarMensaje(mensaje, "Completa todos los campos.", true);
                return;
            }

            if (password.length < 6) {
                mostrarMensaje(mensaje, "La contraseña debe tener al menos 6 caracteres.", true);
                return;
            }

            if (password !== confirmacion) {
                mostrarMensaje(mensaje, "Las contraseñas no coinciden.", true);
                return;
            }

            try {
                mostrarMensaje(mensaje, "Creando tu cuenta...");

                const resultado = await auth.createUserWithEmailAndPassword(correo, password);

                await resultado.user.updateProfile({
                    displayName: nombre
                });

                await db.collection("usuarios").doc(resultado.user.uid).set({
                    nombre,
                    correo,
                    progreso: {},
                    calificaciones: {},
                    respuestasPracticas: {},
                    fechaRegistro: firebase.firestore.FieldValue.serverTimestamp()
                });

                usuario = nombre;
                correoUsuario = correo;
                progreso = {};
                calificaciones = {};
                respuestasPracticas = {};
                datosCargados = true;

                entrarPlataforma();

            } catch (error) {
                mostrarMensaje(mensaje, mensajeErrorFirebase(error), true);
            }
        });
    }

    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async event => {
            event.preventDefault();

            const correo = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;
            const mensaje = document.getElementById("login-message");

            if (!correo || !password) {
                mostrarMensaje(mensaje, "Escribe tu correo y contraseña.", true);
                return;
            }

            try {
                mostrarMensaje(mensaje, "Ingresando...");
                await auth.signInWithEmailAndPassword(correo, password);
            } catch (error) {
                mostrarMensaje(mensaje, mensajeErrorFirebase(error), true);
            }
        });
    }
});

// RECUPERAR CONTRASEÑA
async function recuperarPassword() {
    const correo = document.getElementById("login-email").value.trim();
    const mensaje = document.getElementById("login-message");

    if (!correo) {
        mostrarMensaje(mensaje, "Escribe tu correo para recuperar la contraseña.", true);
        return;
    }

    try {
        await auth.sendPasswordResetEmail(correo);
        mostrarMensaje(mensaje, "Te enviamos un correo para restablecer tu contraseña.");
    } catch (error) {
        mostrarMensaje(mensaje, mensajeErrorFirebase(error), true);
    }
}

// =====================================================
// CARGAR Y GUARDAR DATOS EN FIRESTORE
// =====================================================

async function cargarDatosUsuario(estudiante) {
    try {
        const referencia = db.collection("usuarios").doc(estudiante.uid);
        const documento = await referencia.get();

        if (documento.exists) {
            const datos = documento.data();

            usuario = datos.nombre || estudiante.displayName || "Estudiante";
            correoUsuario = datos.correo || estudiante.email || "";
            progreso = datos.progreso || {};
            calificaciones = datos.calificaciones || {};
            respuestasPracticas = datos.respuestasPracticas || {};
        } else {
            usuario = estudiante.displayName || "Estudiante";
            correoUsuario = estudiante.email || "";
            progreso = {};
            calificaciones = {};
            respuestasPracticas = {};

            await referencia.set({
                nombre: usuario,
                correo: correoUsuario,
                progreso,
                calificaciones,
                respuestasPracticas
            });
        }

        datosCargados = true;
        entrarPlataforma();

    } catch (error) {
        console.error("Error al cargar datos:", error);
        alert("No se pudieron cargar tus datos. Revisa tu conexión y las reglas de Firestore.");
    }
}

async function guardarDatos() {
    if (!auth.currentUser || !datosCargados) return;

    try {
        await db.collection("usuarios").doc(auth.currentUser.uid).set({
            nombre: usuario,
            correo: correoUsuario,
            progreso,
            calificaciones,
            respuestasPracticas,
            ultimaActualizacion: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
    } catch (error) {
        console.error("No se pudieron guardar los datos:", error);
        alert("No se pudo guardar tu progreso. Comprueba tu conexión.");
    }
}

// OBSERVAR SESIÓN
auth.onAuthStateChanged(estudiante => {
    if (estudiante) {
        datosCargados = false;
        cargarDatosUsuario(estudiante);
    } else {
        datosCargados = false;
        mostrarPantallaLogin();
    }
});

function mostrarPantallaLogin() {
    const pantalla = document.getElementById("login-screen");
    const aplicacion = document.getElementById("app");

    if (pantalla) pantalla.classList.remove("hidden");
    if (aplicacion) aplicacion.classList.add("hidden");
}

// =====================================================
// ENTRAR A EVA
// =====================================================

function entrarPlataforma() {
    const pantalla = document.getElementById("login-screen");
    const aplicacion = document.getElementById("app");
    const nombre = document.getElementById("user-name");

    if (pantalla) pantalla.classList.add("hidden");
    if (aplicacion) aplicacion.classList.remove("hidden");
    if (nombre) nombre.textContent = usuario;

    mostrarInicio();
}

// =====================================================
// MENÚ PRINCIPAL
// =====================================================

function mostrarInicio() {
    if (!main) return;

    const porcentaje = porcentajeGeneral();
    const completados = totalCompletados();
    const total = totalModulos();

    const tarjetas = listaMaterias.slice(0, 6).map((materia, i) => {
        const modulos = modulosMateria(materia);
        const hechos = modulos.filter((_, j) => progreso[claveModulo(i, j)]).length;
        const porcentajeMateria = modulos.length
            ? Math.round(hechos / modulos.length * 100)
            : 0;

        return `
            <article class="inicio-materia" onclick="mostrarModulos(${i})">
                <div class="materia-icono">${escapar(materia.icono || materia.icon || "📚")}</div>
                <h3>${escapar(nombreMateria(materia))}</h3>
                <p>${escapar(materia.description || "Explora los módulos de esta materia.")}</p>
                <div class="barra-progreso">
                    <div style="width:${porcentajeMateria}%"></div>
                </div>
                <small>${hechos} de ${modulos.length} módulos completados</small>
            </article>
        `;
    }).join("");

    main.innerHTML = `
        <section class="eva-inicio">
            <div class="eva-hero">
                <div class="eva-hero-texto">
                    <span class="eva-etiqueta">TU ESPACIO DE APRENDIZAJE</span>
                    <h1>¡Hola, ${escapar(usuario)}! 👋</h1>
                    <p>Aprende, practica y alcanza nuevas metas con EVA.</p>
                    <button class="eva-boton-principal" onclick="mostrarMaterias()">
                        Explorar mis materias →
                    </button>
                </div>
                <div class="eva-hero-ilustracion">
                    <div class="eva-orbita">🚀</div>
                    <div class="eva-flotante">💻</div>
                    <div class="eva-flotante">📚</div>
                    <div class="eva-flotante">🎓</div>
                </div>
            </div>

            <div class="eva-estadisticas">
                <div class="eva-estadistica">
                    <span>📚</span>
                    <strong>${listaMaterias.length}</strong>
                    <small>Materias</small>
                </div>
                <div class="eva-estadistica">
                    <span>📘</span>
                    <strong>${total}</strong>
                    <small>Módulos</small>
                </div>
                <div class="eva-estadistica">
                    <span>✅</span>
                    <strong>${completados}</strong>
                    <small>Completados</small>
                </div>
            </div>

            <section class="eva-progreso-panel">
                <div class="eva-progreso-circulo" style="--porcentaje:${porcentaje}%">
                    <strong>${porcentaje}%</strong>
                </div>
                <div class="eva-progreso-texto">
                    <h2>Tu progreso general</h2>
                    <p>Continúa avanzando. Cada módulo completado te acerca a tus certificados.</p>
                    <button onclick="mostrarProgreso()">Ver mi progreso</button>
                </div>
            </section>

            <section class="eva-seccion">
                <div class="eva-titulo-seccion">
                    <h2>Continúa aprendiendo</h2>
                    <button onclick="mostrarMaterias()">Ver todas las materias →</button>
                </div>
                <div class="eva-materias-grid">
                    ${tarjetas}
                </div>
            </section>

            <section class="eva-destacados">
                <h2>¡Tus próximas metas! 🌟</h2>
                <p>Completa los cinco módulos de una materia para obtener tu certificado.</p>
                <button onclick="mostrarDiplomas()">Ver mis certificados</button>
            </section>
        </section>
    `;
}

// =====================================================
// MOSTRAR LAS 15 MATERIAS
// =====================================================

function mostrarMaterias() {
    if (!main) return;

    main.innerHTML = `
        <section class="eva-seccion">
            <h1>📚 Mis materias</h1>
            <p>Selecciona una materia para descubrir sus cinco módulos.</p>
            <div class="eva-materias-grid">
                ${listaMaterias.map((materia, i) => {
                    const modulos = modulosMateria(materia);
                    const hechos = modulos.filter((_, j) => progreso[claveModulo(i, j)]).length;

                    return `
                        <article class="inicio-materia" onclick="mostrarModulos(${i})">
                            <div class="materia-icono">${escapar(materia.icono || materia.icon || "📚")}</div>
                            <h3>${escapar(nombreMateria(materia))}</h3>
                            <p>${escapar(materia.description || "")}</p>
                            <div class="barra-progreso">
                                <div style="width:${modulos.length ? hechos / modulos.length * 100 : 0}%"></div>
                            </div>
                            <small>${hechos}/${modulos.length} módulos completados</small>
                            <button class="btn-entrar">Ver módulos →</button>
                        </article>
                    `;
                }).join("")}
            </div>
        </section>
    `;
}

// =====================================================
// MOSTRAR LOS CINCO MÓDULOS
// =====================================================

function mostrarModulos(indiceMateria) {
    const materia = listaMaterias[indiceMateria];
    if (!materia || !main) return;

    const modulos = modulosMateria(materia);
    const hechos = modulos.filter((_, j) => progreso[claveModulo(indiceMateria, j)]).length;

    main.innerHTML = `
        <section class="eva-seccion">
            <button onclick="mostrarMaterias()">← Volver a materias</button>
            <h1>${escapar(materia.icono || materia.icon || "📚")} ${escapar(nombreMateria(materia))}</h1>
            <p>${escapar(materia.description || "")}</p>
            <p>Tu avance: ${hechos} de ${modulos.length} módulos completados.</p>

            <div class="eva-materias-grid">
                ${modulos.map((modulo, j) => {
                    const terminado = Boolean(progreso[claveModulo(indiceMateria, j)]);

                    return `
                        <article class="inicio-materia">
                            <span class="eva-etiqueta">MÓDULO ${j + 1}</span>
                            <h3>${escapar(nombreModulo(modulo))}</h3>
                            <p>${terminado ? "✅ Completado" : "🔓 Disponible"}</p>
                            <button onclick="abrirModulo(${indiceMateria},${j})">
                                ${terminado ? "Repasar módulo" : "Ingresar al módulo →"}
                            </button>
                        </article>
                    `;
                }).join("")}
            </div>

            ${hechos === modulos.length && modulos.length === 5 ? `
                <div class="eva-destacados">
                    <h2>🎓 ¡Felicidades!</h2>
                    <p>Has completado todos los módulos de esta materia.</p>
                    <button onclick="imprimirCertificado(${indiceMateria})">Obtener certificado</button>
                </div>
            ` : ""}
        </section>
    `;
}

// =====================================================
// ABRIR UN MÓDULO Y SUS ACTIVIDADES
// =====================================================

function abrirModulo(indiceMateria, indiceModulo) {
    const materia = listaMaterias[indiceMateria];
    if (!materia || !main) return;

    const modulos = modulosMateria(materia);
    const titulo = nombreModulo(modulos[indiceModulo]);
    const actividad = actividades[indiceMateria] || actividades[0];
    const clave = claveModulo(indiceMateria, indiceModulo);

    materiaSeleccionada = indiceMateria;
    moduloSeleccionado = indiceModulo;

    // El contenido y los retos se relacionan con la materia y el título del módulo.
    const variacion = indiceModulo + 1;
    const concepto = actividad.concepto;
    const pregunta = actividad.pregunta;

    main.innerHTML = `
        <section class="eva-leccion">
            <button onclick="mostrarModulos(${indiceMateria})">← Volver a módulos</button>

            <span class="eva-etiqueta">MÓDULO ${indiceModulo + 1} DE 5</span>
            <h1>${escapar(titulo)}</h1>
            <p class="leccion-intro">
                Bienvenido a esta unidad de ${escapar(nombreMateria(materia))}.
                Aprende los conceptos, analiza los ejemplos y demuestra lo que sabes.
            </p>

            <article class="leccion-contenido">
                <h2>🎯 Objetivo de aprendizaje</h2>
                <p>Comprender los fundamentos de <strong>${escapar(titulo)}</strong>,
                reconocer sus aplicaciones y utilizar lo aprendido para resolver situaciones prácticas.</p>
            </article>

            <article class="leccion-contenido">
                <h2>📖 Lección de aprendizaje</h2>
                <p><strong>${escapar(titulo)}</strong> forma parte de ${escapar(nombreMateria(materia))}.
                Para dominar este tema es importante identificar sus conceptos principales,
                comprender cómo funcionan y reconocer dónde se aplican.</p>
                <p>En esta unidad trabajarás con explicaciones, ejemplos y actividades.
                Lee cada apartado con atención y piensa cómo puedes aplicar lo aprendido
                en situaciones de la vida cotidiana.</p>
                <h3>Concepto clave: ${escapar(concepto)}</h3>
                <p>${escapar(actividad.definicion)}</p>
            </article>

            <article class="leccion-contenido">
                <h2>💡 Ejemplo práctico</h2>
                <p>Imagina una situación en la que necesitas aplicar
                <strong>${escapar(titulo)}</strong>. Primero identifica el problema,
                después selecciona los conocimientos necesarios y finalmente plantea una solución.</p>
                <p>La práctica te ayudará a comprender mejor el tema y a desarrollar habilidades
                que podrás utilizar en nuevos proyectos.</p>
            </article>

            <article class="leccion-contenido">
                <h2>🎬 Video de apoyo</h2>
                <p>Consulta una explicación audiovisual relacionada con este tema.</p>
                <div class="video-contenedor">
                    <iframe
                        src="https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(nombreMateria(materia) + " " + titulo + " explicación educativa")}"
                        title="Video educativo"
                        allowfullscreen
                        loading="lazy">
                    </iframe>
                </div>
                <p class="nota-video">Si el reproductor no muestra un video, utiliza el botón para buscar material educativo en YouTube.</p>
                <a class="btn-entrar"
                   href="https://www.youtube.com/results?search_query=${encodeURIComponent(nombreMateria(materia) + " " + titulo + " explicación educativa")}"
                   target="_blank" rel="noopener">
                   Buscar videos de este tema ↗
                </a>
            </article>

            <article class="leccion-contenido actividad-interactiva">
                <h2>🧠 Actividad 1: Selecciona la respuesta correcta</h2>
                <p>${escapar(pregunta)}</p>
                <div class="opciones-actividad">
                    ${actividad.opciones.map((opcion, i) => `
                        <label class="opcion-respuesta">
                            <input type="radio" name="respuesta-mc" value="${i}">
                            <span>${String.fromCharCode(65 + i)}. ${escapar(opcion)}</span>
                        </label>
                    `).join("")}
                </div>
            </article>

            <article class="leccion-contenido actividad-interactiva">
                <h2>✅ Actividad 2: Verdadero o falso</h2>
                <p>${escapar(actividad.verdadero)}</p>
                <label class="opcion-respuesta">
                    <input type="radio" name="respuesta-vf1" value="verdadero">
                    Verdadero
                </label>
                <label class="opcion-respuesta">
                    <input type="radio" name="respuesta-vf1" value="falso">
                    Falso
                </label>

                <hr>

                <p>${escapar(actividad.falso)}</p>
                <label class="opcion-respuesta">
                    <input type="radio" name="respuesta-vf2" value="verdadero">
                    Verdadero
                </label>
                <label class="opcion-respuesta">
                    <input type="radio" name="respuesta-vf2" value="falso">
                    Falso
                </label>
            </article>

            <article class="leccion-contenido actividad-interactiva">
                <h2>🔗 Actividad 3: Relaciona los conceptos</h2>
                <p>Selecciona la definición que corresponde a cada concepto.</p>

                <label>Concepto: ${escapar(concepto)}</label>
                <select id="relacion-1">
                    <option value="">Selecciona una definición</option>
                    <option value="incorrecto">Un elemento decorativo sin función</option>
                    <option value="correcto">${escapar(actividad.definicion)}</option>
                    <option value="incorrecto">Un dispositivo para imprimir documentos</option>
                </select>

                <label>Concepto: ${escapar(titulo)}</label>
                <select id="relacion-2">
                    <option value="">Selecciona una definición</option>
                    <option value="incorrecto">Un tema que no tiene aplicación práctica</option>
                    <option value="correcto">Contenido de aprendizaje que desarrolla conocimientos y habilidades.</option>
                    <option value="incorrecto">Un archivo que no puede modificarse</option>
                </select>
            </article>

            <article class="leccion-contenido actividad-interactiva">
                <h2>✍️ Actividad 4: Reto práctico</h2>
                <p>${escapar(actividad.reto)}</p>
                <textarea id="respuesta-practica"
                    rows="5"
                    placeholder="Escribe aquí tu respuesta...">${escapar(respuestasPracticas[clave] || "")}</textarea>
            </article>

            <div class="evaluacion-final">
                <h2>🏆 Evaluación del módulo</h2>
                <p>Responde las actividades y obtén al menos 7/10 puntos para completar el módulo.</p>
                <button onclick="evaluarModulo(${indiceMateria},${indiceModulo})">
                    Evaluar y guardar mi avance
                </button>
                <div id="resultado-evaluacion"></div>
            </div>
        </section>
    `;
}

// =====================================================
// EVALUAR ACTIVIDADES
// =====================================================

async function evaluarModulo(indiceMateria, indiceModulo) {
    const actividad = actividades[indiceMateria] || actividades[0];
    const clave = claveModulo(indiceMateria, indiceModulo);

    const seleccion = document.querySelector('input[name="respuesta-mc"]:checked');
    const vf1 = document.querySelector('input[name="respuesta-vf1"]:checked');
    const vf2 = document.querySelector('input[name="respuesta-vf2"]:checked');

    const relacion1 = document.getElementById("relacion-1");
    const relacion2 = document.getElementById("relacion-2");
    const practica = document.getElementById("respuesta-practica");
    const resultado = document.getElementById("resultado-evaluacion");

    if (!seleccion || !vf1 || !vf2 ||
        !relacion1.value || !relacion2.value ||
        !practica.value.trim()) {
        resultado.innerHTML = `
            <p style="color:#ffb45c">
                ⚠️ Completa todas las actividades antes de evaluar.
            </p>`;
        return;
    }

    let puntos = 0;

    if (Number(seleccion.value) === actividad.correcta) puntos += 3;
    if (vf1.value === "verdadero") puntos += 2;
    if (vf2.value === "falso") puntos += 2;
    if (relacion1.value === "correcto") puntos += 1.5;
    if (relacion2.value === "correcto") puntos += 1.5;

    puntos = Math.round(puntos);

    calificaciones[clave] = puntos;
    respuestasPracticas[clave] = practica.value.trim();

    if (puntos >= 7) {
        progreso[clave] = true;
        resultado.innerHTML = `
            <h2 style="color:#35d6a0">🎉 ¡Excelente trabajo!</h2>
            <p>Tu calificación es ${puntos}/10.</p>
            <p>Has aprobado y tu progreso ha sido guardado.</p>
            <button onclick="mostrarModulos(${indiceMateria})">
                Continuar
            </button>
        `;
    } else {
        resultado.innerHTML = `
            <h2 style="color:#ffb45c">Sigue practicando</h2>
            <p>Tu calificación es ${puntos}/10.</p>
            <p>Necesitas obtener al menos 7 puntos. Revisa la lección e inténtalo nuevamente.</p>
        `;
    }

    await guardarDatos();
}

// =====================================================
// MOSTRAR PROGRESO
// =====================================================

function mostrarProgreso() {
    if (!main) return;

    const porcentaje = porcentajeGeneral();

    main.innerHTML = `
        <section class="eva-seccion">
            <h1>📈 Mi progreso académico</h1>
            <div class="eva-progreso-panel">
                <div class="eva-progreso-circulo" style="--porcentaje:${porcentaje}%">
                    <strong>${porcentaje}%</strong>
                </div>
                <div class="eva-progreso-texto">
                    <h2>Avance general</h2>
                    <p>${totalCompletados()} de ${totalModulos()} módulos completados.</p>
                </div>
            </div>

            <div class="eva-materias-grid">
                ${listaMaterias.map((materia, i) => {
                    const modulos = modulosMateria(materia);
                    const hechos = modulos.filter((_, j) => progreso[claveModulo(i, j)]).length;
                    const porcentajeMateria = modulos.length
                        ? Math.round(hechos / modulos.length * 100)
                        : 0;

                    return `
                        <article class="inicio-materia">
                            <h3>${escapar(nombreMateria(materia))}</h3>
                            <p>${hechos} de ${modulos.length} módulos completados</p>
                            <div class="barra-progreso">
                                <div style="width:${porcentajeMateria}%"></div>
                            </div>
                            <strong>${porcentajeMateria}%</strong>
                        </article>
                    `;
                }).join("")}
            </div>
        </section>
    `;
}

// =====================================================
// CERTIFICADOS
// =====================================================

function mostrarDiplomas() {
    if (!main) return;

    main.innerHTML = `
        <section class="eva-seccion">
            <h1>🎓 Mis certificados</h1>
            <p>Completa los cinco módulos de una materia para desbloquear su certificado.</p>

            <div class="eva-materias-grid">
                ${listaMaterias.map((materia, i) => {
                    const modulos = modulosMateria(materia);
                    const completados = modulos.filter((_, j) => progreso[claveModulo(i, j)]).length;
                    const disponible = modulos.length === 5 && completados === 5;

                    return `
                        <article class="inicio-materia">
                            <div class="materia-icono">${disponible ? "🏆" : "🔒"}</div>
                            <h3>${escapar(nombreMateria(materia))}</h3>
                            <p>${completados}/5 módulos completados</p>
                            ${disponible
                                ? `<button onclick="imprimirCertificado(${i})">Ver certificado</button>`
                                : `<p>Completa los módulos restantes para desbloquearlo.</p>`
                            }
                        </article>
                    `;
                }).join("")}
            </div>
        </section>
    `;
}

function imprimirCertificado(indiceMateria) {
    const materia = listaMaterias[indiceMateria];
    if (!materia) return;

    const modulos = modulosMateria(materia);
    const completos = modulos.length === 5 &&
        modulos.every((_, j) => progreso[claveModulo(indiceMateria, j)]);

    if (!completos) {
        alert("Debes completar los cinco módulos para obtener el certificado.");
        return;
    }

    const ventana = window.open("", "_blank");

    if (!ventana) {
        alert("Permite las ventanas emergentes para imprimir tu certificado.");
        return;
    }

    ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Certificado EVA</title>
            <style>
                body {
                    font-family: Georgia, serif;
                    background: #f4f1ff;
                    padding: 35px;
                    text-align: center;
                }
                .certificado {
                    background: white;
                    border: 12px double #6558d9;
                    padding: 55px 25px;
                    max-width: 850px;
                    margin: auto;
                }
                h1 { color: #6558d9; font-size: 38px; }
                h2 { color: #20233c; }
                .nombre { font-size: 30px; color: #6558d9; }
                p { font-size: 18px; line-height: 1.7; }
                button {
                    margin-top: 25px;
                    padding: 12px 25px;
                    background: #6558d9;
                    color: white;
                    border: 0;
                    border-radius: 8px;
                    cursor: pointer;
                }
                @media print {
                    button { display: none; }
                    body { background: white; }
                }
            </style>
        </head>
        <body>
            <div class="certificado">
                <h1>🎓 EVA</h1>
                <h2>CERTIFICADO DE FINALIZACIÓN</h2>
                <p>Se certifica que</p>
                <div class="nombre">${escapar(usuario)}</div>
                <p>ha completado satisfactoriamente los cinco módulos de la materia:</p>
                <h2>${escapar(nombreMateria(materia))}</h2>
                <p>Reconocemos su esfuerzo, dedicación y compromiso con el aprendizaje.</p>
                <p>Fecha: ${new Date().toLocaleDateString("es-EC")}</p>
                <p><strong>Entorno Virtual de Aprendizaje - EVA</strong></p>
                <button onclick="window.print()">Imprimir / Guardar PDF</button>
            </div>
        </body>
        </html>
    `);

    ventana.document.close();
}

// =====================================================
// CERRAR SESIÓN
// =====================================================

async function cerrarSesion() {
    const confirmar = confirm("¿Deseas cerrar tu sesión de EVA?");
    if (!confirmar) return;

    try {
        await guardarDatos();
        await auth.signOut();
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
        alert("No se pudo cerrar la sesión. Intenta nuevamente.");
    }
}

// =====================================================
// FUNCIONES DISPONIBLES PARA LOS BOTONES DEL HTML
// =====================================================

window.mostrarFormulario = mostrarFormulario;
window.recuperarPassword = recuperarPassword;
window.mostrarInicio = mostrarInicio;
window.mostrarMaterias = mostrarMaterias;
window.mostrarModulos = mostrarModulos;
window.abrirModulo = abrirModulo;
window.evaluarModulo = evaluarModulo;
window.mostrarProgreso = mostrarProgreso;
window.mostrarDiplomas = mostrarDiplomas;
window.imprimirCertificado = imprimirCertificado;
window.cerrarSesion = cerrarSesion;
