// URL pública de la hoja de clasificación
const urlSheetClasificacion = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDah3Maxt1AFxeZXY2FlTidabBuMYXLUXsZ7Un4jWUYBS_d25iMjvk34fkiw8nbE65MG0hBwKkJorD/pub?gid=1895631928&single=true&output=csv";

document.addEventListener("DOMContentLoaded", () => {
  fetch(urlSheetClasificacion)
    .then(res => res.text())
    .then(data => {
      const rows = data
        .split("\n")
        .map(r => r.replace(/\r/g, "").replace(/"/g, "").split(","))
        .filter(r => r.some(cell => cell.trim() !== ""));

      const tbody = document.getElementById("mini-clasificacion-body");
      if (!tbody) return;

      tbody.innerHTML = "";

      // Muestra las primeras 5 filas (Top 5)
      rows.slice(1, 6).forEach(r => {
        const pos = r[0].trim();
        const equipo = r[1].trim();
        const pts = r[3].trim();

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${pos}</td>
          <td>${equipo}</td>
          <td>${pts}</td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch(err => console.error("Error cargando mini clasificación:", err));
});
