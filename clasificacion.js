// URL pública del Google Sheet de CLASIFICACIÓN
const urlSheetClasificacion =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDah3Maxt1AFxeZXY2FlTidabBuMYXLUXsZ7Un4jWUYBS_d25iMjvk34fkiw8nbE65MG0hBwKkJorD/pub?gid=1895631928&single=true&output=csv";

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
  "SD SAN MARTIN": "img/escudos/SD SAN MARTIN.png",
};

function cargarClasificacion() {
  fetch(urlSheetClasificacion)
    .then((res) => res.text())
    .then((data) => {
      const rows = data
        .split("\n")
        .map((r) => r.replace(/\r/g, "").replace(/"/g, "").split(","))
        .filter((r) => r.some((cell) => cell.trim() !== ""));

      const tbody = document.getElementById("tabla-clasificacion-body");
      if (!tbody) return;

      tbody.innerHTML = "";

      rows.forEach((r, i) => {
  // Salta solo si la fila está vacía
  if (!r.some((cell) => cell.trim() !== "")) return;

  const pos = r[0]?.trim();
  const escudoUrlSheet = r[1]?.trim();
  const equipo = r[2]?.trim();
  const pj = r[3]?.trim();
  const pts = r[4]?.trim();
  const g = r[5]?.trim();
  const e = r[6]?.trim();
  const p = r[7]?.trim();
  const gf = r[8]?.trim();
  const gc = r[9]?.trim();
  const dif = r[10]?.trim();

  if (!equipo) return;

  // Limpieza profunda del nombre del equipo
  const equipoLimpio = equipo
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  const escudo =
    escudoUrlSheet && escudoUrlSheet.startsWith("http")
      ? escudoUrlSheet
      : escudosEquipos[equipoLimpio] || "";

  const tr = document.createElement("tr");

  // ✅ Resalta AD SOUTELO con nombre flexible
  if (equipoLimpio.includes("SOUTELO")) {
    console.log("Resaltando fila para:", equipoLimpio);
    tr.classList.add("resaltar-soutelo");
  }

  tr.innerHTML = `
    <td>${pos}</td>
    <td>
      <div class="equipo-con-escudo">
        ${
          escudo
            ? `<img src="${escudo}" alt="${equipo}" class="escudo-equipo">`
            : ""
        }
        <span>${equipo}</span>
      </div>
    </td>
    <td>${pj}</td>
    <td><strong>${pts}</strong></td>
    <td>${g}</td>
    <td>${e}</td>
    <td>${p}</td>
    <td>${gf}</td>
    <td>${gc}</td>
    <td>${dif}</td>
  `;

  tbody.appendChild(tr);
});

    })
    .catch((err) => console.error("Error cargando clasificación:", err));
}

cargarClasificacion();
