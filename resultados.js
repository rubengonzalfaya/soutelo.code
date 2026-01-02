// URL pública de la hoja "Resultados"
const urlResultados = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDah3Maxt1AFxeZXY2FlTidabBuMYXLUXsZ7Un4jWUYBS_d25iMjvk34fkiw8nbE65MG0hBwKkJorD/pub?gid=0&single=true&output=csv";

let todasLasFilas = [];

function cargarResultados() {
  fetch(urlResultados)
    .then(res => res.text())
    .then(data => {
      const rows = data
        .split("\n")
        .map(r => r.replace(/\r/g, "").replace(/"/g, "").split(","))
        .filter(r => r.some(cell => cell.trim() !== ""));

      todasLasFilas = rows.slice(1);

      // Detectar jornadas únicas
      const jornadas = [...new Set(todasLasFilas.map(r => r[0]?.trim()).filter(j => j))].sort((a, b) => a - b);

      // Crear las opciones del selector
      const select = document.getElementById("selector-jornada");
      select.innerHTML = jornadas
        .map(j => `<option value="${j}">Xornada ${j}</option>`)
        .join("");

      // Mostrar por defecto la última jornada
      const ultima = jornadas[jornadas.length - 1];
      select.value = ultima;
      mostrarJornada(ultima);

      // Cambiar jornada manualmente
      select.addEventListener("change", e => mostrarJornada(e.target.value));
    })
    .catch(err => console.error("Error cargando resultados:", err));
}

// Mapeo de equipos → ruta de escudo (según tus archivos)
const escudosEquipos = {
  "AD SOUTELO": "img/escudos/AD Soutelo.png",
  "ALXÉN B": "img/escudos/ALXEN B.png",
  "AMEIXOA FC": "img/escudos/AMEIXOA.png",
  "ATL. SAN MARTIN": "img/escudos/ATL. SAN MARTIN.jpg",
  "BAIXO MIÑO": "img/escudos/BAIXO MIÑO.png",
  "CASAL CF": "img/escudos/CASAL FC.png",
  "ENTENZA": "img/escudos/ENTENZA.png",
  "HURACÁN DE MEDER": "img/escudos/HURACAN DE MEDER.png",
  "PARDERRUBIAS": "img/escudos/PARDERRUBIAS.png",
  "SAN ESTEBAN": "img/escudos/SAN ESTEBAN.png",
  "SANTA EULALIA": "img/escudos/SANTA EULALIA.png",
  "SD SAN MARTIN": "img/escudos/SD SAN MARTIN.png"
};

function mostrarJornada(jornadaSeleccionada) {
  const tbody = document.getElementById("tabla-resultados-body");
  tbody.innerHTML = "";

  todasLasFilas
    .filter(r => r[0]?.trim() === jornadaSeleccionada)
    .forEach(r => {
      const local = r[1]?.trim();
      const golesLocal = r[2]?.trim() || "0";
      const visitante = r[3]?.trim();
      const golesVisitante = r[4]?.trim() || "0";

      const marcador = `${golesLocal} - ${golesVisitante}`;

      // URLs de los escudos
      const escudoLocal = escudosEquipos[local.toUpperCase()] || "";
      const escudoVisitante = escudosEquipos[visitante.toUpperCase()] || "";

      // Fila de la tabla con estructura visual limpia
      const tr = document.createElement("tr");
      tr.innerHTML = `
      <td class="equipo-local">
  <div class="equipo">
    ${escudoLocal ? `<img src="${escudoLocal}" alt="${local}" class="escudo-equipo">` : ""}
    <span>${local}</span>
  </div>
</td>
<td class="resultado">${marcador}</td>
<td class="equipo-visitante">
  <div class="equipo visitante">
    ${escudoVisitante ? `<img src="${escudoVisitante}" alt="${visitante}" class="escudo-equipo">` : ""}
    <span>${visitante}</span>
  </div>
</td>

      `;

      // 🔹 Resalta los partidos del AD SOUTELO
      if (local.toUpperCase().includes("SOUTELO") || visitante.toUpperCase().includes("SOUTELO")) {
        tr.classList.add("destacar-soutelo");
      }

      tbody.appendChild(tr);
    });
}



window.onload = cargarResultados;
