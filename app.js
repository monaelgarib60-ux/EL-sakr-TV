document.addEventListener("DOMContentLoaded", async () => {
    const movieContainer = document.getElementById("movieCards");

    if (!movieContainer) {
        console.error("لم يتم العثور على movieCards في index.html");
        return;
    }

    if (!window.APP_CONFIG || !window.MoviesAPI || !window.ContentRenderer) {
        movieContainer.innerHTML =
            "<p>ملفات تشغيل المنصة غير متصلة بشكل صحيح.</p>";
        return;
    }

    const apiKey = window.APP_CONFIG.tmdb.apiKey;

    if (
        !apiKey ||
        apiKey === "PUT_YOUR_TMDB_API_KEY_HERE"
    ) {
        movieContainer.innerHTML =
            "<p>يجب إعداد اتصال بيانات الأفلام أولاً.</p>";
        return;
    }

    movieContainer.innerHTML = "<p>جاري تحميل المحتوى...</p>";

    try {
        const data = await window.MoviesAPI.getTrending();

        const items = data.results || [];

        if (items.length === 0) {
            movieContainer.innerHTML =
                "<p>لا يوجد محتوى متاح حالياً.</p>";
            return;
        }

        window.ContentRenderer.display(items, "movieCards");

    } catch (error) {
        console.error("خطأ تحميل المحتوى:", error);

        movieContainer.innerHTML =
            "<p>تعذر تحميل المحتوى. حاول مرة أخرى لاحقاً.</p>";
    }
});