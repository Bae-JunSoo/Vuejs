<template>
  <nav style="padding: 10px; background: #eee; display: flex; gap: 20px;">
    <RouterLink to="/">홈</RouterLink>
    <RouterLink to="/board">게시판</RouterLink>
    <RouterLink to="/profile">자기소개</RouterLink>

    <span style="margin-left:auto">
      <RouterLink v-if="!isLogin" to="/login">로그인</RouterLink>
      <RouterLink v-if="!isLogin" to="/register">회원가입</RouterLink>
      <button v-if="isLogin" @click="logout">로그아웃</button>
    </span>
  </nav>
</template>

<script setup>
import { useUserStore } from '../store/userStore.js'
import { RouterLink } from 'vue-router'

const user = useUserStore()
const isLogin = user.isLogin
const logout = () => user.logout()
</script>
