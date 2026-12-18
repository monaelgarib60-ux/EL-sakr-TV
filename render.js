
/* EL_sakr TV - Content Renderer */

const ContentRenderer = {

  createCard(item) {
    const isMovie = item.media_type === "movie" ||
                    item.title !== undefined;

    const name = item.title || item.name || "بدون عنوان";

    const image = item.poster_path
      ? window.APP_CONFIG.tmdb.imageURL + item.poster_path
      : "";

    const card = document.createElement("article");
    card.className = "media-card";

    const poster = document.createElement("div");
    poster.className = "poster-image";

    if (image) {
      const img = document.createElement("img");
      img.src = image;
      img.alt = name;
      img.loading = "lazy";
      poster.appendChild(img);
    } else {
      poster.textContent = "EL_sakr TV";
    }

    const title = document.createElement("h3");
    title.textContent = name;

    const info = document.createElement("p");
    info.textContent =
      (isMovie ? "فيلم" : "مسلسل") +
      " • " +
      (item.vote_average
        ? "⭐ " + item.vote_average.toFixed(1)
        : "جديد");

    card.append(poster, title, info);

    card.addEventListener("click", () => {
      this.showDetails(item);
    });

    return card;
  },

  display(items, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.replaceChildren();

    items.forEach(item => {
      container.appendChild(this.createCard(item));
    });
  },

  showDetails(item) {
    const title = item.title || item.name || "تفاصيل المحتوى";

    alert(
      title + "\n\n" +
      (item.overview || "لا توجد تفاصيل متاحة حالياً.")
    );
  }

};

window.ContentRenderer = ContentRenderer;
