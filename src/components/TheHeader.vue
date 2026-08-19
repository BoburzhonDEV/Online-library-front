<script setup>
import {useRouter} from "vue-router";

const router = useRouter()
function logout() {
  localStorage.removeItem("token");

  router.push("/login");
}
</script>

<template>
  <header class="bg-gray-800">
    <ul class="flex ident-10 text-white font-bold">
      <router-link to="/" class="p-3 cursor-pointer hover:text-gray-500">Bosh sahifa</router-link>
      <router-link to="/books" class="p-3 cursor-pointer hover:text-gray-500">Kitoblar</router-link>
      <router-link to="/best" class="p-3 cursor-pointer hover:text-gray-500">Bestseller</router-link>
      <router-link to="/cabinet" class="p-3 cursor-pointer hover:text-gray-500">Shaxsiy Kabinet</router-link>
      <router-link to="/login" class="p-3 cursor-pointer hover:text-gray-500">Kirish</router-link>
      <li  @click="logout" class="p-3 cursor-pointer hover:text-gray-500">Chiqish</li>
    </ul>
  </header>
</template>

<style scoped>

</style>
