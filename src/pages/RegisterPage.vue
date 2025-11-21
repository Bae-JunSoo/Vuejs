<template>
  <div>
    <h2>회원가입</h2>
    <input v-model="id" placeholder="아이디" />
    <input v-model="pw" placeholder="비밀번호" type="password" />
    <input v-model="pw2" placeholder="비밀번호 확인" type="password" />
    <button @click="register">가입하기</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const id = ref('')
const pw = ref('')
const pw2 = ref('')

const register = () => {
  if (pw.value !== pw2.value) {
    alert('비밀번호가 일치하지 않습니다.')
    return
  }
  localStorage.setItem('userData', JSON.stringify({
    id: id.value,
    pw: pw.value
  }))
  alert('회원가입 완료!')
}
</script>
