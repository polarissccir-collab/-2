<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
    <!-- Header -->
    <div class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-900">{{ $t('nav.home') }}</h1>
        <p class="text-gray-600 mt-2">به وب اپلیکیشن خوش آمدید</p>
      </div>
    </div>

    <!-- Monitor/Slider Container -->
    <div class="flex items-center justify-center min-h-[calc(100vh-200px)] p-8">
      <div class="relative w-full max-w-6xl">
        <!-- Monitor Frame -->
        <div class="relative bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900">
          <!-- Monitor Stand -->
          <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-gray-900 rounded-t-lg"></div>
          <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-16 bg-gray-900 rounded-b-lg"></div>
          
          <!-- Screen Content -->
          <div class="relative h-96 md:h-[500px] bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
            <!-- Slider -->
            <div class="relative h-full">
              <!-- Slide 1 -->
              <transition 
                name="slide" 
                mode="out-in"
                :duration="500"
              >
                <div 
                  v-if="currentSlide === 0"
                  key="slide-1"
                  class="absolute inset-0 flex items-center justify-center p-8"
                >
                  <div class="text-center">
                    <h2 class="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                      خوش آمدید به وب اپلیکیشن
                    </h2>
                    <p class="text-xl text-gray-600 mb-8">
                      تجربه جدیدی از مدیریت محتوا را با ما داشته باشید
                    </p>
                    <button class="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                      شروع کنید
                    </button>
                  </div>
                </div>
                
                <!-- Slide 2 -->
                <div 
                  v-else-if="currentSlide === 1"
                  key="slide-2"
                  class="absolute inset-0 flex items-center justify-center p-8"
                >
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                    <div class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                      <h3 class="text-2xl font-semibold text-gray-800 mb-4">مدیریت پست‌ها</h3>
                      <p class="text-gray-600 mb-4">پست‌ها را به سادگی ایجاد، ویرایش و حذف کنید</p>
                      <ul class="text-left text-gray-600 space-y-2">
                        <li>• ویرایش آسان</li>
                        <li>• مدیریت نظرات</li>
                        <li>• جستجوی سریع</li>
                      </ul>
                    </div>
                    <div class="bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl p-6 text-white">
                      <h3 class="text-2xl font-semibold mb-4">آمار و تحلیل</h3>
                      <p class="mb-4">نمودارهای جذاب برای بررسی بازدیدها</p>
                      <div class="flex items-center space-x-2">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                        <span>تحلیل‌های دقیق</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Slide 3 -->
                <div 
                  v-else-if="currentSlide === 2"
                  key="slide-3"
                  class="absolute inset-0 flex items-center justify-center p-8"
                >
                  <div class="text-center">
                    <div class="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                      </svg>
                    </div>
                    <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                      سرعت و کارایی
                    </h2>
                    <p class="text-xl text-gray-600 mb-8">
                      با استفاده از فناوری‌های مدرن تجربه‌ای سریع و روان را تجربه کنید
                    </p>
                    <div class="flex justify-center space-x-4">
                      <div class="text-center">
                        <div class="text-3xl font-bold text-blue-600">99%</div>
                        <div class="text-gray-600">uptime</div>
                      </div>
                      <div class="text-center">
                        <div class="text-3xl font-bold text-green-600">1ms</div>
                        <div class="text-gray-600">response</div>
                      </div>
                      <div class="text-center">
                        <div class="text-3xl font-bold text-purple-600">24/7</div>
                        <div class="text-gray-600">support</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Slide 4 -->
                <div 
                  v-else-if="currentSlide === 3"
                  key="slide-4"
                  class="absolute inset-0 flex items-center justify-center p-8"
                >
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    <div class="bg-gradient-to-br from-red-400 to-pink-500 rounded-xl p-6 text-white">
                      <h3 class="text-xl font-semibold mb-3">امنیت بالا</h3>
                      <p class="text-sm opacity-90">با بهره‌گیری از جدیدترین استانداردهای امنیتی</p>
                    </div>
                    <div class="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-6 text-white">
                      <h3 class="text-xl font-semibold mb-3">پشتیبانی سریع</h3>
                      <p class="text-sm opacity-90">پشتیبانی 24 ساعته و پاسخگویی سریع</p>
                    </div>
                    <div class="bg-gradient-to-br from-green-400 to-teal-500 rounded-xl p-6 text-white">
                      <h3 class="text-xl font-semibold mb-3">رایگان</h3>
                      <p class="text-sm opacity-90">استفاده کاملا رایگان بدون محدودیت</p>
                    </div>
                  </div>
                </div>
                
                <!-- Slide 5 -->
                <div 
                  v-else
                  key="slide-5"
                  class="absolute inset-0 flex items-center justify-center p-8"
                >
                  <div class="text-center">
                    <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                      آماده‌اید برای شروع؟
                    </h2>
                    <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                      با ما همراه شوید و از قابلیت‌های پیشرفته وب اپلیکیشن ما بهره‌مند شوید
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                      <button @click="navigateTo({ name: 'posts' })" 
                              class="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        مشاهده پست‌ها
                      </button>
                      <button @click="navigateTo({ name: 'new-post' })" 
                              class="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors">
                        ایجاد پست جدید
                      </button>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
            
            <!-- Navigation Arrows -->
            <button 
              @click="previousSlide"
              class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <button 
              @click="nextSlide"
              class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
            
            <!-- Slide Indicators -->
            <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              <button 
                v-for="(_, index) in 5" 
                :key="index"
                @click="goToSlide(index)"
                class="w-3 h-3 rounded-full bg-white/60 hover:bg-white transition-colors"
                :class="{ 'bg-white': currentSlide === index }"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)
let slideInterval: NodeJS.Timeout | null = null

const slides = [
  { title: 'Welcome', duration: 5000 },
  { title: 'Features', duration: 5000 },
  { title: 'Performance', duration: 5000 },
  { title: 'Advantages', duration: 5000 },
  { title: 'Call to Action', duration: 5000 }
]

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

const previousSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

const goToSlide = (index: number) => {
  currentSlide.value = index
}

const startAutoSlide = () => {
  slideInterval = setInterval(nextSlide, 5000)
}

const stopAutoSlide = () => {
  if (slideInterval) {
    clearInterval(slideInterval)
    slideInterval = null
  }
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  stopAutoSlide()
})

// Auto pause on hover
const handleMouseEnter = () => {
  stopAutoSlide()
}

const handleMouseLeave = () => {
  startAutoSlide()
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-enter-to,
.slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}

/* Monitor glow effect */
.monitor-glow {
  box-shadow: 
    0 0 20px rgba(59, 130, 246, 0.3),
    0 0 40px rgba(59, 130, 246, 0.2),
    0 0 60px rgba(59, 130, 246, 0.1);
}

@media (max-width: 768px) {
  .monitor-glow {
    transform: scale(0.9);
  }
}
</style>