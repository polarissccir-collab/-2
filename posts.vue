<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">{{ $t('posts.title') }}</h1>
          <p class="text-gray-600 mt-1">مدیریت و مشاهده پست‌ها</p>
        </div>
        <button 
          @click="navigateTo({ name: 'new-post' })"
          class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          <span>{{ $t('nav.newPost') }}</span>
        </button>
      </div>
    </div>

    <!-- Search and Filters -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- Search -->
        <div class="relative">
          <input
            v-model="searchQuery"
            @input="handleSearch"
            type="text"
            placeholder="جستجو در عنوان و متن..."
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>

        <!-- Sort -->
        <div class="flex items-center space-x-2">
          <select
            v-model="sortBy"
            @change="handleSort"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="id">شناسه</option>
            <option value="title">عنوان</option>
            <option value="body">متن</option>
          </select>
          <button
            @click="toggleSortOrder"
            class="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <svg 
              class="w-5 h-5 text-gray-600" 
              :class="{ 'rotate-180': sortOrder === 'desc' }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"></path>
            </svg>
          </button>
        </div>

        <!-- Export -->
        <button
          @click="exportToExcel"
          class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <span>{{ $t('common.export') }}</span>
        </button>
      </div>
    </div>

    <!-- Data Grid -->
    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
      <!-- Loading -->
      <div v-if="loading" class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <!-- Table -->
      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">ردیف</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">شناسه</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عنوان</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">متن</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr 
              v-for="(post, index) in paginatedPosts" 
              :key="post.id"
              class="hover:bg-gray-50 transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ (currentPage - 1) * 10 + index + 1 }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ post.id }}</td>
              <td class="px-6 py-4">
                <div class="text-sm text-gray-900 font-medium">{{ post.title }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-gray-600 max-w-xs truncate" :title="post.body">
                  {{ post.body }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <button
                  @click="showComments(post)"
                  class="text-blue-600 hover:text-blue-900 transition-colors"
                  title="نمایش نظرات"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                  </svg>
                </button>
                <button
                  @click="editPost(post)"
                  class="text-yellow-600 hover:text-yellow-900 transition-colors"
                  title="ویرایش"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
                <button
                  @click="confirmDelete(post)"
                  class="text-red-600 hover:text-red-900 transition-colors"
                  title="حذف"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && paginatedPosts.length === 0" class="text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">هیچ پستی یافت نشد</h3>
        <p class="mt-1 text-sm text-gray-500">پستی برای نمایش وجود ندارد.</p>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex items-center justify-between bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
      <div class="flex flex-1 justify-between sm:hidden">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          قبلی
        </button>
        <button
          @click="nextPage"
          :disabled="currentPage === totalPages"
          class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          بعدی
        </button>
      </div>
      <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p class="text-sm text-gray-700">
            نمایش <span class="font-medium">{{ (currentPage - 1) * 10 + 1 }}</span> تا 
            <span class="font-medium">{{ Math.min(currentPage * 10, filteredPosts.length) }}</span> از 
            <span class="font-medium">{{ filteredPosts.length }}</span> نتیجه
          </p>
        </div>
        <div>
          <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
            <button
              @click="prevPage"
              :disabled="currentPage === 1"
              class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span class="sr-only">قبلی</span>
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <button
              v-for="page in displayedPages"
              :key="page"
              @click="goToPage(page)"
              :class="[
                'relative inline-flex items-center px-4 py-2 border text-sm font-medium',
                currentPage === page
                  ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
              ]"
            >
              {{ page }}
            </button>
            <button
              @click="nextPage"
              :disabled="currentPage === totalPages"
              class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span class="sr-only">بعدی</span>
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </div>
  </div>

  <!-- Comments Modal -->
  <UIModal 
    v-model="showCommentsModal"
    :title="$t('posts.commentsTitle')"
    size="large"
  >
    <div v-if="selectedPost && comments.length > 0" class="space-y-4">
      <div 
        v-for="comment in comments" 
        :key="comment.id"
        class="bg-gray-50 rounded-lg p-4"
      >
        <div class="flex items-start space-x-3">
          <div class="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
            <span class="text-white text-sm font-medium">{{ comment.name.charAt(0) }}</span>
          </div>
          <div class="flex-1">
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-medium text-gray-900">{{ comment.name }}</h4>
              <span class="text-sm text-gray-500">{{ comment.email }}</span>
            </div>
            <p class="text-gray-600">{{ comment.body }}</p>
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="selectedPost" class="text-center py-8">
      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
      </svg>
      <h3 class="mt-2 text-sm font-medium text-gray-900">هیچ نظری یافت نشد</h3>
      <p class="mt-1 text-sm text-gray-500">این پست نظری ندارد.</p>
    </div>
  </UIModal>

  <!-- Edit Modal -->
  <UIModal 
    v-model="showEditModal"
    title="ویرایش پست"
  >
    <PostForm 
      v-if="editingPost"
      :post="editingPost"
      @submit="handleEditSubmit"
      @cancel="showEditModal = false"
    />
  </UIModal>

  <!-- Delete Confirmation Modal -->
  <UIModal 
    v-model="showDeleteModal"
    title="تأیید حذف"
  >
    <div class="space-y-4">
      <p>آیا از حذف پست "{{ selectedPost?.title }}" مطمئن هستید؟</p>
      <p class="text-sm text-gray-600">این عملیات قابل بازگشت نیست.</p>
      <div class="flex justify-end space-x-3">
        <button
          @click="showDeleteModal = false"
          class="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
        >
          انصراف
        </button>
        <button
          @click="deletePost"
          class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          حذف
        </button>
      </div>
    </div>
  </UIModal>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePostsStore } from '~/stores/posts'
