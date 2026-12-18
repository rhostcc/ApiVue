<script setup lang="ts">
import { ref } from "vue";
import PostComponent from "./components/PostComponent.vue";
const titulo = ref("Prueba asdasd");
const contenido = ref("Prueba aaaaaaa");
</script>

<template>
	<PostComponent :title="titulo" :body="contenido" />
</template>

<style scoped></style>
