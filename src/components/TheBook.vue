<script setup>
import {book} from "@/store/book.js";
import {computed, watch} from "vue";
import {useRoute} from "vue-router";

const route = useRoute();
const bookStore = book();

watch(
  () => route.params.id,
  async (id) => {
    try {
      await bookStore.fetchBooks(
        id || null,
        1
      );
    } catch (error) {
      console.error(
        "Kitoblarni olishda xatolik:",
        error
      );
    }
  },
  {
    immediate: true
  }
);

const books = computed(() => bookStore.getBooks);
</script>

<template>
  <div
    v-for="item in books"
    :key="item.id"
    class="
      rounded-xl
      shadow-md
      bg-gray-100
      border
      overflow-hidden
      min-w-0
      flex
      flex-col
    "
  >
    <img
      :src="'http://localhost:9403' + item.image.contentUrl"
      alt="#"
      class="h-48 w-full object-cover"
    />

    <div class="flex flex-col flex-1 p-2 min-w-0">

      <h5
        class="
          font-bold
          text-xl
          md:text-2xl
          break-words
        "
      >
        {{ item.name }}
      </h5>

      <p
        class="
          pt-2
          break-words
          overflow-hidden
        "
      >
        {{ item.description }}
      </p>

      <div class="mt-auto flex justify-end pt-3">
        <router-link
          :to="'/book-content/' + item.id"
          class="
            bg-blue-500
            text-white
            py-1
            px-3
            rounded
            hover:bg-blue-600
          "
        >
          O'qish
        </router-link>
      </div>

    </div>
  </div>
</template>

<style>

</style>
