
<template>

	<header class="bg-dark text-white py-5">
		<div class="container">
			<div class="row my-3">
				<div class="col-12 d-flex flex-column justify-content-center text-center">
					<h1 class="display-4 fw-bold">Lights, Camera, Action! Your Movie 
						<span class="text-danger">Adventure Awaits.</span></h1>
					<p class="lead mb-4">Stream thousands of films, from timeless classics to new blockbusters, anytime.</p>
					<div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
						<router-link :to="{name: 'Catalog'}" class="btn btn-success btn-lg px-4 gap-3">Start Watching</router-link>
					</div>
				</div>
			</div>
		</div>	
	</header>

	<section class="py-5">
		<div class="container">
			<div class="row">

				<div class="col">
		            <h3 class="fs-4">A Masterpiece of Suspense</h3>
		            <p>Witness the directorial debut that changed the horror genre forever. Featuring an intense performance and a breathtaking visual experience.</p>
				</div>

				<div class="col">
					<h3>Get Ready for a Wild Ride.</h3>
					<p>This summer's most talked-about action thriller. Watch the Trailer. Explore Details. Discover Behind-the-Scenes.</p>
				</div>

				<div class="col">
					<h3>Beyond the Final Frontier</h3>
					<p>Journey to the edge of the galaxy in this visually stunning space odyssey. An epic tale of human survival and the mysteries of the deep cosmos.</p>
				</div>

			</div>
		</div>
	</section>

	<footer class="pt-3 mt-4 border-top">
      <p class="text-center text-body-secondary">&copy; 2026 Movie Catalog App</p>
    </footer>
</template>