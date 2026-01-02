// ===============================
// CLASIFICACIÓN COPA · GRUPO C
// ===============================

const urlsClasificacionCopa = {
  A: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDah3Maxt1AFxeZXY2FlTidabBuMYXLUXsZ7Un4jWUYBS_d25iMjvk34fkiw8nbE65MG0hBwKkJorD/pub?gid=373911334&single=true&output=csv",
  B: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDah3Maxt1AFxeZXY2FlTidabBuMYXLUXsZ7Un4jWUYBS_d25iMjvk34fkiw8nbE65MG0hBwKkJorD/pub?gid=80415615&single=true&output=csv",
  C: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDah3Maxt1AFxeZXY2FlTidabBuMYXLUXsZ7Un4jWUYBS_d25iMjvk34fkiw8nbE65MG0hBwKkJorD/pub?gid=543799574&single=true&output=csv",
};

  
// Mapeo de escudos (igual que en liga)
const escudosEquipos = {
  "AD SOUTELO": "img/escudos/AD Soutelo.png",
  "SD SAN MARTIN": "img/escudos/SD SAN MARTIN.png",
  "PARDERRUBIAS": "img/escudos/PARDERRUBIAS.png",
  "SANTA EULALIA": "img/escudos/SANTA EULALIA.png"
};

function cargarClasificacionCopa(url, tbodyId) {
  fetch(url)
    .then(res => res.text())
    .then(data => {
      const filas = data
        .split("\n")
        .map(r => r.replace(/\r/g, "").replace(/"/g, "").split(","))
        .filter(r => r[2] && r[2].trim() !== "EQUIPO");

      const tbody = document.getElementById(tbodyId);
      if (!tbody) return;

      tbody.innerHTML = "";

      filas.forEach(r => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${r[0]}</td>
          <td>
            <div class="equipo-con-escudo">
              <img src="${r[1]}" class="escudo-equipo">
              <span>${r[2]}</span>
            </div>
          </td>
          <td>${r[3]}</td>
          <td>${r[4]}</td>
          <td>${r[5]}</td>
          <td>${r[6]}</td>
          <td>${r[7]}</td>
          <td>${r[8]}</td>
          <td>${r[9]}</td>
          <td>${r[10]}</td>
        `;

        // 🔴 resaltar Soutelo
        if (r[2].toUpperCase().includes("SOUTELO")) {
          tr.classList.add("soutelo-row");
        }

        tbody.appendChild(tr);
      });
    })
    .catch(err => console.error("Error cargando clasificación copa:", err));
}
document.addEventListener("DOMContentLoaded", () => {
  cargarClasificacionCopa(
    urlsClasificacionCopa.A,
    "tabla-clasificacion-copa-a"
  );

  cargarClasificacionCopa(
    urlsClasificacionCopa.B,
    "tabla-clasificacion-copa-b"
  );

  cargarClasificacionCopa(
    urlsClasificacionCopa.C,
    "tabla-clasificacion-copa-c"
  );
});
