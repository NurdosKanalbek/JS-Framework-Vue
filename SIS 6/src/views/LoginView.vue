<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const username = ref('')
const password = ref('')
const error = ref('')
const authStore = useAuthStore()
const router = useRouter()

function login() {
  error.value = ''

  if (authStore.login(username.value, password.value)) {
    router.push('/tasks')
  } else {
    error.value = 'Wrong username or password'
  }
}
</script>

<template>
  <div class="login-page">
    <a-card title="Login" class="login-card">
      <a-alert v-if="error" :message="error" type="error" show-icon />

      <a-form layout="vertical" @submit.prevent="login">
        <a-form-item label="Username">
          <a-input v-model:value="username" placeholder="student" />
        </a-form-item>

        <a-form-item label="Password">
          <a-input-password v-model:value="password" placeholder="1234" />
        </a-form-item>

        <a-button type="primary" html-type="submit" block>Login</a-button>
      </a-form>

      <p class="hint">Demo: student / 1234</p>
    </a-card>
  </div>
</template>
