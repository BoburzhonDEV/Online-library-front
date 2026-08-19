import {defineStore} from "pinia"
import axios from "@/plugins/axios.js"

export const mediaObject = defineStore('mediaObject', {
  actions: {
    createImage(data) {
      return new Promise((resolve, reject) => {
        axios.post('http://localhost:9403/api/media_objects', data)
          .then((response) => {
            console.log('Rasm joylandi')
            console.log(response)

            this.image = response.data['@id']

            resolve()
          })
          .catch(() => {
            console.log('Rasm joylashda xatolik yuz berdi')
            reject()
          })
      })
    }
  },
  state() {
    return {
      image: null
    }
  },
  getters: {
    getImage() {
      return this.image
    }
  }
})
