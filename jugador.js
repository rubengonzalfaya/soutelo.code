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



document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const jugadorId = params.get("id");
  if (!jugadorId) {
    console.error("No se encontró el ID del jugador en la URL.");
    return;
  }

  const urlSheetPlantilla =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRc5vqaOHp-1f5o1XLzBoCOYr_270413bV9_SwBj_Au4uprcvzswM_BaMf5hR5dpssknRA3d0fiRHTA/pub?output=csv";

  // Referencias
  const loader = document.getElementById("cargando");
  const perfil = document.querySelector(".perfil-jugador");
  const stats = document.querySelector(".estadisticas");
  const fotoEl = document.getElementById("foto-jugador");

  // Mostrar loader
  loader.style.display = "block";
  perfil.style.visibility = "hidden";
  stats.style.visibility = "hidden";

  /* ================================
     🔵 INICIO DE LA MEJORA DE CARGA DE FOTO
  ================================= */
  const rutaFoto = `img/jugadores/${jugadorId}.jpg`;
  fotoEl.src = rutaFoto;
  fotoEl.onerror = () => { fotoEl.src = "img/jugadores/default.png"; };
  /* ================================
     🔵 FIN DE LA MEJORA DE CARGA DE FOTO
  ================================= */

  // 🔴 INICIO DE LA CORRECCIÓN 1: Parser de CSV
  function parseCsvRow(row) {
    const fields = [];
    let inQuote = false;
    let field = "";

    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      if (char === '"') inQuote = !inQuote;
      else if (char === ',' && !inQuote) {
        fields.push(field);
        field = "";
      } else field += char;
    }
    fields.push(field);
    return fields;
  }
  // 🔴 FIN DE LA CORRECCIÓN 1

  fetch(urlSheetPlantilla, { cache: "no-store" })
    .then((res) => (res.ok ? res.text() : Promise.reject(res.status)))
    .then((data) => {
      const rows = data
        .split("\n")
        .map((r) => r.replace(/\r/g, ""))
        .map((r) => parseCsvRow(r))
        .filter((r) => r.some((cell) => cell.trim() !== ""));

      const jugador = rows.find(
        (r) => r[0].trim().toLowerCase().replace(/\s+/g, "-") === jugadorId
      );

      if (!jugador) {
        console.error("No se encontró el jugador con el ID:", jugadorId);
        loader.innerHTML = "❌ Xogador non atopado";
        return;
      }

      // Asignar variables según el orden de la hoja
      const [
        nombre,
        numero,
        golesRaw,
        asistRaw,
        amaRaw,
        rojRaw,
        partRaw,
        golesGeneradosRaw,
        golesPartidoRaw,
        gMasARaw,
        edadRaw,
        pieRaw,
        localidadRaw,
        procedenciaRaw,
        posicionRaw,
        trayectoriaRaw
      ] = jugador;

      // 🔴 INICIO DE LA CORRECCIÓN 2
      const parseLocalFloat = (val) =>
        parseFloat(String(val).replace(",", ".")) || 0;
      const parseLocalInt = (val) => parseInt(val) || 0;

      const goles = parseLocalFloat(golesRaw);
      const asistencias = parseLocalFloat(asistRaw);
      const amarillas = parseLocalInt(amaRaw);
      const rojas = parseLocalInt(rojRaw);
      const partidos = parseLocalFloat(partRaw);
      const golesGenerados = parseLocalFloat(golesGeneradosRaw);
      const golesPorPartido = parseLocalFloat(golesPartidoRaw);
      const gMasA = parseLocalFloat(gMasARaw);

      const edadJugador = edadRaw || "Descoñecido";
      const pieJugador = pieRaw || "Descoñecido";
      const localidadJugador = localidadRaw || "Descoñecido";
      const procedenciaJugador = procedenciaRaw || "Descoñecido";
      // 🔴 FIN DE LA CORRECCIÓN 2

      // Referencias a los elementos del DOM
      const nombreJugador = document.getElementById("nombre-jugador");
      const dorsal = document.getElementById("dorsal");
      const golesElement = document.getElementById("goles");
      const asistenciasElement = document.getElementById("asistencias");
      const amarillasElement = document.getElementById("amarillas");
      const rojasElement = document.getElementById("rojas");
      const partidosElement = document.getElementById("partidos");
      const golesGeneradosElement = document.getElementById("goles-generados");
      const golesPorPartidoElement = document.getElementById("goles-x-partido");
      const gMasAElement = document.getElementById("gmasa");
      const pieElement = document.getElementById("pie");
      const edadElement = document.getElementById("edad");
      const localidadElement = document.getElementById("localidad");
      const posicionElement = document.getElementById("posicion");
      const procedenciaElement = document.getElementById("procedencia");
      const trayectoriaElement = document.getElementById("trayectoria-lista");

      // Posición
      if (posicionElement)
        posicionElement.textContent = posicionRaw || "Descoñecido";

      // Trayectoria
if (trayectoriaRaw && trayectoriaElement) {
  const clubs = trayectoriaRaw.split(";").map((c) => c.trim()).filter(Boolean);

  trayectoriaElement.innerHTML = clubs
    .map((c) => {
      const [nombreClub, rutaOriginal] = c.split("|").map((s) => s.trim());

      // 🔵 Normalización de rutas para Android
      let rutaEscudo = rutaOriginal || "img/escudos/default.png";

      // Quitar barra inicial si existe (/img → img)
      if (rutaEscudo.startsWith("/")) {
        rutaEscudo = rutaEscudo.substring(1);
      }

      // Cambiar \ por / por si vienen de Windows
      rutaEscudo = rutaEscudo.replace(/\\/g, "/");

      // Asegurar que siempre apunta dentro de www/img/escudos
      if (!rutaEscudo.startsWith("img/")) {
        rutaEscudo = "img/escudos/" + rutaEscudo;
      }

      return `
        <div class="club-item">
          <img src="${rutaEscudo}" alt="${nombreClub}" />
          <span>${nombreClub}</span>
        </div>`;
    })
    .join("");
} else {
  trayectoriaElement.innerHTML = "<p>Sen datos de traxectoria</p>";
}


      // Asignar valores
      if (nombreJugador) nombreJugador.textContent = nombre;
      if (dorsal) dorsal.textContent = numero;
      if (golesElement) golesElement.textContent = goles;
      if (asistenciasElement) asistenciasElement.textContent = asistencias;
      if (amarillasElement) amarillasElement.textContent = amarillas;
      if (rojasElement) rojasElement.textContent = rojas;
      if (partidosElement) partidosElement.textContent = partidos;
      if (golesGeneradosElement)
        golesGeneradosElement.textContent = golesGenerados;
      if (golesPorPartidoElement)
        golesPorPartidoElement.textContent = golesPorPartido;
      if (gMasAElement) gMasAElement.textContent = gMasA;
      if (pieElement) pieElement.textContent = pieJugador;
      if (edadElement) edadElement.textContent = edadJugador;
      if (localidadElement) localidadElement.textContent = localidadJugador;
      if (procedenciaElement)
        procedenciaElement.textContent = procedenciaJugador;

      // Mostrar contenido
      loader.style.display = "none";
      perfil.style.visibility = "visible";
      stats.style.visibility = "visible";
      perfil.style.opacity = 0;
      stats.style.opacity = 0;

      requestAnimationFrame(() => {
        perfil.style.transition = "opacity 0.4s ease";
        stats.style.transition = "opacity 0.4s ease";
        perfil.style.opacity = 1;
        stats.style.opacity = 1;
      });
    })
    .catch((err) => {
      console.error("Erro ao cargar xogador:", err);
      loader.innerHTML = "⚠️ Erro ao cargar datos do xogador";
    });
});
