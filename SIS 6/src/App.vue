<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/authStore'

const authStore = useAuthStore()
const router = useRouter()

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <h2>Task Manager</h2>
      <a-button v-if="authStore.isAuthenticated" @click="logout">Logout</a-button>
    </a-layout-header>

    <a-layout-content>
      <RouterView />
    </a-layout-content>
  </a-layout>
</template>
