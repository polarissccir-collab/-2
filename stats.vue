<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">{{ $t('charts.title') }}</h1>
          <p class="text-gray-600 mt-1">تحلیل آماری بازدیدها</p>
        </div>
      </div>
    </div>

    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Line Chart -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-semibold text-gray-900">{{ $t('charts.visitsByDay') }}</h2>
          <button
            @click="exportChart('lineChart')"
            class="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <span>خروجی PDF</span>
          </button>
        </div>
        <div class="chart-container">
          <canvas ref="lineChart"></canvas>
        </div>
      </div>

      <!-- Pie Chart -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-semibold text-gray-900">{{ $t('charts.visitsByCountry') }}</h2>
          <button
            @click="exportChart('pieChart')"
            class="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <span>خروجی PDF</span>
          </button>
        </div>
        <div class="chart-container">
          <canvas ref="pieChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">مجموع بازدیدها</p>
            <p class="text-2xl font-bold text-gray-900">{{ totalVisits }}</p>
          </div>
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">میانگین روزانه</p>
            <p class="text-2xl font-bold text-gray-900">{{ averageDailyVisits }}</p>
          </div>
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">بیشترین بازدید</p>
            <p class="text-2xl font-bold text-gray-900">{{ maxVisits }}</p>
          </div>
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">کمترین بازدید</p>
            <p class="text-2xl font-bold text-gray-900">{{ minVisits }}</p>
          </div>
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import jsPDF from 'jspdf'

Chart.register(...registerables)

const lineChartRef = ref<HTMLCanvasElement>(null)
const pieChartRef = ref<HTMLCanvasElement>(null)

let lineChart: Chart | null = null
let pieChart: Chart | null = null

// Generate random data for charts
const generateVisitData = () => {
  const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه']
  return days.map(day => ({
    day,
    visits: Math.floor(Math.random() * 1000) + 100
  }))
}

const generateCountryData = () => {
  const countries = ['ایران', 'آمریکا', 'کانادا', 'آلمان', 'فرانسه', 'بریتانیا', 'ژاپن', 'کره جنوبی']
  return countries.map(country => ({
    country,
    visits: Math.floor(Math.random() * 500) + 50
  }))
}

const visitData = generateVisitData()
const countryData = generateCountryData()

// Statistics calculations
const totalVisits = computed(() => {
  return visitData.reduce((sum, item) => sum + item.visits, 0)
})

const averageDailyVisits = computed(() => {
  return Math.round(totalVisits.value / visitData.length)
})

const maxVisits = computed(() => {
  return Math.max(...visitData.map(item => item.visits))
})

const minVisits = computed(() => {
  return Math.min(...visitData.map(item => item.visits))
})

const initLineChart = () => {
  if (!lineChartRef.value) return

  const ctx = lineChartRef.value.getContext('2d')
  if (!ctx) return

  if (lineChart) {
    lineChart.destroy()
  }

  lineChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: visitData.map(item => item.day),
      datasets: [{
        label: 'بازدیدها',
        data: visitData.map(item => item.visits),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            font: {
              size: 14,
              weight: 'bold'
            },
            color: '#374151'
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: 'white',
          bodyColor: 'white',
          borderColor: 'rgb(59, 130, 246)',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            label: function(context) {
              return `بازدید: ${context.parsed.y.toLocaleString()} عدد`
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(0, 0, 0, 0.1)'
          },
          ticks: {
            color: '#6B7280',
            font: {
              size: 12
            }
          }
        },
        y: {
          grid: {
            color: 'rgba(0, 0, 0, 0.1)'
          },
          ticks: {
            color: '#6B7280',
            font: {
              size: 12
            },
            callback: function(value) {
              return value.toLocaleString()
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  })
}

const initPieChart = () => {
  if (!pieChartRef.value) return

  const ctx = pieChartRef.value.getContext('2d')
  if (!ctx) return

  if (pieChart) {
    pieChart.destroy()
  }

  const colors = [
    'rgba(59, 130, 246, 0.8)',
    'rgba(16, 185, 129, 0.8)',
    'rgba(245, 158, 11, 0.8)',
    'rgba(239, 68, 68, 0.8)',
    'rgba(139, 92, 246, 0.8)',
    'rgba(236, 72, 153, 0.8)',
    'rgba(14, 165, 233, 0.8)',
    'rgba(168, 85, 247, 0.8)'
  ]

  pieChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: countryData.map(item => item.country),
      datasets: [{
        data: countryData.map(item => item.visits),
        backgroundColor: colors,
        borderColor: 'white',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            font: {
              size: 12,
              weight: 'bold'
            },
            color: '#374151',
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: 'white',
          bodyColor: 'white',
          borderColor: 'rgb(59, 130, 246)',
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
              const percentage = ((context.parsed / total) * 100).toFixed(1)
              return `${context.label}: ${context.parsed.toLocaleString()} (${percentage}%)`
            }
          }
        }
      }
    }
  })
}

const exportChart = (chartType: 'lineChart' | 'pieChart') => {
  const pdf = new jsPDF('landscape')
  
  // Add title
  pdf.setFontSize(20)
  pdf.text('آمار بازدید', 20, 20)
  
  // Add date
  pdf.setFontSize(12)
  pdf.text(`تاریخ: ${new Date().toLocaleDateString('fa-IR')}`, 20, 30)
  
  // Add chart image
  const chart = chartType === 'lineChart' ? lineChart : pieChart
  if (chart) {
    const imgData = chart.toBase64Image()
    pdf.addImage(imgData, 'PNG', 20, 40, 250, 120)
  }
  
  // Add statistics
  pdf.setFontSize(14)
  pdf.text('اطلاعات آماری:', 20, 170)
  pdf.setFontSize(10)
  pdf.text(`مجموع بازدیدها: ${totalVisits.value.toLocaleString()}`, 20, 180)
  pdf.text(`میانگین روزانه: ${averageDailyVisits.value.toLocaleString()}`, 20, 190)
  pdf.text(`بیشترین بازدید: ${maxVisits.value.toLocaleString()}`, 20, 200)
  pdf.text(`کمترین بازدید: ${minVisits.value.toLocaleString()}`, 20, 210)
  
  // Save PDF
  pdf.save(`chart-report-${new Date().toISOString().split('T')[0]}.pdf`)
}

onMounted(() => {
  initLineChart()
  initPieChart()
})

// Clean up charts on component unmount
onUnmounted(() => {
  if (lineChart) {
    lineChart.destroy()
  }
  if (pieChart) {
    pieChart.destroy()
  }
})
</script>