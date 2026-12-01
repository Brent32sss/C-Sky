// C-Sky: navegación, selección de productos y carrito de demostración.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu");
  const btnMenu = document.getElementById("btn-menu");
  if (menu && btnMenu) {
    btnMenu.addEventListener("click", () => {
      const abierto = menu.classList.toggle("abierto");
      btnMenu.classList.toggle("activo", abierto);
      btnMenu.setAttribute("aria-expanded", String(abierto));
      btnMenu.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú",
      );
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("abierto");
        btnMenu.classList.remove("activo");
        btnMenu.setAttribute("aria-expanded", "false");
      }),
    );
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !btnMenu.contains(e.target)) {
        menu.classList.remove("abierto");
        btnMenu.classList.remove("activo");
        btnMenu.setAttribute("aria-expanded", "false");
      }
    });
  }
  const pagina = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === pagina) {
      a.classList.add("activo");
      a.setAttribute("aria-current", "page");
    }
  });

  const productos = {
    "Camisa Brisa": {
      precio: 39,
      imagen: "img/camisa.jpg",
      descripcion:
        "Camisa de lino suave y corte holgado para los días cálidos.",
      categoria: "Camisas",
      colores: ["Blanco", "Arena", "Celeste"],
      tallas: ["S", "M", "L", "XL"],
    },
    "Top Ola": {
      precio: 24,
      imagen: "img/top.jpg",
      descripcion: "Top de algodón fresco con tirantes, ideal para combinar.",
      categoria: "Tops",
      colores: ["Blanco", "Negro", "Coral"],
      tallas: ["S", "M", "L", "XL"],
    },
    "Short Playa": {
      precio: 29,
      imagen: "img/short.jpg",
      descripcion: "Short ligero de secado rápido y bolsillos prácticos.",
      categoria: "Shorts",
      colores: ["Arena", "Azul", "Blanco"],
      tallas: ["S", "M", "L", "XL"],
    },
    "Pantalón Lino": {
      precio: 44,
      imagen: "img/pantalon.jpg",
      descripcion: "Pantalón ligero de lino y pierna ancha.",
      categoria: "Bottoms",
      colores: ["Arena", "Blanco", "Negro"],
      tallas: ["S", "M", "L", "XL"],
    },
    "Vestido Mediodía": {
      precio: 49,
      imagen: "img/vestido.jpg",
      descripcion: "Vestido midi de algodón ligero para un look fresco.",
      categoria: "Vestidos",
      colores: ["Blanco", "Coral", "Azul"],
      tallas: ["S", "M", "L", "XL"],
    },
    "Gorra Sol": {
      precio: 19,
      imagen: "img/gorra2.jpg",
      descripcion: "Gorra ajustable para protegerte del sol.",
      categoria: "Accesorios",
      colores: ["Arena", "Azul", "Negro"],
      tallas: ["Única"],
    },
    "Sandalia Brisa": {
      precio: 32,
      imagen: "img/sandaliass.jpg",
      descripcion: "Sandalias cómodas para paseos de verano.",
      categoria: "Calzado",
      colores: ["Arena", "Negro", "Blanco"],
      tallas: ["36", "37", "38", "39", "40"],
    },
    "Polo Costa": {
      precio: 26,
      imagen: "img/polo.jpg",
      descripcion:
        "Polo básico y suave para combinar con tus prendas favoritas.",
      categoria: "Camisas",
      colores: ["Blanco", "Celeste", "Verde"],
      tallas: ["S", "M", "L", "XL"],
    },
  };
  const leerCarrito = () => {
    try {
      return JSON.parse(localStorage.getItem("csky-carrito") || "[]");
    } catch {
      return [];
    }
  };
  const guardarCarrito = (carrito) => {
    localStorage.setItem("csky-carrito", JSON.stringify(carrito));
    actualizarContador();
    document.dispatchEvent(new Event("csky:carrito"));
  };
  // Bootstrap Toast: notificaciones emergentes
  const mostrarToast = (texto, tipo = "primary", verCarrito = false) => {
    if (!window.bootstrap) return;
    let cont = document.getElementById("toasts-csky");
    if (!cont) {
      cont = document.createElement("div");
      cont.id = "toasts-csky";
      cont.className = "toast-container position-fixed bottom-0 end-0 p-3";
      document.body.appendChild(cont);
    }
    const el = document.createElement("div");
    el.className = `toast align-items-center text-bg-${tipo} border-0`;
    el.setAttribute("role", "alert");
    el.setAttribute("aria-live", "assertive");
    const ver = verCarrito && document.getElementById("panelCarrito")
      ? '<button type="button" class="btn btn-sm btn-light ms-2" data-bs-toggle="offcanvas" data-bs-target="#panelCarrito">Ver carrito</button>' : "";
    el.innerHTML = `<div class="d-flex"><div class="toast-body">${texto}${ver}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button></div>`;
    cont.appendChild(el);
    el.addEventListener("hidden.bs.toast", () => el.remove());
    new bootstrap.Toast(el, { delay: 3500 }).show();
  };
  window.mostrarToast = mostrarToast;
  function actualizarContador() {
    const total = leerCarrito().reduce((n, p) => n + p.cantidad, 0);
    document
      .querySelectorAll("[data-contador-carrito]")
      .forEach((el) => (el.textContent = total));
  }
  actualizarContador();
  // Bootstrap Modal: vista rápida, llenada con el catálogo "productos" existente
  const modalProducto = document.getElementById("modalProducto");
  if (modalProducto) {
    modalProducto.addEventListener("show.bs.modal", (e) => {
      const nombre = e.relatedTarget && e.relatedTarget.dataset.producto;
      const p = productos[nombre];
      if (!p) return e.preventDefault();
      const q = (s) => modalProducto.querySelector(s);
      const etiquetas = (lista) => lista.map((t) => `<span class="badge text-bg-light border">${t}</span>`).join("");
      q("#modalProductoTitulo").textContent = nombre;
      q("[data-modal-imagen]").src = p.imagen;
      q("[data-modal-imagen]").alt = nombre;
      q("[data-modal-categoria]").textContent = p.categoria;
      q("[data-modal-descripcion]").textContent = p.descripcion;
      q("[data-modal-precio]").textContent = "$" + p.precio;
      q("[data-modal-tallas]").innerHTML = etiquetas(p.tallas);
      q("[data-modal-colores]").innerHTML = etiquetas(p.colores);
      q("[data-modal-enlace]").href = "producto.html?producto=" + encodeURIComponent(nombre);
    });
  }
  const detalle = document.querySelector("[data-producto-detalle]");
  if (detalle) {
    const nombre =
      new URLSearchParams(location.search).get("producto") || "Camisa Brisa";
    const producto = productos[nombre] || productos["Camisa Brisa"];
    detalle.querySelector("[data-nombre]").textContent = nombre;
    const migas = document.querySelector("[data-migas-nombre]");
    if (migas) migas.textContent = nombre;
    document.title = nombre + " | C-Sky";
    detalle.querySelector("[data-descripcion]").textContent =
      producto.descripcion;
    detalle.querySelector("[data-precio]").textContent = "$" + producto.precio;
    const foto = detalle.querySelector("[data-imagen]");
    foto.src = producto.imagen;
    foto.alt = nombre;
    const talla = detalle.querySelector('[name="talla"]');
    talla.innerHTML =
      '<option value="">Selecciona una talla</option>' +
      producto.tallas.map((t) => `<option>${t}</option>`).join("");
    const color = detalle.querySelector('[name="color"]');
    color.innerHTML =
      '<option value="">Selecciona un color</option>' +
      producto.colores.map((c) => `<option>${c}</option>`).join("");
    detalle.querySelector("[data-agregar]").addEventListener("click", () => {
      const t = talla.value,
        c = color.value,
        mensaje = detalle.querySelector(".mensaje");
      if (!t || !c) {
        mensaje.textContent =
          "Selecciona una talla y un color antes de continuar.";
        mostrarToast("Selecciona una talla y un color", "danger");
        return;
      }
      const carrito = leerCarrito();
      const existente = carrito.find(
        (p) => p.nombre === nombre && p.talla === t && p.color === c,
      );
      if (existente) existente.cantidad++;
      else
        carrito.push({
          nombre,
          precio: producto.precio,
          imagen: producto.imagen,
          talla: t,
          color: c,
          cantidad: 1,
        });
      guardarCarrito(carrito);
      mensaje.textContent = "Producto añadido al carrito.";
      mostrarToast("Producto añadido al carrito", "primary", true);
    });
  }
  const listasCarrito = document.querySelectorAll("[data-carrito-lista]");
  if (listasCarrito.length) {
    const pintar = () => {
      const carrito = leerCarrito();
      listasCarrito.forEach((listaCarrito) => {
      if (!carrito.length) {
        listaCarrito.innerHTML =
          '<div class="carrito-vacio"><h2>Tu carrito está vacío</h2><p>Explora las prendas y añade tus favoritas.</p><a class="boton" href="novedades.html">Ver novedades</a></div>';
      } else {
        listaCarrito.innerHTML = carrito
          .map(
            (p, i) =>
              `<article class="carrito-item"><img src="${p.imagen}" alt="${p.nombre}"><div><h3>${p.nombre}</h3><p>Color: ${p.color} · Talla: ${p.talla}</p><p>$${p.precio} × ${p.cantidad}</p><div class="carrito-acciones"><button class="quitar" type="button" data-quitar="${i}">Eliminar</button></div></div><strong>$${(p.precio * p.cantidad).toFixed(2)}</strong></article>`,
          )
          .join("");
        listaCarrito.querySelectorAll("[data-quitar]").forEach((b) =>
          b.addEventListener("click", () => {
            const c = leerCarrito();
            c.splice(Number(b.dataset.quitar), 1);
            guardarCarrito(c);
            mostrarToast("Producto eliminado del carrito", "danger");
          }),
        );
      }
      });
      const total = carrito.reduce((s, p) => s + p.precio * p.cantidad, 0);
      document.querySelectorAll("[data-total-carrito]").forEach((el) => (el.textContent = "$" + total.toFixed(2)));
      document.querySelectorAll("[data-continuar-compra]").forEach((el) => el.classList.toggle("oculto", !carrito.length));
    };
    pintar();
    document.addEventListener("csky:carrito", pintar);
  }
  const formPedido = document.querySelector('[data-form="pedido"]');
  if (formPedido) {
    const carrito = leerCarrito();
    const resumen = formPedido.querySelector("[data-resumen-pedido]");
    if (resumen && carrito.length)
      resumen.innerHTML =
        "<strong>Prendas seleccionadas:</strong><br>" +
        carrito
          .map(
            (p) =>
              `${p.nombre} — ${p.color}, talla ${p.talla} (×${p.cantidad})`,
          )
          .join("<br>") +
        "<br><strong>Total: $" +
        carrito.reduce((s, p) => s + p.precio * p.cantidad, 0).toFixed(2) +
        "</strong>";
    formPedido.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = formPedido.querySelector(".mensaje");
      mostrarToast("Pedido de demostración registrado", "dark");
      msg.textContent =
        "¡Gracias! Tu pedido de demostración se ha registrado en esta página. No se ha realizado ningún pago real.";
      formPedido.reset();
      localStorage.removeItem("csky-carrito");
      actualizarContador();
      if (resumen) resumen.innerHTML = "";
    });
  }
  const formulariosCuenta = document.querySelectorAll(
    '[data-form="login"],[data-form="registro"]',
  );
  formulariosCuenta.forEach((form) =>
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const datos = new FormData(form);
      const mensaje = form.querySelector(".mensaje");
      if (form.dataset.form === "registro") {
        if (datos.get("password") !== datos.get("confirmar")) {
          mensaje.textContent = "Las contraseñas no coinciden.";
          return;
        }
        const cuentas = JSON.parse(
          localStorage.getItem("csky-cuentas") || "[]",
        );
        if (cuentas.some((c) => c.correo === datos.get("correo"))) {
          mensaje.textContent =
            "Ya existe una cuenta de demostración con ese correo.";
          return;
        }
        cuentas.push({
          nombre: datos.get("nombre"),
          correo: datos.get("correo"),
          password: datos.get("password"),
        });
        localStorage.setItem("csky-cuentas", JSON.stringify(cuentas));
        mensaje.textContent =
          "Cuenta de prueba creada. Ya puedes iniciar sesión.";
        form.reset();
        mostrarToast("Cuenta creada correctamente", "dark");
      } else {
        const cuentas = JSON.parse(
          localStorage.getItem("csky-cuentas") || "[]",
        );
        const cuenta = cuentas.find(
          (c) =>
            c.correo === datos.get("correo") &&
            c.password === datos.get("password"),
        );
        mensaje.textContent = cuenta
          ? `¡Hola, ${cuenta.nombre}! Has iniciado sesión en la demostración.`
          : "No encontramos esa cuenta o la contraseña no coincide. Puedes crear una cuenta de prueba.";
        mostrarToast(cuenta ? "Sesión iniciada" : "No se pudo iniciar sesión", cuenta ? "dark" : "danger");
      }
    }),
  );
});
// --- Carrusel de ofertas optimizado ---
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("ofertas-modal");
    const ventana = document.getElementById("ofertas-ventana");
    if (!modal || !ventana) return;

    const slides = [...ventana.querySelectorAll(".oferta-slide")];
    const puntos = [...modal.querySelectorAll("[data-punto]")];
    let indice = 0;

    const actualizarPuntos = () => {
        indice = Math.round(ventana.scrollLeft / ventana.clientWidth);
        puntos.forEach((p, i) => p.classList.toggle("activo", i === indice));
    };

    const moverA = (i) => {
        indice = Math.max(0, Math.min(slides.length - 1, i));
        ventana.scrollTo({ left: slides[indice].offsetLeft - ventana.offsetLeft, behavior: "smooth" });
    };

    const alternarModal = (mostrar) => {
        modal.classList.toggle("visible", mostrar);
        modal.setAttribute("aria-hidden", !mostrar);
        document.body.classList.toggle("ofertas-modal-abierto", mostrar);
    };

    document.getElementById("oferta-anterior")?.addEventListener("click", () => moverA(indice - 1));
    document.getElementById("oferta-siguiente")?.addEventListener("click", () => moverA(indice + 1));
    puntos.forEach(p => p.addEventListener("click", () => moverA(Number(p.dataset.punto))));
    
    ventana.addEventListener("scroll", actualizarPuntos, { passive: true });
    modal.querySelectorAll("[data-cerrar]").forEach(el => el.addEventListener("click", () => alternarModal(false)));
    
    document.addEventListener("keydown", e => {
        if (!modal.classList.contains("visible")) return;
        if (e.key === "Escape") alternarModal(false);
        if (e.key === "ArrowRight") moverA(indice + 1);
        if (e.key === "ArrowLeft") moverA(indice - 1);
    });

    setTimeout(() => alternarModal(true), 400);
});