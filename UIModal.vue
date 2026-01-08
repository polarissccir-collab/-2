<template>
  <div v-if="modelValue" class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div 
        class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
        @click="$emit('update:modelValue', false)"
      ></div>

      <!-- Modal content -->
      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
      
      <div 
        class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
        :class="[
          size === 'small' ? 'sm:max-w-md' : 
          size === 'medium' ? 'sm:max-w-2xl' : 
          size === 'large' ? 'sm:max-w-4xl' : 
          'sm:max-w-3xl'
        ]"
      >
        <!-- Modal header -->
        <div v-if="title || $slots.header" class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:items-center">
          <h3 v-if="title" class="text-lg leading-6 font-medium text-gray-900">
            {{ title }}
          </h3>
          <slot v-else name="header"></slot>
          
          <button
            type="button"
            class="ml-auto inline-flex text-gray-400 hover:text-gray-500 sm:ml-3 sm:text-gray-400"
            @click="$emit('update:modelValue', false)"
          >
            <span class="sr-only">Close</span>
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Modal body -->
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <slot></slot>
        </div>

        <!-- Modal footer -->
        <div v-if="$slots.footer" class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
  title?: string
  size?: 'small' | 'medium' | 'large' | 'default'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'default'
})

defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>