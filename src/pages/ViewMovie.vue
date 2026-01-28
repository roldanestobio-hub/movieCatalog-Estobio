<script setup>
  import AddComment from '../components/AddComment.vue';
  import { useGlobalStore } from '../stores/global';
  import { useRoute } from 'vue-router';
  import { ref, onMounted } from 'vue';
  import { Notyf } from 'notyf';
  import api from '../api.js';

  const route = useRoute();
  const notyf = new Notyf();
  const { user } = useGlobalStore();

  const title = ref("");
  const director = ref("");
  const description = ref("");
  const year = ref(null);
  const genre = ref("");
  const comments = ref([]);

console.log(user)
  const fetchMovie = async () => {

    try {

      let id = route.params.id;

      let { data } = await api.get(`/movies/getMovie/${id}`);
      console.log(data);
      title.value = data.title;
      director.value = data.director;
      description.value = data.description;
      year.value = data.year;
      genre.value = data.genre;
      comments.value = data.comments || [];

    }catch(error){
      console.log(error);
      notyf.error("Could not load movie details")
    }
  }

  onMounted(fetchMovie);

</script>

<template>
  <div class="container py-5">
    <div class="mb-4">
      <button @click="$router.back()" class="btn btn-light btn-sm shadow-sm">
        <i class="bi bi-arrow-left"></i> Back to Catalog
      </button>
    </div>

    <div class="row g-4">
      <div class="col-lg-8">
        <div class="card shadow-sm border-0 p-4">
          <h1 class="display-5 fw-bold text-dark mb-2">{{title}}</h1>
          <p class="lead text-muted mb-4">Directed by <span class="text-dark fw-semibold">{{director}}</span></p>
          
          <hr />

          <h5 class="fw-bold mt-4">Description</h5>
          <p class="text-secondary lh-lg">
            {{description}}
          </p>

          <div class="mt-5 pt-4 border-top">
              <AddComment v-if="user.email" :movieId="route.params.id" @commentAdded="fetchMovie" />
            <div v-else class="alert alert-warning py-2 small mt-4">
              Please <router-link to="/login">login</router-link> to leave a comment.
            </div>
          </div>

          <div class="mt-5">
            <h5 class="fw-bold mb-3">Community Thoughts ({{ comments.length }})</h5>
            <div v-if="comments.length === 0" class="alert alert-light border">
              No comments yet. Be the first to share your thoughts!
            </div>

            <ul v-else class="list-group list-group-flush">
              <li v-for="(c, index) in comments" :key="index" class="list-group-item px-0 py-3">
                <p class="mb-1 text-dark">{{c.comment}}</p>
                <small class="text-muted italic">Posted by User: {{c.userId}}</small>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card shadow-sm border-0 bg-success bg-opacity-10 p-4 sticky-top" style="top: 20px;">
          <h5 class="fw-bold mb-3">Movie Details</h5>
          
          <div class="mb-3">
            <label class="small text-muted d-block text-uppercase fw-bold">Genre</label>
            <span class="badge bg-success fs-6">{{genre}}</span>
          </div>

          <div class="mb-3">
            <label class="small text-muted d-block text-uppercase fw-bold">Release Year</label>
            <span class="fs-5 fw-bold text-dark">{{ year }}</span>
          </div>

          <hr />
        </div>
      </div>
    </div>
  </div>
</template>