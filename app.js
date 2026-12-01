// ======================================================
// EVA - ENTORNO VIRTUAL DE APRENDIZAJE
// SISTEMA EDUCATIVO COMPLETO
// ======================================================

// 1. CONEXIÓN CON FIREBASE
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

const materiasEVA = typeof materias !== "undefined"
    ? materias
    : subjects.map(m => ({
        ...m,
        nombre: m.name,
        icono: m.icon,
        modulos: m.modules
    }));

const main = document.getElementById("main-content");

let usuario = "";
let correo = "";
let progreso = {};
let calificaciones = {};
let respuestasPracticas = {};
let examenesFinales = {};
let puntos = 0;
let datosCargados = false;

let materiaActual = 0;
let moduloActual = 0;
let sopaActual = null;
let letrasSeleccionadas = [];

// ======================================================
// 2. CONTENIDO EDUCATIVO DE LAS 15 MATERIAS
// ======================================================

const contenidoMaterias = [

{
    palabras:["ALGORITMO","VARIABLE","CODIGO","LOGICA","DATO"],
    concepto:"Algoritmo",
    definicion:"Conjunto ordenado de pasos que permite resolver un problema.",
    pregunta:"¿Qué es un algoritmo?",
    opciones:["Una secuencia de pasos para resolver un problema","Una parte física del computador","Un programa para dibujar"],
    correcta:0,
    reto:"Escribe los pasos de un algoritmo para calcular el promedio de tres calificaciones.",
    video:"algoritmos y lógica de programación para principiantes"
},

{
    palabras:["HTML","CSS","WEB","ETIQUETA","ESTILO"],
    concepto:"HTML",
    definicion:"Lenguaje de marcado que permite organizar el contenido de una página web.",
    pregunta:"¿Qué tecnología organiza la estructura de una página web?",
    opciones:["HTML","Excel","Antivirus"],
    correcta:0,
    reto:"Describe cómo organizarías una página web para tu colegio.",
    video:"HTML y CSS desde cero español"
},

{
    palabras:["DATO","TABLA","SQL","CAMPO","REGISTRO"],
    concepto:"Base de datos",
    definicion:"Conjunto organizado de información que puede almacenarse, consultarse y actualizarse.",
    pregunta:"¿Para qué sirve una base de datos?",
    opciones:["Guardar y organizar información","Editar fotografías","Aumentar el volumen del computador"],
    correcta:0,
    reto:"Diseña una tabla de estudiantes con nombre, curso y calificación.",
    video:"bases de datos SQL básico español"
},

{
    palabras:["SISTEMA","PROCESO","MEMORIA","ARCHIVO","LINUX"],
    concepto:"Sistema operativo",
    definicion:"Software encargado de administrar los recursos de un dispositivo.",
    pregunta:"¿Cuál es una función del sistema operativo?",
    opciones:["Administrar los recursos del computador","Fabricar componentes","Crear electricidad"],
    correcta:0,
    reto:"Menciona tres actividades que realiza un sistema operativo.",
    video:"sistemas operativos explicación educativa"
},

{
    palabras:["RED","IP","ROUTER","WIFI","CONEXION"],
    concepto:"Dirección IP",
    definicion:"Identificador que permite reconocer un dispositivo dentro de una red.",
    pregunta:"¿Para qué sirve una dirección IP?",
    opciones:["Identificar un dispositivo en una red","Medir la pantalla","Guardar fotografías"],
    correcta:0,
    reto:"Explica por qué los dispositivos necesitan una red para compartir información.",
    video:"redes informáticas dirección IP español"
},

{
    palabras:["CPU","RAM","DISCO","TECLADO","SOPORTE"],
    concepto:"Diagnóstico técnico",
    definicion:"Proceso de revisión para encontrar la causa de una falla tecnológica.",
    pregunta:"¿Qué debemos hacer primero ante una falla técnica?",
    opciones:["Diagnosticar el problema","Desarmar todo sin revisar","Borrar los archivos"],
    correcta:0,
    reto:"Un computador no enciende. Escribe tres comprobaciones iniciales que realizarías.",
    video:"soporte técnico mantenimiento computadoras"
},

{
    palabras:["TEXTO","CELDA","FORMULA","GRAFICO","HOJA"],
    concepto:"Hoja de cálculo",
    definicion:"Herramienta que organiza datos en celdas y permite realizar operaciones.",
    pregunta:"¿Para qué sirve una hoja de cálculo?",
    opciones:["Organizar datos y realizar cálculos","Reparar pantallas","Configurar redes"],
    correcta:0,
    reto:"Crea una tabla imaginaria de gastos semanales y explica cómo sumarías sus valores.",
    video:"Excel básico fórmulas español"
},

{
    palabras:["CLAVE","VIRUS","PHISHING","FIREWALL","PRIVACIDAD"],
    concepto:"Ciberseguridad",
    definicion:"Conjunto de prácticas para proteger dispositivos, sistemas e información.",
    pregunta:"¿Cuál es una buena práctica de seguridad informática?",
    opciones:["Utilizar contraseñas seguras","Compartir contraseñas","Abrir cualquier enlace"],
    correcta:0,
    reto:"Escribe cinco consejos para proteger una cuenta personal.",
    video:"ciberseguridad para estudiantes español"
},

{
    palabras:["DATOS","ROBOT","PATRON","ENTRENAR","INTELIGENCIA"],
    concepto:"Aprendizaje automático",
    definicion:"Método que permite identificar patrones a partir de datos.",
    pregunta:"¿Qué permite el aprendizaje automático?",
    opciones:["Identificar patrones en los datos","Reparar cables","Aumentar la pantalla"],
    correcta:0,
    reto:"Propón una situación escolar en la que la inteligencia artificial pueda ayudar.",
    video:"inteligencia artificial aprendizaje automático español"
},

{
    palabras:["RESPETO","HUELLA","ETICA","DERECHOS","PRIVACIDAD"],
    concepto:"Ciudadanía digital",
    definicion:"Participación responsable, segura y respetuosa en los espacios digitales.",
    pregunta:"¿Qué significa ser responsable en internet?",
    opciones:["Respetar a las personas y cuidar la información","Publicar datos privados","Compartir noticias falsas"],
    correcta:0,
    reto:"Escribe tres reglas para convivir respetuosamente en internet.",
    video:"ciudadanía digital ética y privacidad"
},

{
    palabras:["SUMA","RESTA","FRACCION","ALGEBRA","ECUACION"],
    concepto:"Pensamiento matemático",
    definicion:"Capacidad de analizar situaciones y resolver problemas utilizando conceptos matemáticos.",
    pregunta:"¿Cuál es el resultado de 8 × 7?",
    opciones:["56","48","64"],
    correcta:0,
    reto:"Inventa un problema cotidiano que se resuelva con una multiplicación.",
    video:"matemáticas bachillerato ejercicios resueltos"
},

{
    palabras:["FUERZA","MASA","ENERGIA","TIEMPO","VELOCIDAD"],
    concepto:"Velocidad",
    definicion:"Magnitud que relaciona la distancia recorrida con el tiempo empleado.",
    pregunta:"¿Cómo se calcula la velocidad media?",
    opciones:["Distancia dividida para tiempo","Tiempo dividido para masa","Masa multiplicada por volumen"],
    correcta:0,
    reto:"Un vehículo recorre 100 km en 2 horas. Calcula su velocidad media.",
    video:"física movimiento velocidad leyes de Newton"
},

{
    palabras:["LECTURA","TEXTO","IDEA","VERBO","CUENTO"],
    concepto:"Idea principal",
    definicion:"Información central que desarrolla un texto.",
    pregunta:"¿Qué permite la comprensión lectora?",
    opciones:["Interpretar y entender un texto","Contar palabras sin comprender","Cambiar el tamaño de una hoja"],
    correcta:0,
    reto:"Escribe un párrafo y señala cuál es su idea principal.",
    video:"comprensión lectora lengua y literatura"
},

{
    palabras:["HELLO","BOOK","SCHOOL","FRIEND","WATER"],
    concepto:"Vocabulary",
    definicion:"Vocabulary significa vocabulario: conjunto de palabras de un idioma.",
    pregunta:"¿Qué significa Good morning?",
    opciones:["Buenos días","Buenas noches","Hasta luego"],
    correcta:0,
    reto:"Escribe cinco saludos en inglés con su traducción.",
    video:"English vocabulary beginner español"
},

{
    palabras:["IDEA","CLIENTE","VENTA","COSTO","NEGOCIO"],
    concepto:"Emprendimiento",
    definicion:"Iniciativa que transforma una idea en un proyecto que busca crear valor.",
    pregunta:"¿Qué es un emprendimiento?",
    opciones:["Una iniciativa para desarrollar una idea y crear valor","Una operación matemática","Un sistema operativo"],
    correcta:0,
    reto:"Propón un pequeño negocio que resuelva una necesidad de tu comunidad.",
    video:"emprendimiento plan de negocios para estudiantes"
}

];

// ======================================================
// 3. FUNCIONES GENERALES
// ======================================================

function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, letra => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#039;"
    }[letra]));
}

function nombreMateria(m) {
    return m.nombre || m.name || "Materia";
}

function listaModulos(m) {
    return m.modulos || m.modules || [];
}

function nombreModulo(m) {
    return typeof m === "string"
        ? m
        : m.nombre || m.titulo || m.title || "Módulo";
}

function clave(i,j) {
    return `${i}-${j}`;
}

function totalModulos() {
    return materiasEVA.reduce((total,m) => total + listaModulos(m).length, 0);
}

function modulosCompletados() {
    return Object.values(progreso).filter(Boolean).length;
}

function porcentajeGeneral() {
    return totalModulos()
        ? Math.round(modulosCompletados() / totalModulos() * 100)
        : 0;
}

function aviso(mensaje) {
    let caja = document.getElementById("eva-aviso");

    if (!caja) {
        caja = document.createElement("div");
        caja.id = "eva-aviso";
        caja.style.cssText = `
            position:fixed;
            bottom:20px;
            left:50%;
            transform:translateX(-50%);
            background:#203b50;
            color:white;
            padding:15px 22px;
            border-radius:12px;
            z-index:99999;
            box-shadow:0 5px 25px #0008;
            max-width:90%;
            text-align:center;
        `;
        document.body.appendChild(caja);
    }

    caja.textContent = mensaje;
    caja.style.display = "block";

    clearTimeout(window.evaAvisoTimer);

    window.evaAvisoTimer = setTimeout(() => {
        caja.style.display = "none";
    }, 3500);
}

function guardarLocal() {
    localStorage.setItem("eva_progreso", JSON.stringify(progreso));
    localStorage.setItem("eva_calificaciones", JSON.stringify(calificaciones));
    localStorage.setItem("eva_puntos", String(puntos));
}

