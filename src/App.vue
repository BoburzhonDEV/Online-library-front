<script setup>

</script>

<template>
  <!--header-->
  <header class="bg-gray-800">
    <ul class="flex ident-10 text-white font-bold">
      <li class="p-3 cursor-pointer hover:text-gray-500">Bosh sahifa</li>
      <li class="p-3 cursor-pointer hover:text-gray-500">Kitoblar</li>
      <li class="p-3 cursor-pointer hover:text-gray-500">Bestseller</li>
      <li class="p-3 cursor-pointer hover:text-gray-500">Shaxsiy Kabinet</li>
      <li class="p-3 cursor-pointer hover:text-gray-500">Kirish</li>
      <li class="p-3 cursor-pointer hover:text-gray-500">Chiqish</li>
    </ul>
  </header>

  <!--main content-->
  <div class="grid grid-cols-12 gap-6">

    <!--sidebar-->
    <div class="col-span-2 bg-gray-800 text-white min-h-screen border-t">
      <ul>
        <li class="p-3 cursor-pointer hover:text-gray-500 border-b">Klassika</li>
        <li class="p-3 cursor-pointer hover:text-gray-500 border-b">Fantastika</li>
        <li class="p-3 cursor-pointer hover:text-gray-500 border-b">Detektv</li>
        <li class="p-3 cursor-pointer hover:text-gray-500 border-b">Sarguzasht</li>
        <li class="p-3 cursor-pointer hover:text-gray-500 border-b">Komediya</li>
      </ul>
    </div>

    <!-- book row-->
    <div class="col-span-10 mt-5 gap-6">
      <div class="grid grid-cols-12">

        <div class="col-span-3 bg-gray-100 border rounded shadow-lg">
          <img src="/home/boburzhondev/developer/junior/book-front/src/assets/img/dollar copy.jpeg" alt="#" />
          <div>
            <h5 class="font-bold text-2xl px-2">Moliya</h5>
            <p class="px-2 pt-4">Pul bu qo'lning kiridir...</p>
            <a href="#" class="bg-blue-500 text-white py-1 px-3 rounded float-right mr-3 mb-3">O'qish</a>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>

</style>
