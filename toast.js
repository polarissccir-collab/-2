export default defineNuxtPlugin((nuxtApp) => {
  const { $toast } = nuxtApp
  
  // Configure toast notifications
  if (process.client) {
    const toast = useToast()
    
    // Set default options
    toast.global = {
      success: {
        className: 'bg-green-500 text-white',
        timeout: 3000
      },
      error: {
        className: 'bg-red-500 text-white',
        timeout: 5000
      },
      info: {
        className: 'bg-blue-500 text-white',
        timeout: 3000
      },
      warning: {
        className: 'bg-yellow-500 text-white',
        timeout: 3000
      }
    }
  }
})