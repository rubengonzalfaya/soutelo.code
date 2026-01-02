document.addEventListener("DOMContentLoaded", () => {
const noticias = [
  {
    titulo: "Crónica da Xornada 9",
    fecha: "24/11/2025",
    texto: "Xa dispoñible a crónica oficial da Xornada 9. Sumamos 3 puntos ante o Casal, analizado polo noso experto redactor.",
    imagen: "img/cronica9.png",
    instagram: "https://www.instagram.com/p/DRce0wUiLR5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    facebook: "https://www.facebook.com/permalink.php?story_fbid=pfbid02MMaPuDyVh5HgopqLBtZGvxpZazyJYShrSbDp7yKsziz4WWpz9twpSFCSx6E24skdl&id=61581898517272"
  },
  {
    titulo: "O Soutelo ficha gol",
    fecha: "25/11/2025",
    texto: "O impactante fichaxe de Rober, non para de dar do que falar, xa que leva nos seus dous primeiros partidos, a incríbel cifra de 4 goles.",
    imagen: "img/fichaxerober.png",
    instagram: "https://www.instagram.com/p/DRIUW2diKRa/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    facebook: "https://www.facebook.com/permalink.php?story_fbid=pfbid02YN8QbTYqhyLTH5ay1r6ESZEbHJxnrsSsJS3xnvPKaKCESi4qfo5cGDtZ4dqgHf5Ul&id=61581898517272"
  },
  {
    titulo: "Volven as pegatinas do Soutelo!",
    fecha: "03/10/2025",
    texto: "As pegatinas máis míticas do Baixo Miño están de volta! Podes conseguilas nos partidos no Borralliño ou contactando coa directiva. Non quedes sen a túa!",
    imagen: "img/precios.jpeg",
    instagram: "https://www.instagram.com/reel/DQrkPJ0iDdq/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    facebook: "https://www.facebook.com/share/p/17dnvxbswi/?mibextid=wwXIfr"
  }
];


  const contenedor = document.getElementById("contenedor-noticias");

  noticias.forEach(n => {
    const card = document.createElement("div");
    card.classList.add("noticia-card");
    card.innerHTML = `
      <img src="${n.imagen}" alt="${n.titulo}">
      <div class="noticia-texto">
        <h3>${n.titulo}</h3>
        <p>${n.texto}</p>
        <span class="fecha">${n.fecha}</span>
        <div class="botones-redes">
          <a href="${n.instagram}" target="_blank" rel="noopener noreferrer" class="btn-instagram">
            <i class="fa-brands fa-instagram"></i> Ler en Instagram
          </a>
          <a href="${n.facebook}" target="_blank" rel="noopener noreferrer" class="btn-facebook">
            <i class="fa-brands fa-facebook-f"></i> Ler en Facebook
          </a>
        </div>
      </div>
    `;
    contenedor.appendChild(card);
  });
});
