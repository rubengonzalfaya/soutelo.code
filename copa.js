const ESCUDOS = {
  "AD SOUTELO": "img/escudos/AD Soutelo.png",
  "BAIXO MIÑO": "img/escudos/BAIXO MIÑO.png",
  "CASAL": "img/escudos/CASAL FC.png",
  "HURACÁN": "img/escudos/HURACAN DE MEDER.png",
  "ALXÉN B": "img/escudos/ALXEN B.png",
  "ENTENZA": "img/escudos/ENTENZA.png",
  "AMEIXOA": "img/escudos/AMEIXOA.png",
  "SAN ESTEBAN": "img/escudos/SAN ESTEBAN.png",
  "ATL. SAN MARTÍN": "img/escudos/ATL. SAN MARTIN.jpg",
  "STA. EULALIA": "img/escudos/SANTA EULALIA.png",
  "PARDERRUBIAS": "img/escudos/PARDERRUBIAS.png",
  "SAN MARTÍN": "img/escudos/SD SAN MARTIN.png"
};

document.addEventListener("DOMContentLoaded", () => {

  /* acordeón */
  document.querySelectorAll("[data-grupo]").forEach(grupo => {
    grupo.querySelector(".copa-header").addEventListener("click", () => {
      grupo.classList.toggle("abierto");
    });
  });

  /* equipos con escudos */
  document.querySelectorAll(".copa-equipos").forEach(cont => {
    const equipos = cont.dataset.equipos.split(",");

    cont.innerHTML = "";
    equipos.forEach(eq => {
      const div = document.createElement("div");
      div.className = "copa-equipo";

      const img = ESCUDOS[eq] ? `<img src="${ESCUDOS[eq]}" alt="${eq}">` : "";
      div.innerHTML = `${img}<span>${eq}</span>`;
      cont.appendChild(div);
    });
  });

document.querySelectorAll(".copa-partido").forEach(p => {
  const texto = p.textContent;

  if (texto.toUpperCase().includes("SOUTELO")) {
    p.innerHTML = texto.replace(
      /AD SOUTELO/gi,
      `<span class="soutelo">AD Soutelo</span>`
    );
  }
});

});
