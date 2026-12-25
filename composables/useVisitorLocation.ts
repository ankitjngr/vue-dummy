import { onMounted } from 'vue'
import { useState } from 'nuxt/app'

export type VisitorLocation = {
  city: string
  country: string
  continent: string
  flagUrl: string
}

type IpLocation = {
  city?: string
  country?: string
  continent?: string
  success?: boolean
  flag?: {
    img?: string
  }
}

export const replaceEurope = (text: string, continent: string) =>
  text.replace(/\bEurope\b/g, continent || 'Europe')

export const useVisitorLocation = () => {
  const location = useState<VisitorLocation>('visitor-location', () => ({
    city: '',
    country: 'Europe',
    continent: 'Europe',
    flagUrl: ''
  }))
  const loaded = useState('visitor-location-loaded', () => false)

  onMounted(async () => {
    if (loaded.value) return
    loaded.value = true

    try {
      const ipLocation = await $fetch<IpLocation>('https://ipwho.is/')
      if (ipLocation.success) {
        location.value = {
          city: ipLocation.city?.trim() || '',
          country: ipLocation.country?.trim() || 'Europe',
          continent: ipLocation.continent?.trim() ||
            ipLocation.country?.trim() ||
            'Europe',
          flagUrl: ipLocation.flag?.img?.trim() || ''
        }
        return
      }
    } catch (error) {
      console.error('Browser IP location request failed', error)
    }

    try {
      location.value = await $fetch<VisitorLocation>('/api/location')
    } catch (error) {
      console.error('Server IP location request failed', error)
    }
  })

  return location
}
