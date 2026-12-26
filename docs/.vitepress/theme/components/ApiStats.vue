<template>
  <div class="api-stats-container">
    <div class="stat-card" v-for="item in stats" :key="item.label">
      <div class="stat-info">
        <div class="stat-value">{{ item.value }}</div>
        <div class="stat-label">{{ item.label }}</div>
        <div class="stat-desc">{{ item.desc }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  lang?: 'zh' | 'ru' | 'en'
}>(), {
  lang: 'zh'
})

type Summary = { count: number, groups: number, checked: string }
declare const __API_STATS__: { seller: Summary, performance: Summary }
const { seller, performance } = __API_STATS__
const labels = {
  zh: ['卖家接口', '广告接口', '业务模块', '上游核对日期', '两份规范中较早的日期'],
  en: ['Seller endpoints', 'Ad endpoints', 'API categories', 'Upstream check', 'Earlier of the two checks'],
  ru: ['Методы продавца', 'Методы рекламы', 'Категории', 'Дата сверки', 'Более ранняя из двух дат']
}
const stats = computed(() => {
  const [products, ads, groups, date, caption] = labels[props.lang]
  return [
    { value: seller.count, label: products, desc: 'Seller API' },
    { value: performance.count, label: ads, desc: 'Performance API' },
    { value: seller.groups + performance.groups, label: groups, desc: 'Seller + Performance' },
    { value: [seller.checked, performance.checked].includes('—') ? '—'
        : [seller.checked, performance.checked].sort()[0], label: date, desc: caption }
  ]
})
</script>

<style scoped>
.api-stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 0 0 32px;
}

.stat-card {
  display: flex;
  align-items: center;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 16px 20px;
  transition: all 0.25s ease;
}

.stat-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  line-height: 1.2;
}

.stat-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-top: 2px;
}

.stat-desc {
  font-size: 12px;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}
</style>
