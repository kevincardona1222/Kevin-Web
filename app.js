document.addEventListener("DOMContentLoaded", () => {

  // 📦 DATOS (tus 5 categorías)
  const categorias = {
    Componentes: [
      { nombre: "RAM 8GB", precio: 500 },
      { nombre: "Procesador i5", precio: 3000 },
      { nombre: "Tarjeta Madre", precio: 1500 }
    ],
    Dispositivos: [
      { nombre: "Mouse Gamer", precio: 300 },
      { nombre: "Teclado Mecánico", precio: 800 },
      { nombre: "Audífonos", precio: 600 }
    ],
    Redes: [
      { nombre: "Router WiFi", precio: 700 },
      { nombre: "Cable Ethernet", precio: 150 },
      { nombre: "Switch", precio: 1200 }
    ],
    Accesorios: [
      { nombre: "USB 64GB", precio: 200 },
      { nombre: "Disco duro 1TB", precio: 1000 },
      { nombre: "SSD 1TB", precio: 1800 }
    ],
    Mantenimiento: [
      { nombre: "Pasta térmica", precio: 100 },
      { nombre: "Aire comprimido", precio: 120 },
      { nombre: "Kit limpieza", precio: 200 }
    ]
  };

  let carrito = [];

  const $ = id => document.getElementById(id);

  // 🔹 Mostrar categorías
  $("categorias").innerHTML = Object.keys(categorias)
    .map(cat => `<div class="categoria">${cat}</div>`)
    .join("");

  // 🔹 Click en categoría → mostrar productos
  $("categorias").onclick = e => {
    if (!e.target.classList.contains("categoria")) return;

    const cat = e.target.textContent;

    $("productos").innerHTML = categorias[cat]
      .map((p, i) => `
        <div class="card">
          <h4>${p.nombre}</h4>
          <p>$${p.precio}</p>
          <button data-i="${i}" data-cat="${cat}">Comprar</button>
        </div>
      `).join("");
  };

  // 🔹 Agregar al carrito
  $("productos").onclick = e => {
    if (e.target.tagName !== "BUTTON") return;

    const { i, cat } = e.target.dataset;
    carrito.push(categorias[cat][i]);

    carritoUI();
  };

  // 🔹 Carrito (simple)
  function carritoUI() {
    let total = 0;

    $("lista-carrito").innerHTML = carrito.map((p, i) => {
      total += p.precio;
      return `
        <li>
          ${p.nombre} - $${p.precio}
          <button data-i="${i}">❌</button>
        </li>
      `;
    }).join("");

    $("contador").textContent = carrito.length;
    $("total").textContent = "Total: $" + total;
  }

  // 🔹 Eliminar del carrito
  $("lista-carrito").onclick = e => {
    if (!e.target.dataset.i) return;

    carrito.splice(e.target.dataset.i, 1);
    carritoUI();
  };

  // 🔹 UI carrito
  $("btnCarrito").onclick = () =>
    $("carrito").classList.toggle("activo");

  $("cerrarCarrito").onclick = () =>
    $("carrito").classList.remove("activo");

});