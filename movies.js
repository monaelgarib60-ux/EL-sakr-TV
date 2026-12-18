
/* EL_sakr TV - Movies & Series */

const MoviesAPI = {
  async request(endpoint) {
    const config = window.APP_CONFIG.tmdb;

    if (!config.apiKey ||
        config.apiKey === "PUT_YOUR_TMDB_API_KEY_HERE") {
      throw new Error("TMDB API Key is missing");
    }

    const url = new URL(config.baseURL + endpoint);
    url.searchParams.set("api_key", config.apiKey);
    url.searchParams.set("language", "ar-EG");

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("TMDB request failed: " + response.status);
    }

    return response.json();
  },

  async getTrending() {
    return this.request("/trending/all/week");
  },

  async getPopularMovies() {
    return this.request("/movie/popular");
  },

  async getUpcomingMovies() {
    return this.request("/movie/upcoming");
  },

  async getPopularSeries() {
    return this.request("/tv/popular");
  },

  async getArabicSeries() {
    return this.request("/discover/tv?with_original_language=ar");
  },

  async search(query) {
    return this.request(
      "/search/multi?query=" + encodeURIComponent(query)
    );
  }
};

window.MoviesAPI = MoviesAPI;
