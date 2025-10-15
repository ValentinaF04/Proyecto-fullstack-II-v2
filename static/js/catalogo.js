/* 
===========================
    CATALOGO
===========================
*/

//espero a que el contenido html esté completamente cargado antes de ejecutar el js
document.addEventListener('DOMContentLoaded', () => { //DOMContentLoaded es unu evento integrado en navegadores web, es como una señal de "listo" que envía el navegador

    const contenedorDestacados = document.getElementById('contenedor-productos-destacados');
    const contenedorCatalogo = document.getElementById('contenedor-catalogo');


    //Función mostrar productos
    /*Entonces ahora debo crear una función que contenga 
    el lugar del html donde se pondrán las tarjetas y la lista 
    de producutos que debo mostrar*/

    const mostrarProductos = (contenedor, arrayProductos) => {

        //primero debo limpiar mi contenedor para no duplicar contenido
        contenedor.innerHTML = '';

        //voy a crear unua funcion que guarde el html de todas las tarjetas
        //utilizaremos map para recorrer los productos del arrayProductos
        const cardsHTML = arrayProductos.map(producto => {
            
            const precioFormateado = `$${producto.price.toLocaleString('es-CL')}`;

            //ahora debo retornar un bloque html con los datos de cada producto
            return `
            <div class="col-lg-4 col-md-6 col-12 mb-4">
                <div class="card product-card h-100">
                    <img src="${producto.imageUrl}" class="card-img-top" alt="${producto.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title"> ${producto.name}</h5>
                        <p class="card-text text-body-secondary">${producto.description}</p>
                        <div class="mt-auto">
                            <span class="badge bg-success">-${producto.discount}%</span>
                            <p class="product-price my-2">${precioFormateado}</p>
                            <button class="btn btn-primary w-100" onclick="agregarAlCarrito(${producto.id})">Añadir al carrito</button>
                        </div>
                    </div>
                </div>
            </div>
            `; 
        }).join('');

        contenedor.innerHTML = cardsHTML;
    }

    //llamamos a la función
    if(contenedorDestacados){
        const mezclarProductos = [...productos].sort(() => 0.5 - Math.random());
        const prodAleatorios = mezclarProductos.slice(0,3);
        mostrarProductos(contenedorDestacados, prodAleatorios);
    }

    if(contenedorCatalogo){
        mostrarProductos(contenedorCatalogo, productos);
    }
});