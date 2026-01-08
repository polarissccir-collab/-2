<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">{{ $t('nav.newPost') }}</h1>
          <p class="text-gray-600 mt-1">ایجاد پست جدید</p>
        </div>
        <button
          @click="navigateTo({ name: 'posts' })"
          class="text-gray-600 hover:text-gray-900 transition-colors flex items-center space-x-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          <span>بازگشت</span>
        </button>
      </div>
    </div>

    <!-- Form -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <PostForm
        :post="formData"
        :loading="loading"
        @submit="handleSubmit"
        @cancel="goBack"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'vue-toastification'
import PostForm from '~/components/PostForm.vue'
import { usePostsStore } from '~/stores/posts'

const toast = useToast()
const postsStore = usePostsStore()

const loading = ref(false)
const formData = ref({
  id: 0,
  title: '',
  body: '',
  userId: 1
})

const handleSubmit = async (formData: any) => {
  loading.value = true
  
  try {
    await postsStore.createPost(formData)
    toast.success('پست با موفقیت ایجاد شد')
    navigateTo({ name: 'posts' })
  } catch (error) {
    toast.error('خطا در ایجاد پست')
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  navigateTo({ name: 'posts' })
}
</script>