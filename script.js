const productos = [
{ 
    nombre: ' MCL39',
    descripcion: 'Alta velocidad.',
    precio: 999.99,
    imagen: 'img11.png'
 },
 {
    nombre: 'RB21"',
    descripcion: 'Auto de los mas veloces de la temporada.',
    precio: 8999.99,
    imagen: 'img22.png'
 },
 {
    nombre: 'SF-25',
    descripcion: 'Algo lento pero de buena calidad.',
    precio: 12000.00,
    imagen: 'img33.png'
    },
    {
    nombre: 'Mercedes-AMG F1 W16 E PERFORMANCE', 
    descripcion: 'Veloz, buena calidad.',
    precio: 5499.99,
    imagen: 'img44.png'
 }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    catalogo.appendChild(card);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;