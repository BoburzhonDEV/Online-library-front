import {defineStore} from "pinia";
import axios from "@/plugins/axios.js";

export const book = defineStore("book", {
  state() {
    return {
      books: [],
      book: {},

      currentPage: 1,
      totalItems: 0,
      itemsPerPage: 10,
    };
  },

  getters: {
    getBooks() {
      return this.books;
    },

    getBook() {
      return this.book;
    },

    getCurrentPage() {
      return this.currentPage;
    },

    getTotalItems() {
      return this.totalItems;
    },

    getItemsPerPage() {
      return this.itemsPerPage;
    },

    getTotalPages() {
      return Math.ceil(this.totalItems / this.itemsPerPage);
    },
  },

  actions: {
    async fetchBooks(categoryId = null, page = 1) {
      try {
        const params = new URLSearchParams();

        params.append("page", page);

        if (categoryId) {
          params.append("category.id", categoryId);
        }

        const url = `http://localhost:9403/api/books?${params.toString()}`;

        console.log("Kitoblar uchun URL:", url);

        const response = await axios.get(url);

        console.log("API response:", response.data);

        this.books = response.data.member || [];

        this.totalItems = response.data.totalItems || 0;

        this.currentPage = page;

      } catch (error) {
        console.error(
          "Kitoblarni olishda xatolik:",
          error
        );

        this.books = [];

        throw error;
      }
    },

    async fetchBook(bookId) {
      try {
        const response = await axios.get(
          `http://localhost:9403/api/books/${bookId}`
        );

        this.book = {
          id: response.data.id,
          name: response.data.name,
          description: response.data.description,
          text: response.data.text,
        };

      } catch (error) {
        console.error(
          "Kitob olishda xatolik:",
          error
        );

        throw error;
      }
    },

    async createBook(data) {
      try {
        await axios.post(
          "http://localhost:9403/api/books",
          data
        );
      } catch (error) {
        console.error(
          "Kitob joylashda xatolik:",
          error
        );

        throw error;
      }
    },
  },
});
