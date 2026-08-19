<script setup>
import { category } from "@/store/category.js";
import InputForm from "@/components/html/InputForm.vue";
import { computed, reactive, ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const categoryStore = category();
const router = useRouter();

onMounted(() => {
  categoryStore.fetchCategories();
});

const categories = computed(() => categoryStore.getCategories);

// ✅ Yangi kategoriya qo‘shish
const newCategory = reactive({ name: "" });
const saveCategory = async () => {
  if (!newCategory.name.trim()) return alert("Kategoriya nomini kiriting!");
  await categoryStore.createCategory(newCategory);
  newCategory.name = "";
  categoryStore.fetchCategories();
};

// ✅ Kategoriyani tanlash
const selectedCategory = ref(null);

// ✅ Kategoriyani tahrirlash
const putCategory = reactive({ id: "", name: "" });
const renameCategory = async () => {
  if (!putCategory.id || !putCategory.name.trim()) {
    return alert("Kategoriya va yangi nomni tanlang!");
  }
  await categoryStore.putCategory(putCategory);
  putCategory.id = "";
  putCategory.name = "";
  categoryStore.fetchCategories();
};

// ✅ Kategoriyani o‘chirish
const deleteCategory = ref("");
const removeCategory = async () => {
  if (!deleteCategory.value) return alert("Kategoriya tanlang!");
  if (!confirm("Haqiqatan ham ushbu kategoriyani o‘chirmoqchimisiz?")) return;
  await categoryStore.deleteCategory(deleteCategory.value);
  deleteCategory.value = "";
  categoryStore.fetchCategories();
};
</script>



<template>

  <div class="warpper">
    <input class="radio" id="one" name="group" type="radio" checked>
    <input class="radio" id="two" name="group" type="radio">
    <input class="radio" id="three" name="group" type="radio">

    <div class="tabs">
      <label class="tab" id="one-tab" for="one">Qo'shish</label>
      <label class="tab" id="two-tab" for="two">O'zgartirish</label>
      <label class="tab" id="three-tab" for="three">O'chirish</label>
    </div>

    <div class="panels">
      <!-- yangi janr qo'shish sahifasi-->
      <div class="panel" id="one-panel">
        <div class="panel-title">Kategoriya nomini kiriting</div>
        <p>
          <div class="col-span-8">
            <InputForm
              v-model="newCategory.name"
              input-name="categoryName"
              input-placeholder="Kategoriya nomini kiriting"
              input-type="text"
              input-id="categoryName"
              label-name="categoryName"
            />
          </div>


          <div class="col-span-8">
            <button
              @click="saveCategory"
              type="button"
              class="bg-blue-800 w-full mt-5 py-2 rounded text-white font-bold hover:bg-blue-600"
            >
              Saqlash
            </button>
          </div>

        </p>
      </div>

      <!--janr nomini o'zgartirish sahifasi-->
      <div class="panel" id="two-panel">
        <div class="panel-title">Qaysi Kategoriyani O'zgartirasiz?</div>
        <div class="col-span-8">
          <select v-model="putCategory.id" class="select">
            <option disabled value="">Kategoriyani tanlang</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div class="col-span-8">
          <InputForm
            v-model="putCategory.name"
            input-name="categoryName"
            input-placeholder="Yangi nomni kiriting"
            input-type="text"
          />
        </div>
        <div class="col-span-8">
          <button @click="renameCategory" class="btn">O'zgartirish</button>
        </div>
      </div>

      <!--janrni o'chirish sahifasi-->
      <div class="panel" id="three-panel">
        <div class="panel-title">Qaysi Kategoriyani O'chirasiz?</div>
        <div class="col-span-8">
          <select v-model="deleteCategory" class="select">
            <option disabled value="">Kategoriyani tanlang</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div class="col-span-8">
          <button @click="removeCategory" class="btn">O'chirish</button>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
@import url('https://fonts.googleapis.com/css?family=Arimo:400,700&display=swap');
body{
  background:#CDDC39;
  font-family: 'Arimo', sans-serif;
}
h2{
  color:#000;
  text-align:center;
  font-size:2em;
}
.warpper{
  display:flex;
  flex-direction: column;
  align-items: center;
}
.tab{
  cursor: pointer;
  padding:10px 20px;
  margin:0px 2px;
  background:#000;
  display:inline-block;
  color:#fff;
  border-radius:3px 3px 0px 0px;
  box-shadow: 0 0.5rem 0.8rem #00000080;
}
.panels{
  background:#fffffff6;
  box-shadow: 0 2rem 2rem #00000080;
  min-height:200px;
  width:100%;
  max-width:500px;
  border-radius:3px;
  overflow:hidden;
  padding:20px;
}
.panel{
  display:none;
  animation: fadein .8s;
}
@keyframes fadein {
  from {
    opacity:0;
  }
  to {
    opacity:1;
  }
}
.panel-title{
  font-size:1.5em;
  font-weight:bold
}
.radio{
  display:none;
}
#one:checked ~ .panels #one-panel,
#two:checked ~ .panels #two-panel,
#three:checked ~ .panels #three-panel{
  display:block
}
#one:checked ~ .tabs #one-tab,
#two:checked ~ .tabs #two-tab,
#three:checked ~ .tabs #three-tab{
  background:#fffffff6;
  color:#000;
  border-top: 3px solid #000;
}
</style>
