import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTestResultStore = defineStore('testResult', () => {
  // 檢驗結果 store
  const testResults = ref<unknown[]>([])

  return {
    testResults,
  }
})
