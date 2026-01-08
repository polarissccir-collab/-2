<template>
  <div class="space-y-4">
    <!-- ID Field (read-only for edit) -->
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">شناسه</label>
      <input
        v-model="formData.id"
        type="text"
        disabled
        class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed"
      />
    </div>

    <!-- Title Field -->
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">عنوان</label>
      <input
        v-model="formData.title"
        type="text"
        @input="validateTitle"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        :class="errors.title ? 'border-red-500' : ''"
        placeholder="عنوان پست"
      />
      <p v-if="errors.title" class="text-sm text-red-600">{{ errors.title }}</p>
    </div>

    <!-- Body Field -->
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">متن اصلی</label>
      <textarea
        v-model="formData.body"
        rows="6"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        :class="errors.body ? 'border-red-500' : ''"
        placeholder="متن پست"
      ></textarea>
      <p v-if="errors.body" class="text-sm text-red-600">{{ errors.body }}</p>
    </div>

    <!-- Validation Summary -->
    <div v-if="Object.keys(errors).length > 0" class="bg-red-50 border border-red-200 rounded-md p-3">
      <h4 class="text-sm font-medium text-red-800 mb-2">خطاها:</h4>
      <ul class="text-sm text-red-700 space-y-1">
        <li v-for="error in Object.values(errors)" :key="error" class="flex items-center">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
          </svg>
          {{ error }}
        </ul>
      </ul>
    </div>

    <!-- Actions -->
    <div class="flex justify-end space-x-3 pt-4">
      <button
        @click="$emit('cancel')"
        type="button"
        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
      >
        انصراف
      </button>
      <button
        @click="handleSubmit"
        type="submit"
        :disabled="loading || Object.keys(errors).length > 0"
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="loading" class="flex items-center">
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          در حال پردازش...
        </span>
        <span v-else>ذخیره</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

interface Props {
  post?: Post
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  submit: [formData: Omit<Post, 'id'>]
  cancel: []
}>()

const formData = ref({
  id: props.post?.id || 0,
  title: props.post?.title || '',
  body: props.post?.body || '',
  userId: props.post?.userId || 1
})

const errors = ref<Record<string, string>>({})

const validateTitle = () => {
  errors.value.title = ''
  
  // Check for Persian characters
  const persianRegex = /[\u0600-\u06FF]/
  if (persianRegex.test(formData.value.title)) {
    errors.value.title = 'عنوان نباید شامل حروف فارسی باشد'
    return false
  }
  
  // Check if title is empty
  if (!formData.value.title.trim()) {
    errors.value.title = 'عنوان الزامی است'
    return false
  }
  
  // Check title length
  if (formData.value.title.length < 3) {
    errors.value.title = 'عنوان باید حداقل 3 کاراکتر باشد'
    return false
  }
  
  if (formData.value.title.length > 100) {
    errors.value.title = 'عنوان نباید بیشتر از 100 کاراکتر باشد'
    return false
  }
  
  return true
}

const validateBody = () => {
  errors.value.body = ''
  
  // Check if body is empty
  if (!formData.value.body.trim()) {
    errors.value.body = 'متن اصلی الزامی است'
    return false
  }
  
  // Check body length
  if (formData.value.body.length < 10) {
    errors.value.body = 'متن اصلی باید حداقل 10 کاراکتر باشد'
    return false
  }
  
  if (formData.value.body.length > 2000) {
    errors.value.body = 'متن اصلی نباید بیشتر از 2000 کاراکتر باشد'
    return false
  }
  
  return true
}

const validateForm = () => {
  const isTitleValid = validateTitle()
  const isBodyValid = validateBody()
  
  return isTitleValid && isBodyValid
}

const handleSubmit = () => {
  if (validateForm()) {
    emit('submit', {
      title: formData.value.title,
      body: formData.value.body,
      userId: formData.value.userId
    })
  }
}

// Reset form when props change
watch(() => props.post, (newPost) => {
  if (newPost) {
    formData.value = { ...newPost }
    errors.value = {}
  }
}, { immediate: true })
</script>