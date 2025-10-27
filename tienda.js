
console.log("¡La consola esta funcionando correctamente!")
alert("Hola bienvenido a tu tienda a continuación podras agregar productos, venderlos, modificarlos y eliminarlos de ser necesario. Para abrir la consola presiona la tecla F12 de tu teclado.");
let confirmConsola = confirm ("Se deberia ver el siguiente mensaje en la consola '¡La consola esta funcionando correctamente!', para confirmar presióna CONTINUAR de lo contrario presióna CANCELAR para recargar la pagina y continuar correctamente.");

const menuPrincipal = ["Productos Cargados", "Agregar Nuevo", "Eliminar Producto", "Actualizador de Precios", "Salir del Programa"];

let productos = [
    {codigo: 100, descrip: "arroz x 1kg", precio: 450},
    {codigo: 101, descrip: "fideos x 1kg", precio: 600}
];

let continuarUsando = true;

if (confirmConsola && continuarUsando) {
    menu();
} else {
    location.reload();
}


function menu(seleccion){
    switch (seleccion) {
    case 1:
        titulo("--PRODUCTOS CARGADOS--");
        organizadorProductos();
        let selectorProductos = Number(prompt("Para MODIFICAR un producto escriba el codigo o escriba '0' para volver al MENU PRINCIPAL."));
        modificadorProductos(selectorProductos);
        break;
    case 2:
        titulo("--AGERGAR PRODUCTOS--");
        organizadorProductos();
        let codigoProducto = Number(prompt("Para AGREGAR un producto escriba un codigo no existente o escriba '0' para volver al MENU PRINCIPAL."));
        agregarProducto(codigoProducto);
        break;
    case 3:
        titulo("--ELIMINAR PRODUCTO--");
        organizadorProductos();
        let eliminadorProductos = Number(prompt("Para ELIMINAR un producto escriba el codigo o escriba '0' para volver al MENU PRINCIPAL."));
        eliminarProductos(eliminadorProductos);
        break;
    case 4:
        titulo("--ACTUALIZADOR DE PRECIOS DINAMICO--");
        organizadorProductos();
        let porcentajeActualizacion = Number(prompt("Para ACTUALIZAR todos los precios escriba el porcenaje (ej:20) a aumentar o escriba '0' para volver al MENU PRINCIPAL."));
        actualizadorDinamico(porcentajeActualizacion);
        break; 
    case 5:
        console.clear();
        salir();
        alert("Hasta Luego!");
        break;
    default:
        titulo("--MENU PRINCIPAL--");
        organizadorNumerico(menuPrincipal);
        let selector = Number(prompt("Escriba del 1 al 5 segun la funcion que necesite utilizar."));
        console.clear();
        menu(selector);
    }
}

function titulo(comentario){
    console.log(comentario);
}

function organizadorNumerico(array){
    for (let i = 0; i < array.length; i++) {
        console.log(`${i+1}.${array[i]}`);
    }
}

function organizadorProductos(){
    for (let i = 0; i < productos.length; i++) {
        console.log(productos[i]);
    }
}

function modificadorProductos(codigoProd){
    let buscador = productos.find(p => p.codigo === codigoProd);
    if(buscador !== undefined && codigoProd>0){
        confirm("Se modificará el producto: "+ buscador.descrip);
        let nuevaDescrip = prompt("Escriba la nueva descripcion del producto");
        buscador.descrip = nuevaDescrip;
        let nuevoPrecio = Number(prompt("Escriba el nuevo precio del producto"));
        buscador.precio = nuevoPrecio;
        alert("Producto modificado con exito!");
        console.clear();
        menu(1);
    }else if (codigoProd==0) {
        console.clear();
        menu();
    }
    else{
        alert("El producto no existe");
        console.clear();
        menu(1);
    }
}

function agregarProducto(codigo){
    let buscador = productos.find(p => p.codigo === codigo);
    if(buscador !== undefined){
        alert("Ya existe un producto con el codigo", codigo);
        console.clear();
        menu(2);
    }else if(codigo === 0){
        console.clear();
        menu();
    }else{
        let descripcion = prompt("Escriba la descripcion del producto");
        let precio = Number(prompt("Escriba el precio del producto"));
        productos.push({codigo: codigo, descrip: descripcion, precio: precio});
        alert(`¡El producto ${codigo}-${descripcion}-$${precio} se a cargado correctamente!`);
        console.clear();
        menu(2);
    }
}

function eliminarProductos(codigoProd){
    let buscador = productos.find(p => p.codigo === codigoProd);
    if(buscador !== undefined & codigoProd>0){
        let confirmacion = confirm("¿Seguro que desea eliminar el producto -"+ buscador.descrip + "- de tu lista de precios?");
        if (confirmacion) {
            productos = productos.filter(p=>p.codigo !== codigoProd)
            alert("¡Producto Eliminado con exito!");
            console.clear();
            menu(3);    
        } else {
            alert("¡No se elimino el producto!");
            console.clear();
            menu(3);
        }
    }else if (codigoProd==0) {
        console.clear();
        menu();
    }
    else{
        alert("El producto no existe");
        console.clear();
        menu(3);
    }
}

function actualizadorDinamico(porcentaje){
    if (porcentaje !== 0) {
        let confirmacion = confirm("Seguro que desea modificar todos los precios un "+porcentaje+"%");
            if (confirmacion) {
            for (let i = 0; i < productos.length; i++) {
                let precioActual = productos[i].precio;
                let precioNvo = precioActual+(precioActual*porcentaje/100);
                let precioRedondo = Math.round(precioNvo / 10) * 10;
                productos[i].precio = precioRedondo;
            }
            if (porcentaje>0){
                alert("Todos tus precios se han aumentado un "+porcentaje+"%"); 
            } else {
                alert("Todos tus precios se han bajado un "+porcentaje+"%");  
            }
            console.clear();
            menu(4);  
        }else{
            alert("Los productos no fueron modificados");
            console.clear();
            menu(4);
        }
    }else{
        console.clear();
        menu();
    }
}

function salir(){
    continuarUsando = false;
    console.log("Ya puedes cerrar el navegador");
}


