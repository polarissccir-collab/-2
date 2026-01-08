import { defineStore } from 'pinia'

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

interface PostsState {
  posts: Post[]
  comments: Record<number, Comment[]>
  loading: boolean
  error: string | null
  currentPage: number
  totalPages: number
  searchQuery: string
  sortBy: string
  sortOrder: 'asc' | 'desc'
  filters: Record<string, any>
}

export const usePostsStore = defineStore('posts', {
  state: (): PostsState => ({
    posts: [],
    comments: {},
    loading: false,
    error: null,
    currentPage: 1,
    totalPages: 1,
    searchQuery: '',
    sortBy: 'id',
    sortOrder: 'asc',
    filters: {}
  }),

  getters: {
    getPostById: (state) => (id: number) => {
      return state.posts.find(post => post.id === id)
    },
    
    getCommentsByPostId: (state) => (postId: number) => {
      return state.comments[postId] || []
    },
    
    filteredPosts: (state) => {
      let filtered = [...state.posts]
      
      // Apply search filter
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        filtered = filtered.filter(post => 
          post.title.toLowerCase().includes(query) || 
          post.body.toLowerCase().includes(query)
        )
      }
      
      // Apply other filters
      Object.entries(state.filters).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          filtered = filtered.filter(post => {
            if (key === 'title') {
              return post.title.toLowerCase().includes(String(value).toLowerCase())
            }
            // Add more filter logic as needed
            return true
          })
        }
      })
      
      // Apply sorting
      filtered.sort((a, b) => {
        let comparison = 0
        if (state.sortBy === 'title') {
          comparison = a.title.localeCompare(b.title)
        } else if (state.sortBy === 'body') {
          comparison = a.body.localeCompare(b.body)
        } else {
          comparison = a.id - b.id
        }
        
        return state.sortOrder === 'desc' ? -comparison : comparison
      })
      
      return filtered
    },
    
    paginatedPosts: (state) => {
      const startIndex = (state.currentPage - 1) * 10
      const endIndex = startIndex + 10
      return state.filteredPosts.slice(startIndex, endIndex)
    }
  },

  actions: {
    async fetchPosts() {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch(`${useRuntimeConfig().public.apiBase}/posts`)
        if (!response.ok) {
          throw new Error('Failed to fetch posts')
        }
        
        const posts: Post[] = await response.json()
        this.posts = posts
        
        // Calculate total pages
        this.totalPages = Math.ceil(this.filteredPosts.length / 10)
        
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error'
        this.showToast(this.error, 'error')
      } finally {
        this.loading = false
      }
    },
    
    async fetchComments(postId: number) {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch(`${useRuntimeConfig().public.apiBase}/comments?postId=${postId}`)
        if (!response.ok) {
          throw new Error('Failed to fetch comments')
        }
        
        const comments: Comment[] = await response.json()
        this.comments[postId] = comments
        
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error'
        this.showToast(this.error, 'error')
      } finally {
        this.loading = false
      }
    },
    
    async updatePost(post: Partial<Post>) {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch(`${useRuntimeConfig().public.apiBase}/posts/${post.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(post)
        })
        
        if (!response.ok) {
          throw new Error('Failed to update post')
        }
        
        const updatedPost: Post = await response.json()
        
        // Update post in local state
        const index = this.posts.findIndex(p => p.id === updatedPost.id)
        if (index !== -1) {
          this.posts[index] = updatedPost
        }
        
        this.showToast('Post updated successfully', 'success')
        
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error'
        this.showToast(this.error, 'error')
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async deletePost(id: number) {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch(`${useRuntimeConfig().public.apiBase}/posts/${id}`, {
          method: 'DELETE',
        })
        
        if (!response.ok) {
          throw new Error('Failed to delete post')
        }
        
        // Remove post from local state
        this.posts = this.posts.filter(post => post.id !== id)
        
        this.showToast('Post deleted successfully', 'success')
        
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error'
        this.showToast(this.error, 'error')
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createPost(post: Omit<Post, 'id'>) {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch(`${useRuntimeConfig().public.apiBase}/posts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(post)
        })
        
        if (!response.ok) {
          throw new Error('Failed to create post')
        }
        
        const newPost: Post = await response.json()
        
        // Add post to local state
        this.posts.unshift(newPost)
        
        this.showToast('Post created successfully', 'success')
        
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error'
        this.showToast(this.error, 'error')
        throw error
      } finally {
        this.loading = false
      }
    },
    
    setCurrentPage(page: number) {
      this.currentPage = page
    },
    
    setSearchQuery(query: string) {
      this.searchQuery = query
      this.currentPage = 1
    },
    
    setSortBy(sortBy: string) {
      this.sortBy = sortBy
    },
    
    setSortOrder(order: 'asc' | 'desc') {
      this.sortOrder = order
    },
    
    setFilters(filters: Record<string, any>) {
      this.filters = { ...this.filters, ...filters }
      this.currentPage = 1
    },
    
    showToast(message: string, type: 'success' | 'error' | 'info' | 'warning') {
      useToast().success(message)
    }
  }
})