import { useToast } from 'vue-toastification'

const toast = useToast()
const postsStore = usePostsStore()

// State
const loading = ref(false)
const searchQuery = ref('')
const sortBy = ref('id')
const sortOrder = ref<'asc' | 'desc'>('asc')
const currentPage = ref(1)
const selectedPost = ref(null)
const editingPost = ref(null)
const showCommentsModal = ref(false)
const showEditModal = ref(false)
const showDeleteModal = ref(false)
const comments = ref([])

// Computed
const filteredPosts = computed(() => postsStore.filteredPosts)
const paginatedPosts = computed(() => postsStore.paginatedPosts)
const totalPages = computed(() => postsStore.totalPages)

const displayedPages = computed(() => {
  const pages = []
  const maxPages = 5
  
  if (totalPages.value <= maxPages) {
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i)
    }
  } else {
    const startPage = Math.max(1, currentPage.value - Math.floor(maxPages / 2))
    const endPage = Math.min(totalPages.value, startPage + maxPages - 1)
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
  }
  
  return pages
})

// Methods
const handleSearch = () => {
  postsStore.setSearchQuery(searchQuery.value)
}

const handleSort = () => {
  postsStore.setSortBy(sortBy.value)
}

const toggleSortOrder = () => {
  postsStore.setSortOrder(sortOrder.value === 'asc' ? 'desc' : 'asc')
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    postsStore.setCurrentPage(currentPage.value)
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    postsStore.setCurrentPage(currentPage.value)
  }
}

const goToPage = (page: number) => {
  currentPage.value = page
  postsStore.setCurrentPage(page)
}

const exportToExcel = () => {
  // Simple Excel export implementation
  const headers = ['ردیف', 'شناسه', 'عنوان', 'متن']
  const rows = filteredPosts.value.map((post, index) => [
    (currentPage.value - 1) * 10 + index + 1,
    post.id,
    post.title,
    post.body.substring(0, 100) + '...'
  ])
  
  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n')
  
  // Create download link
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', 'posts.csv')
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  toast.success('فایل Excel با موفقیت دانلود شد')
}

const showComments = async (post) => {
  selectedPost.value = post
  showCommentsModal.value = true
  
  if (!comments.value.length || comments.value.length === 0) {
    loading.value = true
    try {
      await postsStore.fetchComments(post.id)
      comments.value = postsStore.getCommentsByPostId(post.id)
    } catch (error) {
      toast.error('خطا در بارگذاری نظرات')
    } finally {
      loading.value = false
    }
  }
}

const editPost = (post) => {
  editingPost.value = { ...post }
  showEditModal.value = true
}

const handleEditSubmit = async (formData) => {
  try {
    await postsStore.updatePost(formData)
    showEditModal.value = false
    editingPost.value = null
  } catch (error) {
    toast.error('خطا در ویرایش پست')
  }
}

const confirmDelete = (post) => {
  selectedPost.value = post
  showDeleteModal.value = true
}

const deletePost = async () => {
  try {
    await postsStore.deletePost(selectedPost.value.id)
    showDeleteModal.value = false
    selectedPost.value = null
  } catch (error) {
    toast.error('خطا در حذف پست')
  }
}

onMounted(async () => {
  loading.value = true
  try {
    await postsStore.fetchPosts()
  } catch (error) {
    toast.error('خطا در بارگذاری پست‌ها')
  } finally {
    loading.value = false
  }
})
</script>