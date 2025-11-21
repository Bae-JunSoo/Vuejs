<template>
  <div>
    <h2>게시판</h2>

    <input v-model="title" placeholder="제목" />
    <textarea v-model="content" placeholder="내용"></textarea>
    <button @click="write">등록</button>

    <hr />

    <div v-for="(p, i) in posts" :key="i">
      <h3>{{ p.title }}</h3>
      <p>{{ p.content }}</p>
      <hr />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('')
const content = ref('')

const posts = ref(JSON.parse(localStorage.getItem('posts')) || [])

const write = () => {
  posts.value.push({ title: title.value, content: content.value })
  localStorage.setItem('posts', JSON.stringify(posts.value))
  title.value = ''
  content.value = ''
}
</script>
