<script setup>
import { ref, onMounted } from 'vue';
import api from '../api.js';
import MovieCard from '../components/MovieCard.vue';

const movies = ref([]);
const isLoading = ref(true);

async function fetchCatalog() {
  isLoading.value = true;
  try {
    const response = await api.get('/movies/getMovies');
    movies.value = response.data.movies;
  } catch (error) {
    console.error("Fetch error:", error);
  } finally {
    isLoading.value = false;
  }
}

onMounted(fetchCatalog);

</script>

<template>
  <div class="container py-5">
    <header class="text-center mb-5">
      <h1 class="display-5 fw-bold text-dark">Movie <span class="text-success">Catalog</span></h1>
      <p class="text-muted">Explore our collection of cinematic masterpieces.</p>
    </header>

    <div v-if="isLoading" class="text-center my-5">
      <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2 text-muted">Load movie list...</p>
    </div>

    <div v-else-if="movies.length === 0" class="text-center my-5">
      <h4 class="text-muted">No movies found.</h4>
      <p>Check back later for new releases!</p>
    </div>

    <div v-else class="row justify-content-center">
      <div class="col-lg-9">
        <MovieCard 
          v-for="movie in movies" 
          :key="movie._id" 
          :movie="movie" 
          @refresh="fetchCatalog"
        />
      </div>
    </div>
  </div>
</template>