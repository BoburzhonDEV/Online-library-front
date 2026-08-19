import {defineStore} from "pinia";
import axios from "axios";

export const authorization = defineStore("authorization", {
  actions: {
    async auth(data) {
      try {
        const response = await axios.post(
          "http://localhost:9403/api/users/auth",
          data
        );

        console.log("Token olindi:", response.data);

        localStorage.setItem("token", response.data.token);

        return response.data;
      } catch (error) {
        console.error(
          "Token olishda xatolik:",
          error.response?.data || error.message
        );

        throw error;
      }
    },
  },
});
