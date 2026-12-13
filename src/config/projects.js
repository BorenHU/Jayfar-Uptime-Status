/**
 * Jayfar 博客「我的项目」监控清单
 * 来源：DjangoBlog 友链 / 作品页（jayfar.top、justnav、hot）
 * UptimeRobot 中需配置同 host 的监控；此处按 host 过滤并覆盖展示名。
 */
export const PROJECTS = [
  {
    name: 'Jayfar',
    url: 'https://jayfar.top/',
    host: 'jayfar.top'
  },
  {
    name: 'Home',
    url: 'https://home.jayfar.top/',
    host: 'home.jayfar.top'
  },
  {
    name: 'Justnav',
    url: 'https://justnav.jayfar.top/',
    host: 'justnav.jayfar.top'
  },
  {
    name: '今日热榜',
    url: 'https://hot.jayfar.top/',
    host: 'hot.jayfar.top'
  }
]

export const SITE = {
  title: 'Jayfar Status',
  brand: 'Jayfar',
  homeUrl: 'https://jayfar.top/',
  githubUrl: 'https://github.com/BorenHU',
  email: ''
}

const normalizeHost = (value) => {
  if (!value) return ''
  try {
    const href = /^https?:\/\//i.test(value) ? value : `https://${value}`
    return new URL(href).hostname.replace(/^www\./, '').toLowerCase()
  } catch {
    return String(value).replace(/^www\./, '').toLowerCase()
  }
}

export const matchProject = (monitor) => {
  const host = normalizeHost(monitor?.url)
  if (!host) return null
  // 精确 host 匹配（避免 justnav.jayfar.top 误匹配 jayfar.top）
  return PROJECTS.find((p) => host === normalizeHost(p.host)) || null
}

/** 仅保留作品清单内的站点，并统一友好名称 / 链接 */
export const applyProjectFilter = (monitors = []) => {
  if (!PROJECTS.length) return monitors
  return monitors
    .map((m) => {
      const project = matchProject(m)
      if (!project) return null
      return {
        ...m,
        friendlyName: project.name,
        url: project.url || m.url
      }
    })
    .filter(Boolean)
}