async function guardarDatos() {
    guardarLocal();

    if (!auth.currentUser || !datosCargados) return;

    try {
        await db.collection("usuarios")
            .doc(auth.currentUser.uid)
            .set({
                nombre:usuario,
                correo:correo,
                progreso:progreso,
                calificaciones:calificaciones,
respuestasPracticas:respuestasPracticas,
examenesFinales:examenesFinales,
puntos:puntos,
                ultimaActualizacion:firebase.firestore.FieldValue.serverTimestamp()
            }, {merge:true});
    } catch(error) {
        console.error(error);
        aviso("No se pudo guardar en la nube. Revisa tu conexión.");
    }
}

// ======================================================
// 4. DISEÑO VISUAL DE EVA
// ======================================================

(function instalarDiseno() {

    const estilo = document.createElement("style");

    estilo.textContent = `

    #app {
        background:
        radial-gradient(circle at 90% 5%, #30245c, transparent 32%),
        linear-gradient(145deg,#080d1b,#101b35) !important;
        color:#f5f6ff;
    }

    #main-content {
        max-width:1250px;
        margin:auto;
        padding:22px 17px 50px;
    }

    .eva-encabezado {
        display:flex;
        justify-content:space-between;
        align-items:center;
        margin-bottom:22px;
        gap:12px;
    }

    .eva-logo {
        font-size:25px;
        font-weight:900;
        letter-spacing:3px;
    }

    .eva-logo span {
        color:#46d8e9;
    }

    .eva-etiqueta {
        background:#252f50;
        padding:9px 14px;
        border-radius:30px;
        font-size:12px;
        border:1px solid #48577d;
    }

    .eva-portada {
        background:linear-gradient(120deg,#382a7c,#292d67,#176879);
        padding:32px;
        border-radius:25px;
        display:grid;
        grid-template-columns:1.5fr .5fr;
        align-items:center;
        gap:15px;
        box-shadow:0 15px 40px #0005;
    }

    .eva-portada h1 {
        font-size:clamp(28px,5vw,43px);
        margin:12px 0;
    }

    .eva-portada p {
        color:#e0e6ff;
        line-height:1.6;
    }

    .eva-portada-icono {
        font-size:100px;
        text-align:center;
    }

    .eva-boton {
        background:linear-gradient(100deg,#8b70ff,#42c5e0);
        border:0;
        padding:12px 18px;
        border-radius:12px;
        color:white;
        font-weight:bold;
        cursor:pointer;
        margin-top:8px;
    }

    .eva-boton-secundario {
        background:#283858;
        border:1px solid #53658b;
        padding:11px 15px;
        border-radius:12px;
        color:white;
        cursor:pointer;
    }

    .eva-estadisticas {
        display:grid;
        grid-template-columns:repeat(4,1fr);
        gap:12px;
        margin:18px 0;
    }

    .eva-estadistica {
        background:linear-gradient(145deg,#192642,#111a2e);
        border:1px solid #2d3e62;
        border-radius:18px;
        padding:17px;
    }

    .eva-estadistica strong {
        display:block;
        font-size:29px;
        margin:8px 0;
    }

    .eva-suave {
        color:#aebbd4;
        font-size:13px;
    }

    .eva-panel {
        background:linear-gradient(145deg,#192642,#111a2e);
        border:1px solid #2d3e62;
        border-radius:20px;
        padding:20px;
        margin:15px 0;
    }

    .eva-progreso-flex {
        display:flex;
        align-items:center;
        gap:20px;
    }

    .eva-circulo {
        width:105px;
        height:105px;
        flex-shrink:0;
        border-radius:50%;
        display:grid;
        place-items:center;
        background:conic-gradient(#42d7e8 var(--avance),#34405d 0);
        position:relative;
    }

    .eva-circulo:before {
        content:"";
        position:absolute;
        inset:9px;
        background:#192642;
        border-radius:50%;
    }

    .eva-circulo b {
        z-index:1;
        font-size:23px;
    }

    .eva-titulo {
        margin:28px 0 14px;
        font-size:22px;
    }

    .eva-grid {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:14px;
    }

    .eva-tarjeta {
        background:linear-gradient(145deg,#192642,#111a2e);
        border:1px solid #304267;
        border-radius:19px;
        padding:18px;
        cursor:pointer;
        transition:.2s;
    }

    .eva-tarjeta:hover {
        transform:translateY(-4px);
        border-color:#927bff;
    }

    .eva-icono-materia {
        font-size:34px;
        margin-bottom:9px;
    }

    .eva-tarjeta h3 {
        font-size:16px;
        margin:6px 0;
    }

    .eva-barra {
        height:8px;
        background:#303e5d;
        border-radius:20px;
        overflow:hidden;
        margin:12px 0 7px;
    }

    .eva-barra span {
        height:100%;
        display:block;
        background:linear-gradient(90deg,#8b70ff,#42d7e8);
    }

    .eva-modulo {
        background:linear-gradient(145deg,#192642,#111a2e);
        border:1px solid #304267;
        border-radius:18px;
        padding:19px;
    }

    .eva-leccion {
        background:linear-gradient(145deg,#192642,#111a2e);
        border:1px solid #304267;
        border-radius:18px;
        padding:20px;
        margin:15px 0;
    }

    .eva-leccion p {
        color:#d4def1;
        line-height:1.7;
    }

    .eva-opcion {
        display:flex;
        gap:10px;
        padding:12px;
        border:1px solid #405274;
        background:#1b2946;
        border-radius:12px;
        margin:9px 0;
        cursor:pointer;
    }

    .eva-opcion:has(input:checked) {
        border-color:#927bff;
        background:#302c61;
    }

    .eva-area,.eva-select {
        width:100%;
        box-sizing:border-box;
        background:#0e172b;
        color:white;
        border:1px solid #465879;
        padding:13px;
        border-radius:12px;
        margin:9px 0;
    }

    .eva-area {
        min-height:110px;
    }

    .eva-palabras {
        display:grid;
        grid-template-columns:repeat(10,minmax(22px,1fr));
        gap:4px;
        max-width:420px;
        margin:15px auto;
    }

    .eva-letra {
        aspect-ratio:1;
        border:1px solid #405274;
        border-radius:7px;
        background:#1b2946;
        color:white;
        font-weight:bold;
        cursor:pointer;
    }

    .eva-letra.seleccionada {
        background:#7963e9;
    }

    .eva-lista-palabras {
        display:flex;
        flex-wrap:wrap;
        gap:8px;
        justify-content:center;
    }

    .eva-palabra {
        background:#293957;
        padding:7px 11px;
        border-radius:20px;
        font-size:12px;
    }

    .eva-palabra.encontrada {
        background:#15594e;
        text-decoration:line-through;
    }

    .eva-video {
        display:inline-block;
        background:#d93649;
        color:white;
        text-decoration:none;
        padding:13px 17px;
        border-radius:12px;
        font-weight:bold;
    }

    .eva-resultado {
        padding:15px;
        background:#173b3b;
        border-radius:12px;
        margin-top:13px;
    }

    .eva-volver {
        background:#283858;
        color:white;
        border:1px solid #52658b;
        padding:10px 15px;
        border-radius:11px;
        margin-bottom:15px;
        cursor:pointer;
    }

    .eva-certificado {
        background:white;
        color:#27213d;
        border:10px double #7863db;
        padding:35px;
        text-align:center;
        border-radius:10px;
        max-width:750px;
        margin:20px auto;
    }

    .eva-certificado h1 {
        color:#6558d9;
    }

    @media(max-width:760px) {
        .eva-portada {
            grid-template-columns:1fr;
            padding:22px;
        }

        .eva-portada-icono {
            display:none;
        }

        .eva-estadisticas {
            grid-template-columns:repeat(2,1fr);
        }

        .eva-grid {
            grid-template-columns:repeat(2,minmax(0,1fr));
        }
    }

    @media(max-width:430px) {
        .eva-grid {
            grid-template-columns:1fr;
        }

        .eva-progreso-flex {
            align-items:flex-start;
        }

        .eva-circulo {
            width:82px;
            height:82px;
        }
    }

    @media print {
        body * {
            visibility:hidden;
        }

        .eva-certificado,.eva-certificado * {
            visibility:visible;
        }

        .eva-certificado {
            position:absolute;
            top:0;
            left:0;
            width:100%;
        }
    }
    `;

    document.head.appendChild(estilo);

})();


 // ======================================================
 // 5. REGISTRO E INICIO DE SESIÓN
 // ======================================================

document.addEventListener("DOMContentLoaded", () => {

    // REGISTRO
    const registro = document.getElementById("register-form");

    if (registro) {
        registro.addEventListener("submit", async (e) => {
            e.preventDefault();

            const nombre = document.getElementById("register-name").value.trim();
            const email = document.getElementById("register-email").value.trim();
            const password = document.getElementById("register-password").value;
            const confirmacion = document.getElementById("register-confirm").value;

            if (!nombre || !email || !password || !confirmacion) {
                mensajeFormulario("register-message", "Completa todos los campos.", true);
                return;
            }

            if (password.length < 6) {
                mensajeFormulario("register-message", "La contraseña debe tener al menos 6 caracteres.", true);
                return;
            }

            if (password !== confirmacion) {
                mensajeFormulario("register-message", "Las contraseñas no coinciden.", true);
                return;
            }

            try {
                mensajeFormulario("register-message", "Creando tu cuenta...");

                const cuenta = await auth.createUserWithEmailAndPassword(
                    email,
                    password
                );

                await cuenta.user.updateProfile({
                    displayName: nombre
                });

                await db.collection("usuarios").doc(cuenta.user.uid).set({
                    nombre: nombre,
                    correo: email,
                    progreso: {},
                    calificaciones: {},
                    respuestasPracticas: {},
                    examenesFinales: {},
                    puntos: 0,
                    fechaRegistro: firebase.firestore.FieldValue.serverTimestamp()
                });

                mensajeFormulario("register-message", "¡Cuenta creada correctamente!");

            } catch (error) {
                mensajeFormulario("register-message", traducirError(error), true);
            }
        });
    }

    // INICIO DE SESIÓN
    const login = document.getElementById("login-form");

    if (login) {
        login.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;

            if (!email || !password) {
                mensajeFormulario("login-message", "Escribe tu correo y contraseña.", true);
                return;
            }

            try {
                mensajeFormulario("login-message", "Ingresando a EVA...");

                await auth.signInWithEmailAndPassword(email, password);

            } catch (error) {
                mensajeFormulario("login-message", traducirError(error), true);
            }
        });
    }

});

// MENSAJES
function mensajeFormulario(id, texto, error = false) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = texto;
        elemento.style.color = error ? "#ff879b" : "#63e7bd";
    }
}

