import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'notyf/notyf.min.css';

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';

import Home from './pages/Home.vue';
import Login from './pages/Login.vue';
import Register from './pages/Register.vue';
import Logout from './pages/Logout.vue';
import CreateMovie from './pages/CreateMovie.vue';
import MovieCatalog from './pages/MovieCatalog.vue';
import UpdateMovie from './pages/UpdateMovie.vue';
import ViewMovie from './pages/ViewMovie.vue';


import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
	history: createWebHistory(),
	routes: [

		{
			path: '/',
			name: 'Home',
			component: Home
		},
		{
			path: '/login',
			name: 'Login',
			component: Login
		},
		{
			path: '/register',
			name: 'Register',
			component: Register
		},
		{
			path: '/logout',
			name: 'Logout',
			component: Logout
		},
		{
			path: '/addMovie',
			name: 'Movie',
			component: CreateMovie,
			meta: { requiresAuth: true }
		},
		{
			path: '/updateMovie/:id',
			name: 'UpdateMovie',
			component: UpdateMovie,
			meta: { requiresAuth: true }
		},
		{
			path: '/catalog',
			name: 'Catalog',
			component: MovieCatalog,
		},
		{
			path: '/view/:id',
			name: 'ViewMovie',
			component: ViewMovie,
		}
	]
});

router.beforeEach((to, from, next) => {

    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
    
    const token = localStorage.getItem('token'); 

    if (requiresAuth && !token) {
        next({ name: 'Login' });
    } else {
        next();
    }
});

const app = createApp(App)

app.use(createPinia())

app.use(router)

app.mount('#app');
