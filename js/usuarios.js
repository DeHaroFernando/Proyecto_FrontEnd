
// REGI

const formularioRegistro = document.getElementById("formRegistro");

if (formularioRegistro) {

    formularioRegistro.addEventListener("submit", function(event) {
        event.preventDefault();

        let nombre = document.getElementById("nombre").value;
        let correo = document.getElementById("correo").value.trim().toLowerCase();
        let contrasena = document.getElementById("contrasena").value;
        let confirmar = document.getElementById("confirmar").value;
        let rol = document.getElementById("rol").value;

        if (contrasena !== confirmar) {
            alert("Las contraseñas no coinciden");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        let existe = usuarios.find(usuario => usuario.correo === correo);

        if (existe) {
            alert("Este correo ya está registrado");
            return;
        }

        let nuevoUsuario = {
            nombre: nombre,
            correo: correo,
            contrasena: contrasena,
            rol: rol,
            fechaRegistro: new Date().toLocaleDateString("es-MX")
        };

        usuarios.push(nuevoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Registro exitoso");

        window.location.href = "login.html";

    });

}


// inicio de sesión de usuario

const formularioLogin = document.getElementById("formLogin");

if (formularioLogin) {

    formularioLogin.addEventListener("submit", function(event) {

        event.preventDefault();

        let correo = document.getElementById("correo").value.trim().toLowerCase();
        let contrasena = document.getElementById("contrasena").value;

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Buscar la cuenta
        let usuario = usuarios.find(usuario =>
            usuario.correo === correo &&
            usuario.contrasena === contrasena
        );

         if (!usuario) {

            alert("Correo o contraseña incorrectos");
            return;

        }

        // Guardar los datos de la sesion
        let usuarioActivo = {
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol
        };

        sessionStorage.setItem(
            "usuarioActivo",
            JSON.stringify(usuarioActivo)
        );

        
        if (usuario.rol === "admin") {

            window.location.href = "admin.html";

        } else if (usuario.rol === "usuario") {

            window.location.href = "progreso.html";

        } else {

            alert("Perfil de usuario no reconocido");

        }

    });

}

// Consulta de usuarios

const botonConsultar = document.getElementById("consultarUsuarios");

if (botonConsultar) {
    botonConsultar.addEventListener("click", function() {

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        let lista = document.getElementById("listaUsuarios");

        if (usuarios.length === 0) {
            lista.innerHTML = "<p>No hay usuarios registrados.</p>";
            return;
        }

        let tabla = `
            <table>
                <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                </tr>
        `;

        usuarios.forEach(function(usuario) {
            tabla += `
                <tr>
                    <td>${usuario.nombre}</td>
                    <td>${usuario.correo}</td>
                    <td>${usuario.rol}</td>
                </tr>
            `;
        });

        tabla += "</table>";

        lista.innerHTML = tabla;
    });
}

if (window.location.pathname.endsWith("admin.html")) {

    let sesionAdmin = JSON.parse(sessionStorage.getItem("usuarioActivo"));

    if (!sesionAdmin) {
        alert("Debes iniciar sesión para acceder");
        window.location.href = "login.html";
    }
    else if (sesionAdmin.rol !== "admin") {
        alert("No tienes permiso para acceder a esta página");
        window.location.href = "progreso.html";
    }

}


// PERFIL DE USUARIO

if (window.location.pathname.endsWith("perfil.html")) {

    let usuarioActivo = JSON.parse(
        sessionStorage.getItem("usuarioActivo")
    );

    if (!usuarioActivo) {

        alert("Debes iniciar sesión para acceder");

        window.location.href = "login.html";

    } else {

        let usuarios = JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

        let usuario = usuarios.find(
            u => u.correo === usuarioActivo.correo
        );

        if (!usuario) {

            alert("No se encontró la cuenta");

            window.location.href = "login.html";

        } else {

            document.getElementById("perfilNombre").textContent =
                usuario.nombre;

            document.getElementById("perfilCorreo").textContent =
                usuario.correo;

            document.getElementById("infoNombre").textContent =
                usuario.nombre;

            document.getElementById("infoCorreo").textContent =
                usuario.correo;

            let fecha = usuario.fechaRegistro || "No disponible";

            document.getElementById("perfilFecha").textContent =
                "Miembro desde: " + fecha;

            document.getElementById("datoFecha").textContent =
                fecha;

        }

    }

}

// control de acceso

if (window.location.pathname.endsWith("progreso.html")) {

    let usuarioActivo = JSON.parse(
        sessionStorage.getItem("usuarioActivo")
    );

    if (!usuarioActivo) {

        alert("Debes iniciar sesión para acceder");

        window.location.href = "login.html";

    } else if (usuarioActivo.rol !== "usuario") {

        alert("Esta página es exclusiva para usuarios");

        window.location.href = "admin.html";

    } else {

        document.getElementById("bienvenidaUsuario").textContent =
            "¡Bienvenido, " + usuarioActivo.nombre + "!";

    }

}


// cerrar sesión

const botonCerrarSesion = document.getElementById("cerrarSesion");

if (botonCerrarSesion) {

    botonCerrarSesion.addEventListener("click", function() {

        let confirmar = confirm("¿Estás seguro de que deseas cerrar sesión?");

        if (confirmar) {

            sessionStorage.removeItem("usuarioActivo");

            alert("Sesión cerrada correctamente");

            window.location.href = "index.html";

        }

    });

}