// TRADUCIR ERRORES
function traducirError(error) {
    const errores = {
        "auth/email-already-in-use": "Este correo ya está registrado.",
        "auth/invalid-email": "El correo no es válido.",
        "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
        "auth/user-not-found": "No existe una cuenta con ese correo.",
        "auth/wrong-password": "La contraseña es incorrecta.",
        "auth/invalid-credential": "Correo o contraseña incorrectos.",
        "auth/too-many-requests": "Demasiados intentos. Inténtalo más tarde.",
        "auth/network-request-failed": "Revisa tu conexión a internet."
    };

    return errores[error.code] || "Ocurrió un error: " + error.message;
}

// CAMBIAR ENTRE FORMULARIOS
function mostrarFormulario(tipo) {
    const login = document.getElementById("login-form");
    const registro = document.getElementById("register-form");

    if (!login || !registro) return;

    if (tipo === "registro") {
        login.classList.add("hidden");
        registro.classList.remove("hidden");
    } else {
        registro.classList.add("hidden");
        login.classList.remove("hidden");
    }
}

// RECUPERAR CONTRASEÑA
async function recuperarPassword() {
    const email = document.getElementById("login-email")?.value.trim();

    if (!email) {
        mensajeFormulario("login-message", "Escribe tu correo primero.", true);
        return;
    }

    try {
        await auth.sendPasswordResetEmail(email);
        mensajeFormulario("login-message", "Te enviamos un correo para recuperar tu contraseña.");
    } catch (error) {
        mensajeFormulario("login-message", traducirError(error), true);
    }
}

// ======================================================
// 6. CARGAR CUENTA DEL ESTUDIANTE
// ======================================================


auth.onAuthStateChanged(async estudiante => {

    if (!estudiante) {
        datosCargados = false;

        document.getElementById("login-screen")?.classList.remove("hidden");
        document.getElementById("app")?.classList.add("hidden");

        return;
    }

    try {
        const documento = await db.collection("usuarios")
            .doc(estudiante.uid)
            .get();

        const datos = documento.exists ? documento.data() : {};

        usuario = datos.nombre || estudiante.displayName || "Estudiante";
        correo = datos.correo || estudiante.email || "";

        progreso = datos.progreso || {};
        calificaciones = datos.calificaciones || {};
        respuestasPracticas = datos.respuestasPracticas || {};
        examenesFinales = datos.examenesFinales || {};
        puntos = Number(datos.puntos) || 0;

        datosCargados = true;

        if (!documento.exists) {
            await db.collection("usuarios").doc(estudiante.uid).set({
                nombre: usuario,
                correo: correo,
                progreso: {},
                calificaciones: {},
                respuestasPracticas: {},
                examenesFinales: {},
                puntos: 0
            });
        }

        document.getElementById("login-screen")?.classList.add("hidden");
        document.getElementById("app")?.classList.remove("hidden");

        const nombreElemento = document.getElementById("user-name");

        if (nombreElemento) {
            nombreElemento.textContent = usuario;
        }

        mostrarInicio();

    } catch(error) {
        console.error(error);
        aviso("No se pudieron cargar tus datos. Revisa tu conexión.");
    }

});

// ======================================================
// 7. PANTALLA PRINCIPAL
// ======================================================

function mostrarInicio() {

    const porcentaje = porcentajeGeneral();
    const completados = modulosCompletados();

    main.innerHTML = `

    <div class="eva-encabezado">
        <div class="eva-logo">EVA<span> ●</span></div>
        <div class="eva-etiqueta">✦ Entorno Virtual de Aprendizaje</div>
    </div>

    <section class="eva-portada">

        <div>
            <small>APRENDE · PRACTICA · SUPÉRATE</small>

            <h1>¡Hola, ${escapar(usuario)}! 👋</h1>

            <p>
                Bienvenido a tu espacio educativo.
                Descubre nuevos conocimientos, realiza actividades,
                supera desafíos y alcanza tus metas.
            </p>

            <button class="eva-boton" onclick="mostrarMaterias()">
                Explorar mis materias →
            </button>
        </div>

        <div class="eva-portada-icono">🚀📚</div>

    </section>

    <section class="eva-estadisticas">

        <div class="eva-estadistica">
            <div>📚</div>
            <strong>${materiasEVA.length}</strong>
            <span class="eva-suave">Materias disponibles</span>
        </div>

        <div class="eva-estadistica">
            <div>📖</div>
            <strong>${totalModulos()}</strong>
            <span class="eva-suave">Módulos educativos</span>
        </div>

        <div class="eva-estadistica">
            <div>✅</div>
            <strong>${completados}</strong>
            <span class="eva-suave">Módulos completados</span>
        </div>

        <div class="eva-estadistica">
            <div>⭐</div>
            <strong>${puntos}</strong>
            <span class="eva-suave">Puntos ganados</span>
        </div>

    </section>

    <section class="eva-panel">

        <div class="eva-progreso-flex">

            <div class="eva-circulo" style="--avance:${porcentaje}%">
                <b>${porcentaje}%</b>
            </div>

            <div>
                <h2>Mi progreso general</h2>

                <p class="eva-suave">
                    Has completado ${completados} de ${totalModulos()} módulos.
                    Continúa aprendiendo para desbloquear tus certificados.
                </p>

                <button class="eva-boton-secundario" onclick="mostrarProgreso()">
                    Ver mi progreso
                </button>
            </div>

        </div>

    </section>

    <h2 class="eva-titulo">📚 Explora tus materias</h2>

    <section class="eva-grid">

        ${materiasEVA.map((m,i) => {

            const mods = listaModulos(m);

            const hechos = mods.filter((_,j) => progreso[clave(i,j)]).length;

            const porcentajeMateria = mods.length
                ? Math.round(hechos / mods.length * 100)
                : 0;

            return `

            <article class="eva-tarjeta" onclick="mostrarModulos(${i})">

                <div class="eva-icono-materia">
                    ${escapar(m.icono || m.icon || "📚")}
                </div>

                <h3>${escapar(nombreMateria(m))}</h3>

                <p class="eva-suave">
                    ${escapar(m.description || "Explora y aprende nuevos conocimientos.")}
                </p>

                <div class="eva-barra">
                    <span style="width:${porcentajeMateria}%"></span>
                </div>

                <small class="eva-suave">
                    ${hechos}/${mods.length} módulos completados
                </small>

            </article>

            `;

        }).join("")}

    </section>

    <section class="eva-panel">
        <h2>🏆 Tus próximos logros</h2>

        <p class="eva-suave">
            Completa los módulos, consigue puntos y desbloquea
            certificados que demuestren tus aprendizajes.
        </p>

        <button class="eva-boton" onclick="mostrarDiplomas()">
            Ver mis certificados
        </button>
    </section>

    `;

}

// ======================================================
// 8. LISTA DE MATERIAS
// ======================================================

function mostrarMaterias() {

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarInicio()">← Inicio</button>

    <h1>📚 Mis 15 materias</h1>

    <p class="eva-suave">
        Selecciona una materia para descubrir sus cinco módulos.
    </p>

    <section class="eva-grid">

        ${materiasEVA.map((m,i) => {

            const mods = listaModulos(m);

            const hechos = mods.filter((_,j) => progreso[clave(i,j)]).length;

            return `

            <article class="eva-tarjeta" onclick="mostrarModulos(${i})">

                <div class="eva-icono-materia">
                    ${escapar(m.icono || m.icon || "📚")}
                </div>

                <h3>${escapar(nombreMateria(m))}</h3>

                <p class="eva-suave">${escapar(m.description || "")}</p>

                <div class="eva-barra">
                    <span style="width:${hechos / mods.length * 100}%"></span>
                </div>

                <small class="eva-suave">
                    ${hechos} de ${mods.length} módulos
                </small>

            </article>

            `;

        }).join("")}

    </section>

    `;

}

// ======================================================
// 9. MÓDULOS DE CADA MATERIA
// ======================================================

function mostrarModulos(i) {

    const materia = materiasEVA[i];
    const modulos = listaModulos(materia);

    const hechos = modulos.filter((_,j) => progreso[clave(i,j)]).length;

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarMaterias()">← Volver a materias</button>

    <h1>${escapar(materia.icono || materia.icon || "📚")} ${escapar(nombreMateria(materia))}</h1>

    <p class="eva-suave">
        Avance de la materia: ${hechos} de ${modulos.length} módulos.
    </p>

    <section class="eva-grid">

        ${modulos.map((modulo,j) => {

            const completado = progreso[clave(i,j)];

            return `

            <article class="eva-modulo">

                <span class="eva-etiqueta">MÓDULO ${j+1}</span>

                <h3>${escapar(nombreModulo(modulo))}</h3>

                <p class="eva-suave">
                    ${completado ? "✅ Módulo completado" : "🔓 Disponible para aprender"}
                </p>

                <button class="eva-boton" onclick="abrirModulo(${i},${j})">
                    ${completado ? "Repasar módulo" : "Comenzar módulo →"}
                </button>

            </article>

            `;

        }).join("")}

    </section>

    ${hechos === 5 ? `
    <section class="eva-panel">

        ${examenesFinales[i]?.aprobado ? `

            <h2>🏆 ¡Examen final aprobado!</h2>

            <p>Ya puedes obtener tu certificado.</p>

            <button class="eva-boton" onclick="imprimirCertificado(${i})">
                Ver e imprimir certificado
            </button>

        ` : `

            <h2>🎓 ¡Completaste los cinco módulos!</h2>

            <p>Ahora debes aprobar el examen final de esta materia.</p>

            <button class="eva-boton" onclick="mostrarExamenFinal(${i})">
                Presentar examen final →
            </button>

        `}

    </section>
` : ""}
    `;

}

// ======================================================
// 10. CREAR SOPA DE LETRAS
// ======================================================

function crearSopa(palabras) {

    const tamano = 10;

    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

    const tablero = Array.from(
        {length:tamano},
        () => Array(tamano).fill("")
    );

    const colocadas = [];

    palabras.slice(0,6).forEach(palabra => {

        let colocada = false;

        for (let intento=0; intento<100 && !colocada; intento++) {

            const horizontal = Math.random() > 0.5;

            const fila = Math.floor(
                Math.random() * (horizontal ? tamano : tamano-palabra.length+1)
            );

            const columna = Math.floor(
                Math.random() * (horizontal ? tamano-palabra.length+1 : tamano)
            );

            let libre = true;

            for (let k=0; k<palabra.length; k++) {

                const f = fila + (horizontal ? 0 : k);
                const c = columna + (horizontal ? k : 0);

                if (tablero[f][c] && tablero[f][c] !== palabra[k]) {
                    libre = false;
                }

            }

            if (libre) {

                for (let k=0; k<palabra.length; k++) {

                    const f = fila + (horizontal ? 0 : k);
                    const c = columna + (horizontal ? k : 0);

                    tablero[f][c] = palabra[k];

                }

                colocadas.push(palabra);
                colocada = true;

            }

        }

    });

    for (let f=0; f<tamano; f++) {
        for (let c=0; c<tamano; c++) {

            if (!tablero[f][c]) {
                tablero[f][c] = letras[Math.floor(Math.random()*letras.length)];
            }

        }
    }

    return {
        tablero,
        palabras:colocadas,
        encontradas:[]
    };

}

