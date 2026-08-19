<script setup>
import TheBook from "@/components/TheBook.vue";
import ThePagination from "@/components/ThePagination.vue";
</script>

<template>
  <div
    class="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-4
      gap-4
      min-w-0
    "
  >
    <TheBook/>

    <div class="col-span-full flex justify-center">
      <ThePagination/>
    </div>
  </div>
</template>

<style scoped>

</style>
