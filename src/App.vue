<script setup lang="ts">
import { onMounted, ref } from "vue";
import PostComponent from "./components/PostComponent.vue";
import type { Post } from "./types/post.ts";
import { getPost } from "./services/PostApi.ts";

const titulo = ref("Prueba asdasd");
const contenido = ref("Prueba aaaaaaa");

const posts = ref<Post[]>();
const loading = ref<boolean>(true);
const error = ref<string | null>(null);

async function loadPost(): Promise<void> {
	loading.value = true;
	error.value = null;

	try {
		posts.value = await getPost();
		setTimeout(() => {
			console.log("X");
		}, 2000);
	} catch (err) {
		error.value = err instanceof Error ? err.message : "Error desconocido";
	} finally {
		loading.value = false;
	}
}

onMounted(loadPost());
</script>
<template>
	<div v-if="loading">
		<img src="https://media.tenor.com/WX_LDjYUrMsAAAAm/loading.webp" alt="" />
	</div>
	<div v-else>
		<PostComponent
			v-for="post in posts"
			:title="post.title"
			:body="post.body"
		/>
	</div>
</template>

<style scoped></style>