function dibujarSopa() {

    const contenedor = document.getElementById("eva-sopa");

    if (!contenedor || !sopaActual) return;

    contenedor.innerHTML = `

        <div class="eva-palabras">

            ${sopaActual.tablero.map((fila,f) =>
                fila.map((letra,c) => `

                    <button
                        class="eva-letra ${letrasSeleccionadas.some(p=>p.f===f&&p.c===c)?"seleccionada":""}"
                        onclick="seleccionarLetra(${f},${c})"
                    >
                        ${letra}
                    </button>

                `).join("")
            ).join("")}

        </div>

        <div class="eva-lista-palabras">

            ${sopaActual.palabras.map(p => `

                <span class="eva-palabra ${sopaActual.encontradas.includes(p)?"encontrada":""}">
                    ${p}
                </span>

            `).join("")}

        </div>

        <p class="eva-suave" style="text-align:center">
            Selecciona la primera y la última letra de una palabra.
        </p>

    `;

}

function seleccionarLetra(f,c) {

    letrasSeleccionadas.push({f,c});

    if (letrasSeleccionadas.length === 2) {

        const a = letrasSeleccionadas[0];
        const b = letrasSeleccionadas[1];

        let palabra = "";

        const df = Math.sign(b.f-a.f);
        const dc = Math.sign(b.c-a.c);

        if (a.f === b.f || a.c === b.c) {

            let fila = a.f;
            let columna = a.c;

            while (true) {

                palabra += sopaActual.tablero[fila][columna];

                if (fila === b.f && columna === b.c) break;

                fila += df;
                columna += dc;

            }

        }

        const inversa = palabra.split("").reverse().join("");

        const encontrada = sopaActual.palabras.find(p =>
            !sopaActual.encontradas.includes(p) &&
            (p === palabra || p === inversa)
        );

        if (encontrada) {

            sopaActual.encontradas.push(encontrada);
            aviso("¡Encontraste "+encontrada+"!");

        } else {

            aviso("Inténtalo nuevamente.");

        }

        letrasSeleccionadas = [];

    }

    dibujarSopa();

    if (sopaActual.encontradas.length === sopaActual.palabras.length) {
        aviso("¡Excelente! Completaste la sopa de letras.");
    }

}

// ======================================================
// 11. ABRIR UN MÓDULO
// ======================================================

function abrirModulo(i,j) {

    materiaActual = i;
    moduloActual = j;

    const materia = materiasEVA[i];

    const titulo = nombreModulo(listaModulos(materia)[j]);

    const contenido = contenidoMaterias[i];

    const key = clave(i,j);

    // Adaptar vocabulario y consigna al tema concreto del módulo.
    const palabrasTema = titulo.toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .split(/[^A-Z]+/)
        .filter(p => p.length >= 3);

    const palabras = [...new Set([...palabrasTema,...contenido.palabras])].slice(0,6);

    sopaActual = crearSopa(palabras);
    letrasSeleccionadas = [];

    const pregunta = [
        `¿Qué concepto es fundamental para comprender ${titulo.toLowerCase()}?`,
        `¿Cuál es la utilidad de ${contenido.concepto} al estudiar ${titulo.toLowerCase()}?`,
        `¿Qué opción representa una aplicación correcta de ${titulo.toLowerCase()}?`,
        `¿Qué conocimiento ayuda a resolver una situación relacionada con ${titulo.toLowerCase()}?`,
        `¿Qué idea debes recordar al desarrollar ${titulo.toLowerCase()}?`
    ][j];

    const video = encodeURIComponent(
        contenido.video + " " + titulo
    );

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarModulos(${i})">
        ← Volver a módulos
    </button>

    <span class="eva-etiqueta">
        MATERIA ${i+1} · MÓDULO ${j+1}
    </span>

    <h1>${escapar(titulo)}</h1>

    <p class="eva-suave">${escapar(nombreMateria(materia))}</p>

    <section class="eva-leccion">

        <h2>🎯 Objetivo de aprendizaje</h2>

        <p>
            Al terminar este módulo podrás comprender los conceptos
            principales de ${escapar(titulo)}, reconocer ejemplos
            y aplicar tus conocimientos en situaciones prácticas.
        </p>

    </section>

    <section class="eva-leccion">

        <h2>📖 Lección educativa</h2>

        <p>
            <b>${escapar(contenido.concepto)}:</b>
            ${escapar(contenido.definicion)}
        </p>

        <p>
            Este conocimiento se relaciona con el tema
            <b>${escapar(titulo)}</b>. Es importante comprender sus
            características, reconocer sus elementos y observar
            cómo se utiliza en situaciones reales.
        </p>

        <p>
            Recuerda que aprender no consiste solamente en memorizar.
            También debes analizar, comparar, practicar y explicar
            lo aprendido con tus propias palabras.
        </p>

    </section>

    <section class="eva-leccion">

        <h2>🎬 Video educativo</h2>

        <p>
            Mira una explicación relacionada con esta unidad.
            Se abrirán resultados de videos educativos en YouTube.
        </p>

        <a
            class="eva-video"
            href="https://www.youtube.com/results?search_query=${video}"
            target="_blank"
            rel="noopener"
        >
            ▶ Ver videos educativos
        </a>

    </section>

    <section class="eva-leccion">

        <h2>🔎 Actividad 1: Sopa de letras</h2>

        <p>Encuentra las palabras relacionadas con la materia.</p>

        <div id="eva-sopa"></div>

    </section>

    <section class="eva-leccion">

        <h2>🧠 Actividad 2: Selección múltiple</h2>

        <p>${escapar(pregunta)}</p>

        ${contenido.opciones.map((opcion,k) => `

            <label class="eva-opcion">

                <input type="radio" name="eva-pregunta" value="${k}">

                ${String.fromCharCode(65+k)}. ${escapar(opcion)}

            </label>

        `).join("")}

    </section>

    <section class="eva-leccion">

        <h2>✅ Actividad 3: Verdadero o falso</h2>

        <p>
            El concepto de ${escapar(contenido.concepto)}
            puede aplicarse en situaciones relacionadas con
            ${escapar(nombreMateria(materia))}.
        </p>

        <label class="eva-opcion">
            <input type="radio" name="eva-verdadero" value="v">
            Verdadero
        </label>

        <label class="eva-opcion">
            <input type="radio" name="eva-verdadero" value="f">
            Falso
        </label>

    </section>

    <section class="eva-leccion">

        <h2>🔗 Actividad 4: Relaciona los conceptos</h2>

        <p>Selecciona la definición correcta.</p>

        <select id="eva-relacion" class="eva-select">

            <option value="">Selecciona una respuesta</option>

            <option value="1">
                ${escapar(contenido.definicion)}
            </option>

            <option value="0">
                Un objeto decorativo sin relación con el tema.
            </option>

            <option value="0">
                Una actividad que no utiliza información.
            </option>

        </select>

    </section>

    <section class="eva-leccion">

        <h2>✍️ Actividad 5: Reto práctico</h2>

        <p>${escapar(contenido.reto)}</p>

        <textarea
            id="eva-reto"
            class="eva-area"
            placeholder="Escribe tu respuesta aquí..."
        >${escapar(respuestasPracticas[key] || "")}</textarea>

    </section>

    <section class="eva-leccion">

        <h2>🏅 Evaluación del módulo</h2>

        <p>
            Responde las actividades evaluables.
            Necesitas al menos 7 puntos sobre 10 para aprobar.
        </p>

        <button class="eva-boton" onclick="evaluarModulo(${i},${j})">
            Comprobar mis respuestas
        </button>

        <div id="eva-resultado"></div>

    </section>

    `;

    dibujarSopa();

}

// ======================================================
// 12. EVALUAR ACTIVIDADES
// ======================================================

async function evaluarModulo(i,j) {

    const contenido = contenidoMaterias[i];

    const respuesta = document.querySelector(
        'input[name="eva-pregunta"]:checked'
    );

    const verdadero = document.querySelector(
        'input[name="eva-verdadero"]:checked'
    );

    const relacion = document.getElementById("eva-relacion");
    const reto = document.getElementById("eva-reto");

    const resultado = document.getElementById("eva-resultado");

    if (
        !respuesta ||
        !verdadero ||
        !relacion.value ||
        !reto.value.trim()
    ) {
        resultado.innerHTML = `
            <div class="eva-resultado">
                ⚠️ Completa todas las actividades antes de evaluar.
            </div>
        `;
        return;
    }

    let nota = 0;

    if (Number(respuesta.value) === contenido.correcta) {
        nota += 4;
    }

    if (verdadero.value === "v") {
        nota += 2;
    }

    if (relacion.value === "1") {
        nota += 2;
    }

    if (reto.value.trim().length >= 20) {
        nota += 2;
    }

    const key = clave(i,j);

    calificaciones[key] = nota;

    respuestasPracticas[key] = reto.value.trim();

    const primeraVez = !progreso[key];

    if (nota >= 7) {

        progreso[key] = true;

        if (primeraVez) {
            puntos += 10;
        }

    }

    await guardarDatos();

    if (nota >= 7) {

        resultado.innerHTML = `

            <div class="eva-resultado">

                <h2>🎉 ¡Felicitaciones!</h2>

                <h3>Tu calificación es ${nota}/10</h3>

                <p>
                    Has aprobado este módulo.
                    ${primeraVez ? "¡Ganaste 10 puntos!" : "Tu avance sigue guardado."}
                </p>

                <button class="eva-boton" onclick="mostrarModulos(${i})">
                    Volver a los módulos
                </button>

            </div>

        `;

    } else {

        resultado.innerHTML = `

            <div class="eva-resultado">

                <h3>💪 Tu calificación es ${nota}/10</h3>

                <p>
                    Necesitas al menos 7 puntos.
                    Revisa la lección y vuelve a intentarlo.
                </p>

            </div>

        `;

    }

}

// ======================================================
// 13. PANTALLA DE PROGRESO
// ======================================================

function mostrarProgreso() {

    const porcentaje = porcentajeGeneral();

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarInicio()">← Inicio</button>

    <h1>📈 Mi progreso académico</h1>

    <section class="eva-panel">

        <div class="eva-progreso-flex">

            <div class="eva-circulo" style="--avance:${porcentaje}%">
                <b>${porcentaje}%</b>
            </div>

            <div>
                <h2>¡Sigue avanzando!</h2>

                <p class="eva-suave">
                    ${modulosCompletados()} de ${totalModulos()} módulos completados.
                </p>

                <p class="eva-suave">
                    ⭐ ${puntos} puntos acumulados.
                </p>
            </div>

        </div>

    </section>

    <h2 class="eva-titulo">Avance por materia</h2>

    <section class="eva-grid">

        ${materiasEVA.map((m,i) => {

            const mods = listaModulos(m);

            const hechos = mods.filter((_,j) => progreso[clave(i,j)]).length;

            const porcentajeMateria = Math.round(hechos/mods.length*100);

            return `

            <article class="eva-tarjeta">

                <h3>${escapar(m.icono || m.icon || "📚")} ${escapar(nombreMateria(m))}</h3>

                <div class="eva-barra">
                    <span style="width:${porcentajeMateria}%"></span>
                </div>

                <p class="eva-suave">
                    ${hechos}/${mods.length} módulos · ${porcentajeMateria}%
                </p>

            </article>

            `;

        }).join("")}

    </section>

    `;

}

