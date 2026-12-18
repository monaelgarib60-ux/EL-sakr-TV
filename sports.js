const SportsAPI = {
    matches: [
        {
            home: "الأهلي",
            away: "الزمالك",
            competition: "الدوري المصري",
            status: "قريباً",
            time: "يتم تحديث الموعد لاحقاً"
        },
        {
            home: "ليفربول",
            away: "مانشستر سيتي",
            competition: "الدوري الإنجليزي",
            status: "قريباً",
            time: "يتم تحديث الموعد لاحقاً"
        }
    ],

    display() {
        const container = document.getElementById("sportsCards");

        if (!container) return;

        container.innerHTML = "";

        this.matches.forEach(match => {
            const card = document.createElement("article");
            card.className = "media-card sports-card";

            const title = document.createElement("h3");
            title.textContent = `${match.home} × ${match.away}`;

            const competition = document.createElement("p");
            competition.textContent = match.competition;

            const status = document.createElement("p");
            status.textContent = match.status;

            const time = document.createElement("p");
            time.textContent = match.time;

            card.append(title, competition, status, time);
            container.appendChild(card);
        });
    }
};

window.SportsAPI = SportsAPI;