import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useReportStore = defineStore('report', () => {
  // 報告管理 store
  const reports = ref<unknown[]>([])

  return {
    reports,
  }
})