// ======================================================
// 14. CERTIFICADOS
// ======================================================


function mostrarDiplomas() {

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarInicio()">← Inicio</button>

    <h1>🎓 Mis certificados</h1>

    <p class="eva-suave">
        Completa los cinco módulos y aprueba el examen final para obtener tu certificado.
    </p>

    <section class="eva-grid">

        ${materiasEVA.map((m,i) => {

            const mods = listaModulos(m);

            const completados = mods.filter((_,j) => progreso[clave(i,j)]).length;

            const modulosCompletos = mods.length === 5 && completados === 5;

            const examenAprobado = examenesFinales[i]?.aprobado === true;

            const certificadoDisponible = modulosCompletos && examenAprobado;

            return `

            <article class="eva-tarjeta">

                <div class="eva-icono-materia">
                    ${certificadoDisponible ? "🏆" : "🔒"}
                </div>

                <h3>${escapar(nombreMateria(m))}</h3>

                <p class="eva-suave">
                    ${completados}/5 módulos completados
                </p>

                <p class="eva-suave">
                    ${
                        !modulosCompletos
                        ? "Debes completar los cinco módulos."
                        : examenAprobado
                        ? "✅ Examen final aprobado: " + examenesFinales[i].nota + "/10"
                        : "📝 Examen final pendiente."
                    }
                </p>

                ${
                    certificadoDisponible
                    ? `<button class="eva-boton" onclick="imprimirCertificado(${i})">Ver certificado</button>`
                    : `<span class="eva-etiqueta">Certificado bloqueado</span>`
                }

            </article>

            `;

        }).join("")}

    </section>

    `;

}


function imprimirCertificado(i) {

    const materia = materiasEVA[i];

    const mods = listaModulos(materia);

    const examen = examenesFinales[i];

    if (
        mods.length !== 5 ||
        !mods.every((_,j) => progreso[clave(i,j)])
    ) {
        aviso("Debes completar los cinco módulos.");
        return;
    }

    if (!examen || examen.aprobado !== true) {
        aviso("Debes aprobar el examen final para obtener tu certificado.");
        return;
    }

    const fechaExamen = examen.fecha
        ? new Date(examen.fecha).toLocaleDateString("es-EC")
        : new Date().toLocaleDateString("es-EC");

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarDiplomas()">← Certificados</button>

    <section class="eva-certificado">

        <h1>🎓 EVA</h1>

        <h2>CERTIFICADO DE FINALIZACIÓN</h2>

        <p>Se certifica que</p>

        <h1>${escapar(usuario)}</h1>

        <p>Ha completado satisfactoriamente los cinco módulos y aprobado el examen final de:</p>

        <h2>${escapar(nombreMateria(materia))}</h2>

        <h2>Calificación del examen: ${examen.nota}/10</h2>

        <p>
            Reconocemos su esfuerzo, dedicación y compromiso con el aprendizaje.
        </p>

        <p>Fecha de aprobación: ${fechaExamen}</p>

        <h3>Entorno Virtual de Aprendizaje</h3>

        <button class="eva-boton" onclick="window.print()">
            Imprimir o guardar como PDF
        </button>

    </section>

    `;

}

// ======================================================
// 15. CERRAR SESIÓN
// ======================================================

async function cerrarSesion() {

    if (!confirm("¿Deseas cerrar tu sesión?")) return;

    await guardarDatos();

    await auth.signOut();

}

// ======================================================
// 16. CONECTAR FUNCIONES CON LOS BOTONES DEL HTML
// ======================================================


// ======================================================
// EVA - SISTEMA DE EXAMENES FINALES DE LAS 15 MATERIAS
// ======================================================

