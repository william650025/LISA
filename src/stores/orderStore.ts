import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  // 醫令管理 store
  const orders = ref<unknown[]>([])

  return {
    orders,
  }
})
