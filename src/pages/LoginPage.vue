<template>
  <div>
    <h2>로그인</h2>
    <input v-model="id" placeholder="아이디" />
    <input v-model="pw" placeholder="비밀번호" type="password" />
    <button @click="doLogin">로그인</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/store/userStore'
import { useRouter } from 'vue-router'

const id = ref('')
const pw = ref('')
const user = useUserStore()
const router = useRouter()

const doLogin = () => {
  if (user.login(id.value, pw.value)) {
    alert('로그인 성공')
    router.push('/')
  } else {
    alert('로그인 실패')
  }
}
</script>
