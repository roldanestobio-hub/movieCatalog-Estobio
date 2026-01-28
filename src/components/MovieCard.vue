<script setup>
import { useGlobalStore } from '../stores/global';
import api from '../api.js';
import { Notyf } from 'notyf';

const notyf = new Notyf();
const { user } = useGlobalStore();

const props = defineProps({
  movie: Object
});

const emit = defineEmits(['refresh']);

async function removeMovie() {
  if (confirm(`Are you sure you want to delete "${props.movie.title}"?`)) {
    try {
      await api.delete(`/movies/deleteMovie/${props.movie._id}`);
      notyf.success("Movie deleted");
      emit('refresh');
    } catch (error) {
      notyf.error("Permission denied or server error.");
    }
  }
}
</script>

<template>
  <div class="card mb-3 shadow-sm hover-shadow transition">
    <div class="row g-0">
      <div class="col-12">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <h5 class="card-title fw-bold mb-1 text-dark">{{ movie.title }}</h5>
              <p class="card-text text-muted mb-2">
                <span class="badge bg-secondary me-2">{{ movie.genre }}</span>
                <span class="text-uppercase small fw-bold">{{ movie.year }}</span>
              </p>
              <p class="card-text text-truncate" style="max-width: 300px;">
                {{ movie.description }}
              </p>
            </div>
            
            <div class="d-flex gap-2">
              <router-link 
                :to="{ name: 'ViewMovie', params: { id: movie._id } }" 
                class="btn btn-sm btn-outline-success"
              >
                View Info
              </router-link>

              <template v-if="user?.isAdmin">
                <router-link 
                  :to="{ name: 'UpdateMovie', params: { id: movie._id } }" 
                  class="btn btn-sm btn-outline-primary"
                >
                  Edit
                </router-link>
                <button @click="removeMovie" class="btn btn-sm btn-outline-danger">
                  Delete
                </button>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hover-shadow:hover {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
  transform: translateY(-2px);
}
.transition {
  transition: all 0.3s ease;
}
</style>