<template>
  <div>
    <h2>자기소개</h2>

    <input v-model="name" placeholder="이름" />
    <textarea v-model="intro" placeholder="소개글을 입력하세요"></textarea>
    <input type="file" @change="uploadImg" />

    <img v-if="img" :src="img" width="200">

    <button @click="save">저장</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const intro = ref('')
const img = ref('')

const uploadImg = (e) => {
  const file = e.target.files[0]
  const reader = new FileReader()
  reader.onload = () => (img.value = reader.result)
  reader.readAsDataURL(file)
}

const save = () => {
  localStorage.setItem('profile', JSON.stringify({
    name: name.value,
    intro: intro.value,
    img: img.value
  }))
  alert('저장 완료!')
}
</script>
