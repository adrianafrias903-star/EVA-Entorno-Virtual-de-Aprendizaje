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

    const registro = document.getElementById("register-form");

    if (registro) {
        registro.addEventListener("submit", async e => {
            e.preventDefault();

            const nombre = document.getElementById("register-name").value.trim();
            const email = document.getElementById("register-email").value.trim();
            const password = document.getElementById("register-password").value;
            const confirmacion = document.getElementById("register-confirm").value;

            if (!nombre || !email || !password || !confirmacion) {
                return mensajeFormulario("register-message","Completa todos los campos.",true);
            }

            if (password.length < 6) {
                return mensajeFormulario("register-message","La contraseña debe tener al menos 6 caracteres.",true);
            }

            if (password !== confirmacion) {
                return mensajeFormulario("register-message","Las contraseñas no coinciden.",true);
            }

            try {
                mensajeFormulario("register-message","Creando cuenta...");

                const cuenta = await auth.createUserWithEmailAndPassword(email,password);

                await cuenta.user.updateProfile({
                    displayName:nombre
                });

                await db.collection("usuarios").doc(cuenta.user.uid).set({
    nombre:nombre,
    correo:email,
    progreso:{},
    calificaciones:{},
    respuestasPracticas:{},
    examenesFinales:{},
    puntos:0
});
                });

            } catch(error) {
                mensajeFormulario("register-message",traducirError(error),true);
            }
        });
    }

    const login = document.getElementById("login-form");

    if (login) {
        login.addEventListener("submit", async e => {
            e.preventDefault();

            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;

            try {
                mensajeFormulario("login-message","Ingresando...");
                await auth.signInWithEmailAndPassword(email,password);
            } catch(error) {
                mensajeFormulario("login-message",traducirError(error),true);
            }
        });
    }

});

function mensajeFormulario(id,texto,error=false) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = texto;
        elemento.style.color = error ? "#ff879b" : "#63e7bd";
    }
}

function traducirError(error) {
    const errores = {
        "auth/email-already-in-use":"Este correo ya está registrado.",
        "auth/invalid-email":"El correo no es válido.",
        "auth/weak-password":"La contraseña debe tener al menos 6 caracteres.",
        "auth/user-not-found":"No existe una cuenta con ese correo.",
        "auth/wrong-password":"La contraseña es incorrecta.",
        "auth/invalid-credential":"Correo o contraseña incorrectos.",
        "auth/too-many-requests":"Demasiados intentos. Inténtalo más tarde.",
        "auth/network-request-failed":"Revisa tu conexión a internet."
    };

    return errores[error.code] || "Ocurrió un error. Inténtalo nuevamente.";
}

async function recuperarPassword() {
    const email = document.getElementById("login-email")?.value.trim();

    if (!email) {
        mensajeFormulario("login-message","Escribe tu correo primero.",true);
        return;
    }

    try {
        await auth.sendPasswordResetEmail(email);
        mensajeFormulario("login-message","Te enviamos un correo para recuperar tu contraseña.");
    } catch(error) {
        mensajeFormulario("login-message",traducirError(error),true);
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
        nombre:usuario,
        correo:correo,
        progreso:{},
        calificaciones:{},
        respuestasPracticas:{},
        examenesFinales:{},
        puntos:0
    });
}
            });
        }

        document.getElementById("login-screen")?.classList.add("hidden");
        document.getElementById("app")?.classList.remove("hidden");

        const nombre = document.getElementById("user-name");

        if (nombre) nombre.textContent = usuario;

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

    if (
        mods.length !== 5 ||
        !mods.every((_,j) => progreso[clave(i,j)])
    ) {
        aviso("Debes completar los cinco módulos.");
        return;
    }

    main.innerHTML = `

    <button class="eva-volver" onclick="mostrarDiplomas()">← Certificados</button>

    <section class="eva-certificado">

        <h1>🎓 EVA</h1>

        <h2>CERTIFICADO DE FINALIZACIÓN</h2>

        <p>Se certifica que</p>

        <h1>${escapar(usuario)}</h1>

        <p>Ha completado satisfactoriamente los cinco módulos de:</p>

        <h2>${escapar(nombreMateria(materia))}</h2>

        <p>
            Reconocemos su esfuerzo, dedicación y compromiso con el aprendizaje.
        </p>

        <p>Fecha: ${new Date().toLocaleDateString("es-EC")}</p>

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
    cerrarSesion,
    seleccionarLetra

});