const bancoExamenes = [

    // 1. PROGRAMACION
    [
        ["¿Qué es un algoritmo?", ["Una secuencia de pasos para resolver un problema", "Un componente físico", "Una imagen"], 0],
        ["¿Qué es una variable?", ["Un espacio para almacenar datos", "Un cable", "Un monitor"], 0],
        ["¿Qué es un programa?", ["Un conjunto de instrucciones", "Una impresora", "Una conexión eléctrica"], 0],
        ["¿Qué representa un dato?", ["Información que puede procesarse", "Una pantalla", "Un teclado"], 0],
        ["¿Para qué sirve la lógica?", ["Para resolver problemas ordenadamente", "Para decorar equipos", "Para apagar redes"], 0],
        ["¿Qué es el código fuente?", ["Instrucciones escritas en un lenguaje de programación", "Una fotografía", "Una carpeta física"], 0],
        ["¿Qué es una condición?", ["Una decisión dentro de un programa", "Una memoria externa", "Un cable USB"], 0],
        ["¿Qué es un ciclo?", ["Una repetición de instrucciones", "Un archivo de música", "Una pantalla"], 0],
        ["¿Qué es depurar?", ["Buscar y corregir errores", "Eliminar el programa", "Apagar el equipo"], 0],
        ["¿Qué es una entrada de datos?", ["Información que recibe un programa", "El resultado final", "Un error"], 0],
        ["¿Qué es una salida?", ["Resultado que produce un programa", "Una contraseña", "Un teclado"], 0],
        ["¿Qué permite una función?", ["Organizar instrucciones reutilizables", "Desconectar internet", "Borrar archivos"], 0],
        ["¿Qué es un operador matemático?", ["Un símbolo que realiza operaciones", "Una computadora", "Una carpeta"], 0],
        ["¿Qué debe hacerse antes de programar?", ["Analizar el problema", "Comprar un monitor", "Eliminar los datos"], 0],
        ["¿Cuál es una buena práctica?", ["Probar y corregir el programa", "No revisar el código", "Copiar sin comprender"], 0]
    ],

    // 2. DISEÑO Y DESARROLLO WEB
    [
        ["¿Qué significa HTML?", ["Lenguaje de marcado de hipertexto", "Sistema operativo", "Base de datos"], 0],
        ["¿Para qué sirve CSS?", ["Dar estilo a una página web", "Guardar contraseñas", "Crear redes"], 0],
        ["¿Qué etiqueta crea un párrafo?", ["<p>", "<img>", "<table>"], 0],
        ["¿Qué etiqueta representa un título principal?", ["<h1>", "<footer>", "<br>"], 0],
        ["¿Para qué sirve JavaScript?", ["Agregar interactividad", "Cambiar componentes físicos", "Limpiar archivos"], 0],
        ["¿Qué es un navegador?", ["Programa para visitar páginas web", "Un cable", "Una base de datos"], 0],
        ["¿Qué es una URL?", ["Dirección de un recurso en internet", "Un procesador", "Una imagen"], 0],
        ["¿Qué etiqueta permite insertar imágenes?", ["<img>", "<p>", "<title>"], 0],
        ["¿Qué significa diseño adaptable?", ["Que se ajusta a diferentes pantallas", "Que solo funciona en PC", "Que no tiene colores"], 0],
        ["¿Qué propiedad CSS cambia el color del texto?", ["color", "margin", "width"], 0],
        ["¿Qué propiedad modifica el tamaño del texto?", ["font-size", "border", "display"], 0],
        ["¿Qué es un hipervínculo?", ["Un enlace a otro recurso", "Una contraseña", "Un archivo comprimido"], 0],
        ["¿Para qué sirve la etiqueta <title>?", ["Definir el título de la página", "Insertar un video", "Crear una tabla"], 0],
        ["¿Qué es un sitio web?", ["Conjunto de páginas relacionadas", "Un teclado", "Una memoria RAM"], 0],
        ["¿Qué se debe comprobar antes de publicar?", ["Que funcione y se vea correctamente", "Que no tenga contenido", "Que esté desconectado"], 0]
    ],

    // 3. BASES DE DATOS
    [
        ["¿Qué es una base de datos?", ["Información organizada", "Un monitor", "Un videojuego"], 0],
        ["¿Qué es una tabla?", ["Estructura que organiza registros", "Un cable", "Un navegador"], 0],
        ["¿Qué es un registro?", ["Conjunto de datos de una fila", "Una contraseña", "Un programa"], 0],
        ["¿Qué es un campo?", ["Una característica de los datos", "Un computador", "Una red"], 0],
        ["¿Qué significa SQL?", ["Lenguaje para gestionar bases de datos", "Sistema de seguridad", "Programa de dibujo"], 0],
        ["¿Qué hace una consulta?", ["Recupera información", "Apaga el servidor", "Cambia el teclado"], 0],
        ["¿Qué es una clave primaria?", ["Identificador único de un registro", "Una contraseña compartida", "Un archivo"], 0],
        ["¿Para qué sirve una copia de seguridad?", ["Recuperar información", "Aumentar el brillo", "Eliminar tablas"], 0],
        ["¿Qué es un dato?", ["Representación de información", "Un monitor", "Un cable"], 0],
        ["¿Qué significa insertar datos?", ["Agregar nuevos registros", "Borrar el servidor", "Apagar la computadora"], 0],
        ["¿Qué significa actualizar datos?", ["Modificar información existente", "Desconectar la red", "Eliminar el programa"], 0],
        ["¿Qué es un gestor de bases de datos?", ["Software para administrar información", "Una impresora", "Un navegador"], 0],
        ["¿Qué es una relación?", ["Vínculo entre tablas", "Un archivo de audio", "Una pantalla"], 0],
        ["¿Por qué proteger una base de datos?", ["Para evitar accesos no autorizados", "Para perder información", "Para dañar registros"], 0],
        ["¿Qué debemos hacer al detectar datos incorrectos?", ["Revisarlos y corregirlos", "Ignorarlos", "Duplicarlos"], 0]
    ],

    // 4. SISTEMAS OPERATIVOS
    [
        ["¿Qué es un sistema operativo?", ["Software que administra el computador", "Un teclado", "Un cable"], 0],
        ["¿Cuál es un sistema operativo?", ["Linux", "HTML", "SQL"], 0],
        ["¿Qué administra el sistema operativo?", ["Memoria y procesos", "Únicamente fotografías", "Solo el teclado"], 0],
        ["¿Qué es un proceso?", ["Programa en ejecución", "Una pantalla", "Un cable"], 0],
        ["¿Qué es la memoria RAM?", ["Memoria temporal de trabajo", "Un disco óptico", "Una impresora"], 0],
        ["¿Qué es un archivo?", ["Unidad de información almacenada", "Un procesador", "Una conexión"], 0],
        ["¿Qué es una carpeta?", ["Contenedor para organizar archivos", "Un sistema eléctrico", "Un navegador"], 0],
        ["¿Para qué sirven los permisos?", ["Controlar el acceso a recursos", "Cambiar el tamaño del monitor", "Aumentar el volumen"], 0],
        ["¿Qué es una interfaz?", ["Medio de interacción con el sistema", "Un disco duro", "Una batería"], 0],
        ["¿Qué hace el administrador de tareas?", ["Permite revisar procesos", "Diseña páginas web", "Crea contraseñas"], 0],
        ["¿Qué es un controlador?", ["Software que permite usar un dispositivo", "Una fotografía", "Una carpeta"], 0],
        ["¿Qué es el arranque?", ["Proceso de inicio del sistema", "Apagar la pantalla", "Eliminar archivos"], 0],
        ["¿Qué es una actualización?", ["Mejora o corrección del sistema", "Un daño físico", "Un cable nuevo"], 0],
        ["¿Por qué actualizar el sistema?", ["Mejorar seguridad y funcionamiento", "Perder archivos", "Desactivar programas"], 0],
        ["¿Qué debemos hacer antes de cambios importantes?", ["Respaldar información", "Borrar todo", "Desconectar el disco"], 0]
    ],

    // 5. REDES Y CONECTIVIDAD
    [
        ["¿Qué es una red informática?", ["Dispositivos conectados para compartir recursos", "Un programa de dibujo", "Una impresora"], 0],
        ["¿Qué identifica una dirección IP?", ["Un dispositivo en una red", "El tamaño de una pantalla", "Una contraseña"], 0],
        ["¿Para qué sirve un router?", ["Dirigir el tráfico de red", "Imprimir documentos", "Editar videos"], 0],
        ["¿Qué es Wi-Fi?", ["Tecnología de conexión inalámbrica", "Un disco duro", "Un sistema operativo"], 0],
        ["¿Qué es una LAN?", ["Red de área local", "Un lenguaje de programación", "Una aplicación"], 0],
        ["¿Qué es internet?", ["Red mundial de redes", "Un único computador", "Un teclado"], 0],
        ["¿Qué es un servidor?", ["Equipo o sistema que ofrece servicios", "Una pantalla", "Un cable eléctrico"], 0],
        ["¿Qué es un cliente en una red?", ["Dispositivo que solicita servicios", "Un router exclusivamente", "Una batería"], 0],
        ["¿Qué función tiene un switch?", ["Conectar dispositivos dentro de una red", "Crear fotografías", "Reparar pantallas"], 0],
        ["¿Qué es el ancho de banda?", ["Capacidad de transmisión de datos", "Tamaño del monitor", "Cantidad de teclas"], 0],
        ["¿Qué es un protocolo?", ["Reglas para comunicar dispositivos", "Un archivo de imagen", "Un componente físico"], 0],
        ["¿Qué significa DNS?", ["Sistema de nombres de dominio", "Disco de navegación", "Datos numéricos seguros"], 0],
        ["¿Qué debemos hacer si falla internet?", ["Revisar conexiones y configuración", "Borrar todos los archivos", "Desarmar el monitor"], 0],
        ["¿Qué protege una contraseña Wi-Fi?", ["El acceso a la red inalámbrica", "La pantalla", "El teclado"], 0],
        ["¿Por qué es importante proteger una red?", ["Para evitar accesos no autorizados", "Para compartir claves públicamente", "Para desactivar internet"], 0]
    ],

    // 6. SOPORTE TECNICO
    [
        ["¿Qué es un diagnóstico técnico?", ["Identificar la causa de una falla", "Cambiar el fondo de pantalla", "Crear una cuenta"], 0],
        ["¿Qué revisar si el computador no enciende?", ["Cable y alimentación eléctrica", "El color del escritorio", "El navegador"], 0],
        ["¿Qué es mantenimiento preventivo?", ["Acciones para evitar fallas", "Reparar solo cuando se destruye", "Eliminar documentos"], 0],
        ["¿Qué es mantenimiento correctivo?", ["Corregir una falla existente", "Cambiar el fondo", "Crear una carpeta"], 0],
        ["¿Para qué sirve la limpieza física?", ["Evitar polvo y sobrecalentamiento", "Borrar el sistema", "Aumentar internet"], 0],
        ["¿Qué es un periférico?", ["Dispositivo conectado al computador", "Un programa", "Una contraseña"], 0],
        ["¿Qué hacer antes de abrir un equipo?", ["Apagarlo y desconectarlo", "Dejarlo encendido", "Mojarlo"], 0],
        ["¿Qué es un antivirus?", ["Software que detecta amenazas", "Un cable", "Un monitor"], 0],
        ["¿Qué puede causar sobrecalentamiento?", ["Acumulación de polvo o mala ventilación", "Un documento de texto", "El brillo bajo"], 0],
        ["¿Qué es una copia de seguridad?", ["Respaldo de información", "Un virus", "Una conexión"], 0],
        ["¿Qué hacer ante un error desconocido?", ["Investigar y documentar el problema", "Eliminar todo", "Ignorarlo"], 0],
        ["¿Qué es un componente de hardware?", ["Una parte física del equipo", "Un programa", "Una página web"], 0],
        ["¿Qué es software?", ["Conjunto de programas", "Una batería", "Un cable"], 0],
        ["¿Por qué registrar una reparación?", ["Para mantener un historial técnico", "Para borrar datos", "Para apagar la red"], 0],
        ["¿Qué actitud debe tener un técnico?", ["Paciencia y responsabilidad", "Descuido", "Improvisación peligrosa"], 0]
    ],

    // 7. APLICACIONES OFIMATICAS
    [
        ["¿Para qué sirve un procesador de texto?", ["Crear y editar documentos", "Reparar redes", "Diseñar circuitos"], 0],
        ["¿Qué es una hoja de cálculo?", ["Herramienta para organizar datos y cálculos", "Un antivirus", "Un navegador"], 0],
        ["¿Qué es una celda?", ["Intersección de fila y columna", "Una carpeta", "Una imagen"], 0],
        ["¿Qué comienza una fórmula en Excel?", ["Signo igual", "Signo de interrogación", "Coma"], 0],
        ["¿Para qué sirve SUMA?", ["Sumar valores", "Cambiar fuentes", "Insertar imágenes"], 0],
        ["¿Qué es una presentación?", ["Conjunto de diapositivas", "Una base de datos", "Un sistema operativo"], 0],
        ["¿Qué permite una gráfica?", ["Representar datos visualmente", "Eliminar fórmulas", "Apagar el equipo"], 0],
        ["¿Qué es una plantilla?", ["Diseño predeterminado reutilizable", "Un virus", "Una contraseña"], 0],
        ["¿Qué permite el corrector ortográfico?", ["Detectar posibles errores de escritura", "Crear tablas automáticamente", "Reparar internet"], 0],
        ["¿Qué es una diapositiva?", ["Página de una presentación", "Fila de Excel", "Carpeta"], 0],
        ["¿Qué hace copiar y pegar?", ["Reproducir contenido en otro lugar", "Borrar el sistema", "Cerrar la aplicación"], 0],
        ["¿Qué es una tabla?", ["Organización de información en filas y columnas", "Un video", "Una contraseña"], 0],
        ["¿Por qué guardar un documento?", ["Para conservar los cambios", "Para borrar información", "Para apagar internet"], 0],
        ["¿Qué formato es común para documentos portables?", ["PDF", "MP3", "EXE"], 0],
        ["¿Qué práctica mejora una presentación?", ["Usar contenido claro y ordenado", "Llenar cada diapositiva de texto", "Usar letras ilegibles"], 0]
    ],

    // 8. SEGURIDAD INFORMATICA
    [
        ["¿Qué es la ciberseguridad?", ["Protección de sistemas y datos", "Diseño de páginas", "Edición de fotografías"], 0],
        ["¿Qué es phishing?", ["Engaño para robar información", "Una actualización", "Un programa de dibujo"], 0],
        ["¿Cómo debe ser una contraseña segura?", ["Larga y difícil de adivinar", "123456", "El nombre propio"], 0],
        ["¿Qué es un virus informático?", ["Programa malicioso", "Un componente físico", "Una conexión Wi-Fi"], 0],
        ["¿Para qué sirve un firewall?", ["Controlar el tráfico de red", "Aumentar brillo", "Crear documentos"], 0],
        ["¿Qué es la autenticación?", ["Verificar la identidad", "Eliminar archivos", "Cambiar la pantalla"], 0],
        ["¿Qué es la privacidad?", ["Control sobre información personal", "Publicar todas las claves", "Compartir datos sin permiso"], 0],
        ["¿Qué hacer ante un correo sospechoso?", ["No abrir enlaces y verificar remitente", "Enviar la contraseña", "Descargar todo"], 0],
        ["¿Qué es el malware?", ["Software malicioso", "Un programa de hojas de cálculo", "Una red segura"], 0],
        ["¿Por qué actualizar aplicaciones?", ["Corregir vulnerabilidades", "Eliminar la seguridad", "Compartir contraseñas"], 0],
        ["¿Qué es una copia de seguridad?", ["Respaldo para recuperar datos", "Un virus", "Un anuncio"], 0],
        ["¿Qué es el robo de identidad?", ["Uso indebido de datos personales", "Actualizar un programa", "Crear una carpeta"], 0],
        ["¿Qué es la verificación en dos pasos?", ["Una capa adicional de autenticación", "Dos contraseñas públicas", "Desactivar el acceso"], 0],
        ["¿Qué hacer si roban una cuenta?", ["Recuperarla y cambiar credenciales", "Ignorar el problema", "Compartir más datos"], 0],
        ["¿Qué práctica es segura?", ["Usar redes confiables y proteger datos", "Abrir cualquier archivo", "Publicar información privada"], 0]
    ],

    // 9. INTELIGENCIA ARTIFICIAL
    [
        ["¿Qué es la inteligencia artificial?", ["Tecnología que realiza tareas asociadas a la inteligencia", "Un teclado", "Una batería"], 0],
        ["¿Qué es aprendizaje automático?", ["Aprender patrones a partir de datos", "Reparar cables", "Diseñar muebles"], 0],
        ["¿Qué es un dato de entrenamiento?", ["Información usada para entrenar un modelo", "Una pantalla", "Una contraseña"], 0],
        ["¿Qué es un algoritmo?", ["Conjunto de instrucciones", "Un monitor", "Un cable"], 0],
        ["¿Qué es un modelo de IA?", ["Sistema entrenado para realizar tareas", "Una impresora", "Una carpeta"], 0],
        ["¿Qué es un chatbot?", ["Programa que conversa con usuarios", "Un disco duro", "Una red eléctrica"], 0],
        ["¿Qué es un sesgo en IA?", ["Distorsión que puede afectar resultados", "Una actualización", "Un cable roto"], 0],
        ["¿Por qué revisar respuestas de IA?", ["Pueden contener errores", "Siempre son perfectas", "Nunca cambian"], 0],
        ["¿Qué es reconocimiento de imágenes?", ["Identificar contenido visual mediante sistemas", "Crear electricidad", "Imprimir documentos"], 0],
        ["¿Qué es automatización?", ["Realizar tareas con poca intervención manual", "Borrar todos los datos", "Apagar internet"], 0],
        ["¿Qué es un prompt?", ["Instrucción dada a una IA", "Un procesador", "Una carpeta"], 0],
        ["¿Qué es ética en IA?", ["Uso responsable y justo de la tecnología", "Compartir datos privados", "Ocultar errores"], 0],
        ["¿Qué es privacidad de datos?", ["Protección de información personal", "Publicación de contraseñas", "Borrar el navegador"], 0],
        ["¿Puede una IA equivocarse?", ["Sí, sus resultados deben verificarse", "No, nunca", "Solo cuando está apagada"], 0],
        ["¿Cuál es un uso educativo responsable?", ["Usarla como apoyo y verificar información", "Copiar sin aprender", "Entregar datos privados"], 0]
    ],

    // 10. ETICA Y CIUDADANIA DIGITAL
    [
        ["¿Qué es ciudadanía digital?", ["Participación responsable en entornos digitales", "Uso exclusivo de videojuegos", "Reparación de computadoras"], 0],
        ["¿Qué es la huella digital?", ["Rastro que dejamos al usar internet", "Una contraseña", "Un componente"], 0],
        ["¿Qué es respeto digital?", ["Tratar a otros correctamente en línea", "Insultar en redes", "Difundir rumores"], 0],
        ["¿Qué es privacidad?", ["Protección de información personal", "Publicar todo", "Compartir claves"], 0],
        ["¿Qué es ciberacoso?", ["Hostigamiento mediante medios digitales", "Una actualización", "Un buscador"], 0],
        ["¿Qué hacer ante ciberacoso?", ["Guardar evidencias y buscar ayuda", "Responder con amenazas", "Compartirlo públicamente"], 0],
        ["¿Qué son derechos digitales?", ["Derechos relacionados con el entorno digital", "Claves de acceso", "Archivos temporales"], 0],
        ["¿Qué es una noticia falsa?", ["Información engañosa presentada como verdadera", "Una fuente oficial", "Una actualización"], 0],
        ["¿Qué debemos verificar al compartir información?", ["La fuente y su veracidad", "Solo el título", "El número de comentarios"], 0],
        ["¿Qué es propiedad intelectual?", ["Derechos sobre creaciones", "Una contraseña", "Una red"], 0],
        ["¿Qué es plagio?", ["Presentar trabajo ajeno como propio", "Citar correctamente", "Crear contenido original"], 0],
        ["¿Cómo citar una fuente?", ["Reconociendo autor y procedencia", "Ocultando al autor", "Copiando sin referencia"], 0],
        ["¿Qué es identidad digital?", ["Representación de una persona en internet", "Un teclado", "Una memoria"], 0],
        ["¿Qué significa actuar éticamente?", ["Tomar decisiones responsables y respetuosas", "Dañar a otros", "Difundir información privada"], 0],
        ["¿Qué es una buena convivencia digital?", ["Comunicación respetuosa y responsable", "Insultos y amenazas", "Difusión de rumores"], 0]
    ],

    // 11. MATEMATICAS
    [
        ["¿Cuánto es 8 × 7?", ["56", "54", "64"], 0],
        ["¿Cuánto es 15 + 27?", ["42", "40", "45"], 0],
        ["¿Cuánto es 100 - 36?", ["64", "66", "74"], 0],
        ["¿Cuánto es 9 × 9?", ["81", "72", "99"], 0],
        ["¿Cuánto es 48 ÷ 6?", ["8", "6", "9"], 0],
        ["¿Qué es una fracción?", ["Representación de una parte de un todo", "Una multiplicación", "Una figura solamente"], 0],
        ["¿Cuánto es la mitad de 50?", ["25", "20", "30"], 0],
        ["¿Cuánto es 25% de 100?", ["25", "50", "75"], 0],
        ["¿Cuál es el valor de x en x + 5 = 12?", ["7", "5", "17"], 0],
        ["¿Cuánto es 3²?", ["9", "6", "12"], 0],
        ["¿Cuál es el perímetro de un cuadrado de lado 4?", ["16", "8", "12"], 0],
        ["¿Cuánto es 2/4 simplificado?", ["1/2", "1/4", "2/2"], 0],
        ["¿Qué es una ecuación?", ["Igualdad con una o más incógnitas", "Una figura", "Una suma únicamente"], 0],
        ["¿Cuánto es 5 × (3 + 2)?", ["25", "20", "15"], 0],
        ["¿Qué permite la estadística?", ["Analizar y organizar datos", "Reparar equipos", "Crear contraseñas"], 0]
    ],

    // 12. FISICA
    [
        ["¿Qué es la fuerza?", ["Interacción capaz de cambiar el movimiento", "Una unidad de tiempo", "Un tipo de energía eléctrica"], 0],
        ["¿Qué es la masa?", ["Cantidad de materia", "Distancia recorrida", "Velocidad"], 0],
        ["¿Cuál es la unidad de fuerza?", ["Newton", "Metro", "Segundo"], 0],
        ["¿Cómo se calcula la velocidad media?", ["Distancia / tiempo", "Masa / volumen", "Tiempo / distancia"], 0],
        ["¿Qué es la energía?", ["Capacidad de producir cambios o realizar trabajo", "Una distancia", "Una temperatura únicamente"], 0],
        ["¿Qué mide el tiempo?", ["Duración de los acontecimientos", "Cantidad de materia", "Fuerza"], 0],
        ["¿Qué es la gravedad?", ["Atracción entre cuerpos con masa", "Una forma de sonido", "Una unidad de longitud"], 0],
        ["¿Cuál es la unidad de distancia del SI?", ["Metro", "Kilogramo", "Segundo"], 0],
        ["¿Qué es la aceleración?", ["Cambio de velocidad respecto al tiempo", "Distancia total", "Cantidad de materia"], 0],
        ["¿Qué establece la primera ley de Newton?", ["Un cuerpo mantiene su estado si no actúa una fuerza neta", "La energía desaparece", "La masa es velocidad"], 0],
        ["¿Qué es la temperatura?", ["Medida relacionada con el estado térmico", "Una distancia", "Una fuerza"], 0],
        ["¿Qué es el trabajo mecánico?", ["Transferencia de energía mediante una fuerza y desplazamiento", "Una masa", "Una unidad de tiempo"], 0],
        ["¿Qué es la energía cinética?", ["Energía asociada al movimiento", "Energía almacenada por posición únicamente", "Temperatura"], 0],
        ["¿Qué es la electricidad?", ["Fenómeno asociado a cargas eléctricas", "Una unidad de masa", "Un tipo de distancia"], 0],
        ["Un vehículo recorre 100 km en 2 horas. ¿Cuál es su velocidad media?", ["50 km/h", "100 km/h", "200 km/h"], 0]
    ],

    // 13. LENGUA Y LITERATURA
    [
        ["¿Qué es la idea principal?", ["Información central de un texto", "Una palabra desconocida", "El número de páginas"], 0],
        ["¿Qué es un sustantivo?", ["Palabra que nombra personas, lugares o cosas", "Una acción", "Una conexión"], 0],
        ["¿Qué es un verbo?", ["Palabra que expresa acción o estado", "Nombre de una persona", "Signo de puntuación"], 0],
        ["¿Qué es un adjetivo?", ["Palabra que describe al sustantivo", "Una acción", "Un artículo"], 0],
        ["¿Qué es un cuento?", ["Narración breve", "Un informe científico", "Una lista"], 0],
        ["¿Qué es un narrador?", ["Voz que cuenta una historia", "El lector exclusivamente", "El título"], 0],
        ["¿Qué es una metáfora?", ["Figura que relaciona ideas por semejanza", "Una falta ortográfica", "Una pregunta"], 0],
        ["¿Qué es un sinónimo?", ["Palabra de significado similar", "Palabra contraria", "Una oración"], 0],
        ["¿Qué es un antónimo?", ["Palabra de significado contrario", "Una palabra igual", "Un párrafo"], 0],
        ["¿Qué es comprensión lectora?", ["Interpretar y entender un texto", "Leer sin entender", "Contar letras"], 0],
        ["¿Qué es un párrafo?", ["Conjunto de oraciones relacionadas", "Una sola letra", "Un título"], 0],
        ["¿Para qué sirve la coma?", ["Separar elementos y organizar pausas", "Terminar siempre un libro", "Cambiar palabras"], 0],
        ["¿Qué es una opinión?", ["Punto de vista personal", "Un dato siempre comprobado", "Un título"], 0],
        ["¿Qué es un argumento?", ["Razón que apoya una idea", "Una palabra sin sentido", "Un saludo"], 0],
        ["¿Qué ayuda a mejorar la escritura?", ["Leer, planificar y revisar", "No corregir", "Escribir sin organizar"], 0]
    ],

    // 14. INGLES
    [
        ["¿Qué significa Hello?", ["Hola", "Adiós", "Gracias"], 0],
        ["¿Qué significa Book?", ["Libro", "Agua", "Casa"], 0],
        ["¿Qué significa School?", ["Escuela", "Amigo", "Comida"], 0],
        ["¿Qué significa Water?", ["Agua", "Libro", "Mesa"], 0],
        ["¿Qué significa Friend?", ["Amigo", "Profesor", "Ventana"], 0],
        ["¿Qué significa Good morning?", ["Buenos días", "Buenas noches", "Hasta luego"], 0],
        ["¿Cómo se dice gracias en inglés?", ["Thank you", "Please", "Sorry"], 0],
        ["¿Cómo se dice casa en inglés?", ["House", "Book", "Water"], 0],
        ["¿Qué significa Apple?", ["Manzana", "Naranja", "Perro"], 0],
        ["¿Cuál es el plural de cat?", ["Cats", "Cates", "Cat"], 0],
        ["¿Qué significa I am a student?", ["Soy estudiante", "Tengo un libro", "Voy a casa"], 0],
        ["¿Cómo se dice buenos días?", ["Good morning", "Good night", "Good bye"], 0],
        ["¿Qué significa Red?", ["Rojo", "Azul", "Verde"], 0],
        ["¿Qué significa Family?", ["Familia", "Escuela", "Amigo"], 0],
        ["¿Cómo se dice hasta luego?", ["See you later", "Good morning", "Thank you"], 0]
    ],

    // 15. EMPRENDIMIENTO
    [
        ["¿Qué es un emprendimiento?", ["Iniciativa para crear valor", "Un sistema operativo", "Una operación matemática"], 0],
        ["¿Qué es un cliente?", ["Persona que adquiere un producto o servicio", "Un proveedor exclusivamente", "Una herramienta"], 0],
        ["¿Qué es un costo?", ["Valor de los recursos utilizados", "Una ganancia", "Una publicidad"], 0],
        ["¿Qué es una venta?", ["Intercambio de un producto o servicio por un pago", "Un gasto", "Una deuda únicamente"], 0],
        ["¿Qué es un plan de negocios?", ["Documento que organiza un proyecto", "Una contraseña", "Un programa de dibujo"], 0],
        ["¿Qué es una idea de negocio?", ["Propuesta para resolver una necesidad", "Una factura", "Un gasto"], 0],
        ["¿Qué es el presupuesto?", ["Estimación de ingresos y gastos", "Una publicidad", "Un producto"], 0],
        ["¿Qué es la ganancia?", ["Diferencia positiva entre ingresos y costos", "Todo el dinero gastado", "Una deuda"], 0],
        ["¿Qué es el mercado?", ["Espacio donde interactúan oferta y demanda", "Una computadora", "Un archivo"], 0],
        ["¿Qué es la publicidad?", ["Comunicación para dar a conocer una oferta", "Un impuesto", "Una compra"], 0],
        ["¿Qué es un proveedor?", ["Persona o empresa que suministra bienes o servicios", "Un cliente", "Un competidor únicamente"], 0],
        ["¿Qué es la innovación?", ["Introducir mejoras o ideas nuevas", "Repetir errores", "Eliminar clientes"], 0],
        ["¿Qué es una necesidad del cliente?", ["Problema o deseo que busca satisfacer", "Un gasto del negocio", "Un documento"], 0],
        ["¿Qué es el ahorro?", ["Guardar parte de los recursos", "Gastar todo", "Aumentar las deudas"], 0],
        ["¿Qué ayuda a un emprendimiento?", ["Planificar, conocer clientes y controlar costos", "Improvisar siempre", "Ignorar las necesidades"], 0]
    ]

];


