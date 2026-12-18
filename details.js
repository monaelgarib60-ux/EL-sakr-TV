const DetailsManager = {
    open(item) {
        const title = item.title || item.name || "بدون عنوان";
        const description = item.overview || "لا توجد تفاصيل متاحة حالياً.";
        const rating = item.vote_average
            ? Number(item.vote_average).toFixed(1)
            : "غير متوفر";

        const image = item.backdrop_path
            ? `${window.APP_CONFIG.tmdb.imageURL}${item.backdrop_path}`
            : "";

        const oldModal = document.getElementById("detailsModal");
        if (oldModal) oldModal.remove();

        const modal = document.createElement("div");
        modal.id = "detailsModal";
        modal.className = "details-modal";

        const content = document.createElement("div");
        content.className = "details-content";

        const heading = document.createElement("h2");
        heading.textContent = title;

        const ratingText = document.createElement("p");
        ratingText.textContent = `التقييم: ${rating} / 10`;

        const descriptionText = document.createElement("p");
        descriptionText.textContent = description;

        const closeButton = document.createElement("button");
        closeButton.textContent = "إغلاق";
        closeButton.addEventListener("click", () => modal.remove());

        if (image) {
            const poster = document.createElement("img");
            poster.src = image;
            poster.alt = title;
            content.appendChild(poster);
        }

        content.append(heading, ratingText, descriptionText, closeButton);
        modal.appendChild(content);

        modal.addEventListener("click", event => {
            if (event.target === modal) modal.remove();
        });

        document.body.appendChild(modal);
    }
};

window.DetailsManager = DetailsManager;