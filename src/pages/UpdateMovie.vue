<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import { Notyf } from 'notyf';

const route = useRoute(); 
const router = useRouter();
const notyf = new Notyf();

const title = ref("");
const director = ref("");
const description = ref("");
const year = ref(0);
const genre = ref("");

const movieId = ref("");
const isSubmitting = ref(false);

onMounted(async () => {
    try {
        const id = route.params.id;
        console.log("URL ID:", id);

        const { data } = await api.get(`/movies/getMovie/${id}`);

        if (data && data.title) {
            console.log("Match found!", data.title);
            title.value = data.title; 
            director.value = data.director;
            description.value = data.description;
            year.value = data.year;
            genre.value = data.genre;
            movieId.value = data._id;
        } else {
            console.error("No match found in the list for ID:", id);
            notyf.error("Could not find that specific movie.");
        }
    } catch (error) {
        console.error("Error loading movies details:", error);
    }
});

async function handleUpdate() {
    isSubmitting.value = true;
    try {

        await api.patch(`/movies/updateMovie/${movieId.value}`, {
            title: title.value, 
            director: director.value,
            description: description.value,
            year: year.value,
            genre: genre.value
        });
        notyf.success("Success!");
        router.push('/');
    } catch (error) {
        notyf.error("Failed to update");
    } finally {
        isSubmitting.value = false;
    }
}
</script>

<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6 border p-5 shadow-sm rounded">
        <h3 class="text-center mb-4">Update Movie</h3>
        <form @submit.prevent="handleUpdate">
          <div class="mb-3">
            <label class="form-label">Movie Title</label>
            <input v-model="title" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Director</label>
            <input v-model="director" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Description</label>
            <input v-model="description" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Year</label>
            <input v-model.number="year" type="number" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Movie Genre</label>
            <input v-model="genre" type="text" class="form-control" required>
          </div>
         
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
              {{ isSubmitting ? 'Saving...' : 'Save Changes' }}
            </button>
            <button type="button" @click="router.back()" class="btn btn-light">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>