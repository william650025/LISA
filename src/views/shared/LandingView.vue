<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const roles = [
  { name: '行政人員', path: '/admin', icon: 'clipboard-list' },
  { name: '醫檢師', path: '/tech', icon: 'flask' },
  { name: '客戶', path: '/client', icon: 'user' },
]
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50">
    <h1 class="text-4xl font-bold mb-2 text-gray-800">LISA</h1>
    <p class="text-gray-500 mb-8">Laboratory Information System</p>
    <div class="flex gap-4">
      <button
        v-for="role in roles"
        :key="role.path"
        class="px-6 py-4 bg-white rounded-lg shadow hover:shadow-md transition cursor-pointer text-lg font-medium text-gray-700 hover:text-blue-600"
        @click="router.push(role.path)"
      >
        {{ role.name }}
      </button>
    </div>
  </div>
</template>
