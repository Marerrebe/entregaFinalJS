function mostrarProductos(){
    let grilla = document.getElementById("grilla-productos");
    grilla.innerHTML = "";

    for (let i = 0; i < productos.length; i++){
        let producto = productos[i];

    // importante esta comilla `(backtick) para el innerHTML
        grilla.innerHTML += `
        <article class="card">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="card-info">
                <span class="categoria">${producto.categoria}</span>
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <span class="precio">$${producto.precio}</span>
                <button onclick="agregarProducto(${producto.id})">
                   <i class ="fa-solid fa cart-plus"> </i> Agregar al carrito
                </button>
            </div>
        </article>
        `;
    }
}

mostrarProductos();

// // Carrito: guarda los productos que se van agregando y aparece en la consola del navegador

// function agregarProducto(id){
//     console.log("Producto agregado:", id);
// }


/*la card como estaba en el html anterior puesta una x una
<article class="card">
        <img src="imagenes/lanoche.webp" alt="La noche estrellada">
       <div class="card-info">
          <h3>La noche estrellada</h3>
         <p>Van Gogh</p>
         <button><i class="fa-solid fa-cart-plus"></i> Agregar al carrito</button>
        </div>
      </article> */