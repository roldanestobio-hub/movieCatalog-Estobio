<script setup>
    import { watch, ref, onBeforeMount } from 'vue';
    import { Notyf } from 'notyf';
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';
    import api from '../api.js';

    const email = ref("");
    const password = ref("");
    const confirmPass = ref("");

    
    const isEnabled = ref(false);
    const notyf = new Notyf();
    const router = useRouter();

    const store = useGlobalStore();

    watch([email, password, confirmPass], (currentValue) => {
        const allFilled = currentValue.every(input => input !== "");
        const passwordsMatch = password.value === confirmPass.value;
        
        isEnabled.value = allFilled && passwordsMatch;
    });

    async function handleSubmit() {
        try {

            let response = await api.post('users/register', {
                email: email.value,
                password: password.value,
            });

            if (response.status === 201) {
                notyf.success(response.data.message || "Registration Successful!");
                router.push({ path: '/login' });
            } 
        } catch (e) {
            const message = e.response?.data?.error || "Registration Failed.";
            notyf.error(message);
            console.error(e);
        }
    }

    onBeforeMount(() => {
        if (store.user.email) {
            router.push({ path: '/' });
        }
    });

</script>

<template>
  <div class="container-fluid my-5">
    <div class="row justify-content-center">
      <div class="col-md-5 border p-5">
        <h2 class="card-title text-center mb-4">Create Account</h2>
        
        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label class="form-label">Email: </label>
            <input v-model="email" type="email" class="form-control" placeholder="name@mail.com" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Password: </label>
            <input v-model="password" type="password" class="form-control" required>
          </div> 

          <div class="mb-3">
            <label class="form-label">Confirm Password: </label>
            <input v-model="confirmPass" type="password" class="form-control" required>
          </div> 

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success" :disabled="!isEnabled">Register</button>
            <router-link :to="{name: 'Login'}" class="btn btn-link btn-sm">Already have an account? Login</router-link>
          </div> 
        </form>
      </div>
    </div>
  </div>
</template>