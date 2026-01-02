// ==== CÓDIGO GLOBAL ====
document.addEventListener("DOMContentLoaded", () => {

  /* === MENÚ HAMBURGUESA === */
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("active"));

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll("#menu a").forEach(link =>
      link.addEventListener("click", () => menu.classList.remove("active"))
    );
  }

  /* === CARRUSEL (solo si existe en la página) === */
  const slides = document.querySelectorAll(".slide");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");
  const dots = document.querySelectorAll(".dot");

  if (slides.length > 0) {
    let slideIndex = 0;

    function mostrarSlides(n) {
      if (n >= slides.length) slideIndex = 0;
      if (n < 0) slideIndex = slides.length - 1;

      slides.forEach((s, i) => s.classList.toggle("active", i === slideIndex));
      dots.forEach((d, i) => d.classList.toggle("active", i === slideIndex));
    }

    function cambiarSlide(n) {
      slideIndex += n;
      mostrarSlides(slideIndex);
    }

    // Controles prev/next
    if (prev && next) {
      prev.addEventListener("click", () => cambiarSlide(-1));
      next.addEventListener("click", () => cambiarSlide(1));
    }

    // Indicadores (puntos)
    dots.forEach((dot, i) =>
      dot.addEventListener("click", () => {
        slideIndex = i;
        mostrarSlides(slideIndex);
      })
    );

    // Cambio automático cada 5s
    setInterval(() => cambiarSlide(1), 5000);

    // Mostrar primera imagen
    mostrarSlides(slideIndex);
  }
});

    const urlSheetPlantilla =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRc5vqaOHp-1f5o1XLzBoCOYr_270413bV9_SwBj_Au4uprcvzswM_BaMf5hR5dpssknRA3d0fiRHTA/pub?output=csv";

    function cargarPlantilla() {
      const tbody = document.getElementById("plantel-body");
      if (!tbody) return;

      fetch(urlSheetPlantilla)
        .then(res => res.text())
        .then(data => {
          const rows = data
            .split("\n")
            .map(r => r.replace(/\r/g, "").replace(/"/g, "").split(","))
            .filter(r => r.some(cell => cell.trim() !== ""));

          tbody.innerHTML = "";

          // Procesar filas de jugadores (saltamos cabecera)
          rows.slice(2).forEach(r => {
            if (r.length < 7 || r[0].trim() === "") return;

            const nombre = r[0].trim();
            const numero = r[1].trim();
            const goles = parseFloat(r[2]) || 0;
            const asistencias = parseFloat(r[3]) || 0;
            const amarillas = parseInt(r[4]) || 0;
            const rojas = parseInt(r[5]) || 0;
            const partidosJugados = parseFloat(r[6]) || 0;

            const gMasA = goles + asistencias;
            const golesXPartido = partidosJugados > 0 ? (goles / partidosJugados).toFixed(2) : "0.00";
            const generadosXPartido = partidosJugados > 0 ? (gMasA / partidosJugados).toFixed(2) : "0.00";

            const id = nombre.toLowerCase().replace(/\s+/g, "-");
            const esTotal = nombre.toLowerCase() === "total";

            const tr = document.createElement("tr");

            if (esTotal) {
              // 🔴 Fila TOTAL → sin enlace y con estilo especial
              tr.classList.add("fila-total");
              tr.innerHTML = `
                <td>${nombre}</td>
                <td>${numero}</td>
                <td>${goles}</td>
                <td>${asistencias}</td>
                <td>${amarillas}</td>
                <td>${rojas}</td>
                <td>${partidosJugados}</td>
                <td>${generadosXPartido}</td>
                <td>${golesXPartido}</td>
                <td>${gMasA}</td>
              `;
            } else {
              // 🟢 Jugadores normales → con enlace clicable
              tr.innerHTML = `
                <td><a href="jugador.html?id=${id}" class="link-jugador">${nombre}</a></td>
                <td>${numero}</td>
                <td>${goles}</td>
                <td>${asistencias}</td>
                <td>${amarillas}</td>
                <td>${rojas}</td>
                <td>${partidosJugados}</td>
                <td>${generadosXPartido}</td>
                <td>${golesXPartido}</td>
                <td>${gMasA}</td>
              `;
            }

            tbody.appendChild(tr);
          });
        })
        .catch(err => {
          console.error("Error cargando CSV de plantilla:", err);
        });
    }

    window.addEventListener("load", cargarPlantilla);

    