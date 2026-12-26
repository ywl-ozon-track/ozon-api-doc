<script setup lang="ts">
import { computed, onMounted, provide, ref, watch } from 'vue'
import { dataSymbol, useData, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

const { Layout } = DefaultTheme
const data = useData()
const brands = ['Ozon', 'Lotmi'] as const
type Brand = typeof brands[number]
const brand = ref<Brand>('Ozon')
const lotmi = computed(() => brand.value === 'Lotmi')
const labels = {
  root: { switch: '切换品牌外观和官方入口，不改变 API 请求地址', links: '官方入口', seller: '卖家中心' },
  en: { switch: 'Change branding and official links, not API hosts', links: 'Official links', seller: 'Seller portal' },
  ru: { switch: 'Сменить оформление и ссылки без изменения адресов API', links: 'Ссылки', seller: 'Кабинет продавца' }
}
const copy = computed(() => labels[data.localeIndex.value as keyof typeof labels] ?? labels.root)
const logo = computed(() => lotmi.value ? '/lotmi.svg' : '/logo.png')
const siteTitle = computed(() => data.site.value.title.replace(/^Ozon/, brand.value))
const pricePage = computed(() => {
  const prefix = data.localeIndex.value === 'root' ? '' : '/' + data.localeIndex.value
  return withBase(prefix + '/seller/pricesstocksapi/post-v5-product-info-prices.html')
})

// Scope presentation to this layout. The router, search index and code samples stay shared.
const theme = computed(() => {
  const base = data.theme.value
  const official = {
    text: copy.value.links,
    items: [
      { text: brand.value + ' Seller API', link: lotmi.value
        ? 'https://docs.lotmi.cn/api/seller/zh/' : 'https://docs.ozon.ru/api/seller/' },
      { text: 'Ozon Performance API', link: 'https://docs.ozon.ru/api/performance/' },
      { text: brand.value + ' · ' + copy.value.seller, link: lotmi.value
        ? 'https://seller.lotmi.cn/' : 'https://seller.ozon.ru/' }
    ]
  }
  return { ...base, siteTitle: siteTitle.value, logo: logo.value, nav: [...(base.nav ?? []), official] }
})
const frontmatter = computed(() => {
  const fm = data.frontmatter.value
  if (!fm.hero) return fm
  return { ...fm, hero: { ...fm.hero, name: brand.value + ' ' + fm.hero.name } }
})
provide(dataSymbol, { ...data, theme, frontmatter })

function choose(next: Brand) {
  brand.value = next
  try { localStorage.setItem('ozon-api-doc:brand', next) } catch { /* Private browsing */ }
}

onMounted(() => {
  if (document.documentElement.dataset.brand === 'Lotmi') brand.value = 'Lotmi'
  // VitePress reapplies the page head on client-side navigation.
  watch([data.page, brand], () => {
    const title = data.title.value
    const suffix = data.site.value.title
    document.title = title.endsWith(suffix)
      ? title.slice(0, -suffix.length) + siteTitle.value : title
    document.documentElement.dataset.brand = brand.value
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"],link[rel="apple-touch-icon"]')
      .forEach(link => { link.href = withBase(logo.value) })
    const color = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (color) color.content = lotmi.value ? '#01dd29' : '#005bff'
  }, { immediate: true, flush: 'post' })
})
</script>

<template>
  <Layout>
    <template #home-hero-image>
      <a class="sample-request" :href="pricePage">
        <span class="sample-title">
          <img width="24" height="24" :src="withBase(logo)" alt="">
          {{ brand }} · Seller API <span aria-hidden="true">↗</span>
        </span>
        <code><b>POST</b> /v5/product/info/prices</code>
        <pre>{
  "filter": { "visibility": "ALL" },
  "limit": 100
}</pre>
      </a>
    </template>
    <template #nav-bar-content-after>
      <div class="brand-picker" role="group" :aria-label="copy.switch" :title="copy.switch">
        <button v-for="name in brands" :key="name" type="button"
          :aria-pressed="brand === name" @click="choose(name)">{{ name }}</button>
      </div>
    </template>
  </Layout>
</template>
