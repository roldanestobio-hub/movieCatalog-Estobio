<script setup>

  import {onBeforeMount, ref} from "vue";

  import { useGlobalStore } from "../stores/global";


  const {user} = useGlobalStore();
 
  const email = ref("")

  onBeforeMount(()=>{ 
    email.value = localStorage.getItem("email")

  });
 console.log(user)

</script>

<template>

	<nav class="navbar navbar-expand-lg bg-body-tertiary">
		<div class="container-fluid">
			<router-link :to="{name: 'Home'}" class="navbar-brand">Movie Catalog</router-link>
			<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
			  <span class="navbar-toggler-icon"></span>
			</button>
			<div class="collapse navbar-collapse" id="navbarText">
				<div class="navbar-nav ms-auto me-5">
					<router-link :to="{name: 'Home'}" class="nav-link" v-if="user.email">Home</router-link>
					<router-link :to="{name: 'Movie'}" class="nav-link" v-if="user.isAdmin">Add Movie</router-link>
					<router-link :to="{name: 'Catalog'}" class="nav-link">Movie Catalog</router-link>
					<router-link :to="{name: 'Login'}" class="nav-link" v-if="!user.email">Login</router-link>
					<router-link :to="{name: 'Register'}" class="nav-link" v-if="!user.email">Register</router-link>
					<router-link :to="{name: 'Logout'}" class="nav-link" v-else>Logout</router-link>
				</div>
			</div>
		</div>
	</nav>

</template>