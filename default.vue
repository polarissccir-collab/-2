<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div class="flex items-center justify-between px-4 py-3">
        <!-- Back button (only show on mobile) -->
        <button 
          v-if="showBackButton" 
          @click="goBack"
          class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          :aria-label="$t('common.back')"
        >
          <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>

        <!-- Logo and App Name -->
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-lg">W</span>
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-900">وب اپلیکیشن</h1>
            <p class="text-sm text-gray-500">{{ pageTitle }}</p>
          </div>
        </div>

        <!-- Mobile menu toggle -->
        <button 
          @click="toggleSidebar"
          class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          :aria-label="$t('nav.home')"
        >
          <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </header>

    <!-- Main content area -->
    <div class="flex flex-1 pt-16">
      <!-- Sidebar -->
      <aside 
        :class="[
          'fixed md:relative inset-y-0 left-0 z-40 bg-white shadow-lg border-r border-gray-200 transition-all duration-300 ease-in-out',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
          'w-64'
        ]"
      >
        <div class="flex flex-col h-full">
          <!-- Sidebar header -->
          <div class="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">منو</h2>
            <button 
              @click="toggleSidebar"
              class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              :aria-label="sidebarOpen ? 'Close sidebar' : 'Open sidebar'"
            >
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <!-- Navigation -->
          <nav class="flex-1 p-4">
            <ul class="space-y-2">
              <li>
                <NuxtLink 
                  :to="{ name: 'index' }"
                  class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  :class="route.name === 'index' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                  </svg>
                  <span>{{ $t('nav.home') }}</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  :to="{ name: 'posts' }"
                  class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  :class="route.name === 'posts' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                  </svg>
                  <span>{{ $t('nav.posts') }}</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  :to="{ name: 'new-post' }"
                  class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  :class="route.name === 'new-post' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  <span>{{ $t('nav.newPost') }}</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  :to="{ name: 'stats' }"
                  class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  :class="route.name === 'stats' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                  <span>{{ $t('nav.stats') }}</span>
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- Sidebar footer -->
          <div class="p-4 border-t border-gray-200">
            <div class="text-xs text-gray-500 text-center">
              <p>نسخه 1.0.0</p>
              <p class="mt-1">© 2024 وب اپلیکیشن</p>
            </div>
          </div>
        </div>
      </aside>

      <!-- Sidebar overlay for mobile -->
      <div 
        v-if="sidebarOpen"
        @click="closeSidebar"
        class="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
      ></div>

      <!-- Main content -->
      <main class="flex-1 p-6 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const sidebarOpen = ref(false)

const pageTitle = computed(() => {
  switch (route.name) {
    case 'index': return $t('nav.home')
    case 'posts': return $t('posts.title')
    case 'new-post': return $t('nav.newPost')
    case 'stats': return $t('charts.title')
    default: return ''
  }
})

const showBackButton = computed(() => route.name !== 'index')

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    navigateTo({ name: 'index' })
  }
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

// Close sidebar when clicking outside on mobile
watchEffect(() => {
  if (sidebarOpen.value) {
    document.addEventListener('click', handleClickOutside)
  } else {
    document.removeEventListener('click', handleClickOutside)
  }
})

const handleClickOutside = (event: MouseEvent) => {
  const sidebar = document.querySelector('aside')
  if (sidebar && !sidebar.contains(event.target as Node)) {
    closeSidebar()
  }
})
</script>