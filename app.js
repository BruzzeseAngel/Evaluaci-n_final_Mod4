class GestorUsuarios {
    constructor() {
        this.usuarios = [];

        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

        xhr.onload = () => {
            if (xhr.status === 200) {
                this.usuarios = JSON.parse(xhr.responseText);
                console.log("Datos cargados correctamente.");
            } else {
                console.error("Error al cargar los datos de la API.");
            }
        };
        xhr.send();
    }

    buscarUsuario(nombreIngresado) {
        return this.usuarios.find(usuario => usuario.name.toLowerCase() === nombreIngresado.toLowerCase());
    }

    listarNombres() {
        console.log("--- NOMBRES DE USUARIOS ---");
        this.usuarios.forEach(usuario => console.log(usuario.name));
    }

    infoBasica() {
        const nombre = prompt("ingrese el nombre completo del usuario (Ej: Leanne Graham): ");

        if(!nombre) return;

        const usuario = this.buscarUsuario(nombre);
        if(usuario) {
            console.log(`--- INFO BÁSICA DE ${usuario.name} ---`);
            console.log(`Username: ${usuario.username}`);
            console.log(`Correo: ${usuario.email}`);
        } else {
            console.warn(`No se encontró ningún usuario con el nombre: ${nombre}`);
        }
    }

    direccionUsuario() {
        const nombre = prompt("Ingrese el nombre completo del usuario (Ej: Ervin Howell): ");
        if(!nombre) return;

        const usuario = this.buscarUsuario(nombre);
        if(usuario) {
            console.log(`--- DIRECCIÓN DE ${usuario.name} ---`);
            console.log(usuario.address);
        } else {
            console.warn(`No se encontró ningún usuario con el nombre: ${nombre}`);
        }
    }

    infoAvanzada(){
        const nombre = prompt("Ingrese el nombre completo del usuario: ");
        if(!nombre) return;

        const usuario = this.buscarUsuario(nombre);
        if(usuario) {
            console.log(`--- INFO AVANZADA DE ${usuario.name} ---`);
            console.log(`Teléfono: ${usuario.phone}`);
            console.log(`Sitio Web: ${usuario.website}`);
            console.log("Compañia: ", usuario.company);
        } else {
            console.warn(`No se encontró ningún usuario con el nombre: ${nombre}`);
        }
    }

    listarCompanias() {
        console.log("--- COMPAÑIAS Y CATCHPHRASE ---");
        this.usuarios.forEach(usuario =>
        {
            console.log(`Empresa: ${usuario.company.name} | Frase clave: "${usuario.company.catchPhrase}"`);
        });
    }

    listarNombresOrdenados(){
        console.log("--- NOMBRES ORDENADOS ALFABÉTICAMENTE ---");
        const nombres = this.usuarios.map(usuario => usuario.name);
        nombres.sort();
        nombres.forEach(nombre => console.log(nombre));
    }
}

const gestor = new GestorUsuarios();