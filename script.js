// --- SELECCIÓN DE ELEMENTOS DEL DOM ---
const btn_iniciar_sesion = document.getElementById("btn__iniciar-sesion");
const btn_registrarse = document.getElementById("btn__registrarse");
const formulario_login = document.querySelector(".formulario__login");
const formulario_register = document.querySelector(".formulario__register");
const contenedor_login_register = document.querySelector(".contenedor__login-register");
const caja_trasera_login = document.querySelector(".caja__trasera-login");
const caja_trasera_register = document.querySelector(".caja__trasera-register");

// --- EVENTOS PARA ANIMACIONES ---
btn_iniciar_sesion.addEventListener("click", iniciarSesion);
btn_registrarse.addEventListener("click", register);
window.addEventListener("resize", anchoPage);

// --- LÓGICA DE REGISTRO ---
formulario_register.addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = {
        nombre_completo: document.getElementById('reg_nombre').value,
        email: document.getElementById('reg_email').value,
        rol: document.getElementById('reg_rol').value,
        password: document.getElementById('reg_password').value
    };

    try {
        const respuesta = await fetch('http://localhost:3000/registro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        const resultado = await respuesta.text();
        if (respuesta.ok) {
            alert("¡Éxito!: " + resultado);
            formulario_register.reset();
            iniciarSesion();
        } else {
            alert("Error: " + resultado);
        }
    } catch (error) {
        alert("No se pudo conectar con el servidor.");
    }
});

// --- LÓGICA DE LOGIN ---
const formLogin = document.getElementById("formulario-login");
formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById('login_email').value;
    const pass = document.getElementById('login_password').value;

    try {
        const respuesta = await fetch('http://localhost:3000/auth-login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ email: email, password: pass })
        });

        if (respuesta.ok) {
            const usuario = await respuesta.json();
            // Guardamos sesión
            localStorage.setItem('nombreUsuario', usuario.nombre_completo);
            localStorage.setItem('rolUsuario', usuario.rol);

            // Redirección profesional
            if (usuario.rol === 'Jefe') {
                window.location.href = "panel_jefe.html";
            } else {
                window.location.href = "panel_cajero.html";
            }
        } else {
            alert("Correo o contraseña incorrectos");
        }
    } catch (error) {
        alert("Error de conexión con el servidor");
    }
});

// --- FUNCIONES DE DISEÑO (ANCHO Y MOVIMIENTO) ---
function anchoPage() {
    if (window.innerWidth > 850) {
        caja_trasera_register.style.display = "block";
        caja_trasera_login.style.display = "block";
    } else {
        caja_trasera_register.style.display = "block";
        caja_trasera_register.style.opacity = "1";
        caja_trasera_login.style.display = "none";
        formulario_login.style.display = "block";
        contenedor_login_register.style.left = "0px";
        formulario_register.style.display = "none";
    }
}
anchoPage();

function iniciarSesion() {
    if (window.innerWidth > 850) {
        formulario_login.style.display = "block";
        contenedor_login_register.style.left = "10px";
        formulario_register.style.display = "none";
        caja_trasera_register.style.opacity = "1";
        caja_trasera_login.style.opacity = "0";
    } else {
        formulario_login.style.display = "block";
        contenedor_login_register.style.left = "0px";
        formulario_register.style.display = "none";
        caja_trasera_register.style.display = "block";
        caja_trasera_login.style.display = "none";
    }
}

function register() {
    if (window.innerWidth > 850) {
        formulario_register.style.display = "block";
        contenedor_login_register.style.left = "410px";
        formulario_login.style.display = "none";
        caja_trasera_register.style.opacity = "0";
        caja_trasera_login.style.opacity = "1";
    } else {
        formulario_register.style.display = "block";
        contenedor_login_register.style.left = "0px";
        formulario_login.style.display = "none";
        caja_trasera_register.style.display = "none";
        caja_trasera_login.style.display = "block";
        caja_trasera_login.style.opacity = "1";
    }
}