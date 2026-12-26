import { defineConfig } from 'vitepress'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function loadSidebar(lang: string) {
  const filePath = path.join(__dirname, `sidebar-${lang}.json`)
  if (fs.existsSync(filePath)) {
    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'))
    } catch (e) {
      console.warn(`Failed to parse sidebar-${lang}.json`, e)
    }
  }
  return {}
}

const sidebarZh = loadSidebar('zh')
const sidebarRu = loadSidebar('ru')
const sidebarEn = loadSidebar('en')

// Read only summary values at build time, never ship the full specs in the JS bundle.
function statsFor(api: 'seller' | 'performance') {
  const spec = JSON.parse(fs.readFileSync(path.resolve(__dirname, `../../specs/ozon-${api}-openapi.json`), 'utf8'))
  const items: { items?: unknown[] }[] = sidebarZh[`/${api}/`]
  const groups = items.flatMap(group => group.items ? [group.items.length] : [])
  return {
    count: groups.reduce((sum, count) => sum + count, 0),
    groups: groups.length,
    checked: spec['x-source']?.checked_at?.slice(0, 10) || '—'
  }
}

export default defineConfig({
  vite: {
    define: { __API_STATS__: JSON.stringify({ seller: statsFor('seller'), performance: statsFor('performance') }) }
  },
  title: 'Ozon API 镜像站',
  description: 'Ozon / Lotmi · Seller API & Performance API · 社区维护的三语 OpenAPI 镜像',
  base: '/ozon-api-doc/',
  head: [
    ['script', {}, 'try{if(localStorage.getItem("ozon-api-doc:brand")==="Lotmi")document.documentElement.dataset.brand="Lotmi"}catch{}'],
    ['link', { rel: 'icon', href: '/ozon-api-doc/logo.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/ozon-api-doc/logo.png' }],
    ['meta', { name: 'theme-color', content: '#005bff' }]
  ],
  themeConfig: {
    logo: '/logo.png',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ywl-ozon-track/ozon-api-doc' }
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索接口与参数', buttonAriaLabel: '搜索接口与参数' },
              modal: {
                noResultsText: '未找到相关接口',
                resetButtonTitle: '清除搜索条件',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
              }
            }
          },
          ru: {
            translations: {
              button: { buttonText: 'Поиск методов API', buttonAriaLabel: 'Поиск методов API' },
              modal: { noResultsText: 'Ничего не найдено' }
            }
          },
          en: {
            translations: {
              button: { buttonText: 'Search API Endpoints', buttonAriaLabel: 'Search API Endpoints' }
            }
          }
        }
      }
    },
    footer: { copyright: 'Copyright © 2026 YWL Ozon Track Team' }
  },
  locales: {
    // 默认语言：简体中文
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        siteTitle: 'Ozon API 镜像站',
        nav: [
          { text: 'Seller API', link: '/seller/' },
          { text: 'Performance API', link: '/performance/' },
          { text: '更新记录', link: '/changelog' }
        ],
        sidebar: sidebarZh,
        outline: {
          level: [2, 3],
          label: '本页接口大纲'
        }
      }
    },
    // 俄语原版
    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      title: 'Ozon API Документация',
      link: '/ru/',
      themeConfig: {
        siteTitle: 'Ozon API Документация',
        nav: [
          { text: 'Seller API', link: '/ru/seller/' },
          { text: 'Performance API', link: '/ru/performance/' },
          { text: 'Изменения', link: '/ru/changelog' }
        ],
        sidebar: sidebarRu,
        outline: {
          level: [2, 3],
          label: 'На этой странице'
        }
      }
    },
    // 英语版
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'Ozon API Docs',
      link: '/en/',
      themeConfig: {
        siteTitle: 'Ozon API Docs',
        nav: [
          { text: 'Seller API', link: '/en/seller/' },
          { text: 'Performance API', link: '/en/performance/' },
          { text: 'Changelog', link: '/en/changelog' }
        ],
        sidebar: sidebarEn,
        outline: {
          level: [2, 3],
          label: 'On this page'
        }
      }
    }
  }
})