// ======================================================
// MOSTRAR EXAMEN FINAL
// ======================================================

function mostrarExamenFinal(i) {

    const materia = materiasEVA[i];
    const modulos = listaModulos(materia);
    const preguntas = bancoExamenes[i];

    if (!materia || !preguntas) {
        aviso("No se encontró el examen de esta materia.");
        return;
    }

    if (
        modulos.length !== 5 ||
        !modulos.every((_,j) => progreso[clave(i,j)])
    ) {
        aviso("Primero debes completar los cinco módulos.");
        return;
    }

    const anterior = examenesFinales[i];

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarModulos(${i})">
        ← Volver a la materia
    </button>

    <section class="eva-panel">

        <h1>📝 Examen final</h1>

        <h2>${escapar(nombreMateria(materia))}</h2>

        <p>Responde las 15 preguntas para demostrar lo aprendido.</p>

        <p>Calificación máxima: 10 puntos.</p>

        <p>Nota mínima para aprobar: 7/10.</p>

        <p>Intento número: ${(anterior?.intentos || 0) + 1}</p>

    </section>

    <form id="formularioExamen">

        ${preguntas.map((p,j) => `

            <article class="eva-tarjeta">

                <h3>${j+1}. ${p[0]}</h3>

                ${p[1].map((op,k) => `

                    <label style="display:block; padding:10px; margin:6px 0;">
                        <input
                            type="radio"
                            name="pregunta${j}"
                            value="${k}"
                            required
                        >
                        ${String.fromCharCode(65+k)}. ${op}
                    </label>

                `).join("")}

            </article>

        `).join("")}

        <button type="submit" class="eva-boton">
            Finalizar examen y calcular nota
        </button>

    </form>

    `;

    document.getElementById("formularioExamen")
        .addEventListener("submit", function(event) {

            event.preventDefault();
            evaluarExamenFinal(i);

        });

}


// ======================================================
// CALIFICAR EXAMEN FINAL
// ======================================================

function evaluarExamenFinal(i) {

    const preguntas = bancoExamenes[i];

    let correctas = 0;

    for (let j = 0; j < preguntas.length; j++) {

        const respuesta = document.querySelector(
            `input[name="pregunta${j}"]:checked`
        );

        if (!respuesta) {
            aviso("Debes responder todas las preguntas.");
            return;
        }

        if (Number(respuesta.value) === preguntas[j][2]) {
            correctas++;
        }

    }

    const nota = Math.round((correctas / preguntas.length) * 100) / 10;

    const aprobado = nota >= 7;

    const intentosAnteriores = examenesFinales[i]?.intentos || 0;

    examenesFinales[i] = {

        aprobado: aprobado,
        nota: nota,
        correctas: correctas,
        total: preguntas.length,
        intentos: intentosAnteriores + 1,
        fecha: new Date().toISOString()

    };

    guardarLocal();

    main.innerHTML = `

        <section class="eva-panel">

            ${
                aprobado
                ? `
                    <h1>🏆 ¡FELICIDADES!</h1>
                    <h2>¡Has aprobado el examen final!</h2>
                `
                : `
                    <h1>📚 Sigue aprendiendo</h1>
                    <h2>Esta vez no alcanzaste la nota mínima.</h2>
                `
            }

            <h2>Tu calificación: ${nota}/10</h2>

            <p>Respuestas correctas: ${correctas} de ${preguntas.length}</p>

            <p>Nota mínima: 7/10</p>

            ${
                aprobado
                ? `
                    <p>Ya puedes obtener tu certificado.</p>
                    <button class="eva-boton" onclick="imprimirCertificado(${i})">
                        Obtener certificado 🎓
                    </button>
                `
                : `
                    <p>Puedes estudiar nuevamente y repetir el examen.</p>
                    <button class="eva-boton" onclick="mostrarExamenFinal(${i})">
                        Volver a intentarlo
                    </button>
                `
            }

            <button class="eva-volver" onclick="mostrarModulos(${i})">
                Volver a los módulos
            </button>

        </section>

    `;

    guardarDatos();

}


// Cambiar la posición de las respuestas correctas para que
// no todas estén en la opción A.
bancoExamenes.forEach((preguntas, indiceMateria) => {
    preguntas.forEach((pregunta, indicePregunta) => {
        const opciones = pregunta[1];
        const cambio = (indiceMateria + indicePregunta) % opciones.length;

        pregunta[1] = opciones.map((_, indice) =>
            opciones[(indice - cambio + opciones.length) % opciones.length]
        );

        pregunta[2] = cambio;
    });
});

// ======================================================
// MOSTRAR EXAMEN FINAL
// ======================================================

function mostrarExamenFinal(i) {
    const materia = materiasEVA[i];

    if (!materia || !bancoExamenes[i]) {
        alert("No se encontró el examen de esta materia.");
        return;
    }

    const modulos = listaModulos(materia);
    const completos = modulos.every((_, j) => progreso[clave(i, j)]);

    if (!completos) {
        alert("Primero debes completar los cinco módulos de esta materia.");
        return;
    }

    const preguntas = bancoExamenes[i];

    main.innerHTML = `
        <section class="exam-final">
            <h2>📝 Examen final</h2>
            <h3>${materia.nombre}</h3>
            <p>Responde las ${preguntas.length} preguntas.</p>
            <p>La nota mínima para aprobar es 7/10.</p>

            <form id="formularioExamen">
                ${preguntas.map((p, j) => `
                    <div class="pregunta-examen">
                        <h3>${j + 1}. ${p[0]}</h3>

                        ${p[1].map((opcion, k) => `
                            <label class="opcion-examen">
                                <input
                                    type="radio"
                                    name="pregunta${j}"
                                    value="${k}"
                                    required
                                >
                                ${String.fromCharCode(65 + k)}. ${opcion}
                            </label>
                        `).join("")}
                    </div>
                `).join("")}

                <button type="submit" class="btn-principal">
                    Entregar examen
                </button>
            </form>

            <button class="btn-secundario" onclick="mostrarModulos(${i})">
                Volver a los módulos
            </button>
        </section>
    `;

    document.getElementById("formularioExamen").addEventListener("submit", function(e) {
        e.preventDefault();
        evaluarExamenFinal(i);
    });
}

// ======================================================
// EVALUAR EXAMEN FINAL
// ======================================================

function evaluarExamenFinal(i) {
    const preguntas = bancoExamenes[i];
    let correctas = 0;

    for (let j = 0; j < preguntas.length; j++) {
        const seleccionada = document.querySelector(
            `input[name="pregunta${j}"]:checked`
        );

        if (!seleccionada) {
            alert("Debes responder todas las preguntas.");
            return;
        }

        if (Number(seleccionada.value) === preguntas[j][2]) {
            correctas++;
        }
    }

    const nota = Math.round((correctas / preguntas.length) * 100) / 10;
    const aprobado = nota >= 7;

    if (typeof examenesFinales === "undefined") {
        alert("No se encontró el registro de exámenes finales.");
        return;
    }

    const intentosAnteriores = examenesFinales[i]?.intentos || 0;

    examenesFinales[i] = {
        aprobado: aprobado || examenesFinales[i]?.aprobado === true,
        nota: nota,
        correctas: correctas,
        total: preguntas.length,
        intentos: intentosAnteriores + 1,
        fecha: new Date().toLocaleDateString()
    };

    guardarLocal();
    guardarDatos();

    main.innerHTML = `
        <section class="exam-final resultado-examen">
            <h2>${aprobado ? "🎉 ¡Examen aprobado!" : "📚 Sigue practicando"}</h2>

            <h3>Tu calificación: ${nota}/10</h3>

            <p>Respuestas correctas: ${correctas} de ${preguntas.length}</p>

            <p>
                ${aprobado
                    ? "¡Excelente trabajo! Ya puedes obtener tu certificado."
                    : "Necesitas una nota mínima de 7/10. Puedes volver a intentarlo."}
            </p>

            ${aprobado
                ? `<button class="btn-principal" onclick="imprimirCertificado(${i})">
                    🏆 Obtener certificado
                   </button>`
                : `<button class="btn-principal" onclick="mostrarExamenFinal(${i})">
                    Volver a intentar
                   </button>`}

            <button class="btn-secundario" onclick="mostrarModulos(${i})">
                Volver a los módulos
            </button>
        </section>
    `;
}
Object.assign(window, {

    mostrarFormulario,
    recuperarPassword,
    mostrarInicio,
    mostrarMaterias,
    mostrarModulos,
    abrirModulo,
    evaluarModulo,
    mostrarProgreso,
    mostrarDiplomas,
    imprimirCertificado,
   mostrarExamenFinal,
evaluarExamenFinal,
    cerrarSesion,
    seleccionarLetra

});
