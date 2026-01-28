
<script setup>
	import axios from 'axios';
	import api from '../api';
	import { useGlobalStore } from '../stores/global';
	import { watch, ref, onBeforeMount } from 'vue';
	import { Notyf } from 'notyf';
	import { useRouter } from 'vue-router';

	const router = useRouter();

	const notyf = new Notyf();

	const { getUserDetails, user } = useGlobalStore();
	console.log(user)
	const email = ref("");
	const password = ref("");
	const isEnabled = ref(false);

	watch([email, password], (currentValue, oldValue) => {

		if(currentValue.every(input => input !== "")){

			isEnabled.value = true

		}else{

			isEnabled.value = false
		}
	})

	async function handleLogin(){

		try {

			let res = await api.post('users/login', {

			email: email.value,
			password: password.value
		})

			if(res.data){

				notyf.success("Login Success");
				localStorage.setItem("token", res.data.access)
				await getUserDetails(res.data.access)

				email.value = "";
				password.value = "";

				router.push({path: '/'})
			}
			console.log(res.data);

		}catch(err){
			console.log(err)
			if(err.response.status === 404 || err.response.status === 401 || err.response.status === 400) {

        		notyf.error(err.response.data.error)

        	}else{

        		notyf.error("Login Failed. Please contact Administrator.");
        	}
		}
	}

	onBeforeMount(() => {
		if(user.email) {
			router.push('/')
		}
	})

</script>

<template>
	<div class="container-fluid mt-5">
	  <div class="row d-flex justify-content-center">
     	<div class="col-md-5 border border p-5">
          <h3 class="card-title text-center mb-4">Login</h3>
          
          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label for="email" class="form-label">Email address</label>
              <input 
                type="email" 
                v-model="email" 
                class="form-control" 
                id="email" 
                placeholder="email@example.com" 
                required
              >
            </div>

            <div class="mb-3">
              <label for="password" class="form-label">Password</label>
              <input 
                type="password" 
                v-model="password" 
                class="form-control" 
                id="password" 
                required
              >
            </div>

            <div class="d-grid">
              <button type="submit" class="btn btn-primary" :disabled="!isEnabled">Sign In</button>
              <router-link :to="{name: 'Register'}" class="btn btn-link btn-sm">Do not have an account yet? Register</router-link>
            </div>
          </form>
	    </div>
	  </div>
	</div>
</template>