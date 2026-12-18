
/* EL_sakr TV - API Configuration */

const APP_CONFIG = {
  name: "EL_sakr TV",
  version: "1.0.0",
  language: "ar-EG",

  tmdb: {
    baseURL: "https://api.themoviedb.org/3",
    imageURL: "https://image.tmdb.org/t/p/w500",
    apiKey: "PUT_YOUR_TMDB_API_KEY_HERE"
  },

  sports: {
    enabled: true,
    region: "EG"
  },

  categories: {
    movies: "أحدث الأفلام",
    series: "المسلسلات",
    arabic: "المسلسلات العربية",
    egyptian: "مسلسلات مصرية",
    gulf: "مسلسلات خليجية",
    levant: "مسلسلات شامية",
    sports: "المباريات"
  }
};

window.APP_CONFIG = APP_CONFIG;
