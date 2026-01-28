<script setup>
import { ref, computed } from "vue";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import api from "../api";

const notyf = new Notyf();
const router = useRouter();

const title = ref("");
const director = ref("");
const description = ref("");
const year = ref(0);
const genre = ref("");

const isSubmitting = ref(false); 

const isEnabled = computed(() => {

    const isTitleValid = title.value.trim() !== "";
    const isDirectorValid = director.value.trim() !== "";
    const isDescriptionValid = description.value.trim() !== "";
    const isYearValid = year.value !== 0;
    const isGenreValid = genre.value.trim() !== "";

    return isTitleValid && isDirectorValid && isDescriptionValid
     && isYearValid && isGenreValid
});

async function handleSubmit() {
    isSubmitting.value = true; 
    
    try {
        const response = await api.post("movies/addMovie", {
            title: title.value,
            director: director.value,
            description: description.value,
            year: year.value,
            genre: genre.value
        });
    
        if (response.status === 201) {
            notyf.success(response.data.message || "Added successfully");
            router.push({ path: "/" });
        }
    } catch (error) {
        const status = error.response?.status;
        const msg = error.response?.data?.message || "Error adding movie.";
        
        if (status === 409 || status === 400) {
            notyf.error(msg);
        } else {
            notyf.error("Server error. Please contact administrator.");
        }
    } finally {
        isSubmitting.value = false; 
    }
}
</script>

<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6 border py-5">
        <h3 class="text-center mb-4 fw-bold">Add New Movie</h3>
        
        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label class="form-label fw-semibold">Movie Name</label>
            <input v-model="title" type="text" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Director</label>
            <div class="input-group">
              <input v-model="director" type="text" class="form-control" required>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Description</label>
            <div class="input-group">
              <input v-model="description" type="text" class="form-control" required>
            </div>
          </div>

           <div class="mb-3">
            <label class="form-label fw-semibold">Year</label>
            <div class="input-group">
              <input v-model.number="year" type="number" class="form-control" required>
            </div>
          </div>

           <div class="mb-3">
            <label class="form-label fw-semibold">Genre</label>
            <div class="input-group">
              <input v-model="genre" type="text" class="form-control" required>
            </div>
          </div>

          <div class="d-grid">
            <button 
              type="submit" 
              class="btn btn-success btn-lg" 
              :disabled="!isEnabled || isSubmitting"
            >
              <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
              {{ isSubmitting ? 'Saving...' : 'Add Movie' }}
            </button>
            <button type="button" @click="router.back()" class="btn btn-light btn-sm">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>