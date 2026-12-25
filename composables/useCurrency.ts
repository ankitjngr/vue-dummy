import { computed, onMounted } from 'vue'
import { useState } from 'nuxt/app'
import { useVisitorLocation } from './useVisitorLocation'

type CurrencyResponse = {
  rates: Record<string, number>
}

export const useCurrency = () => {
  const visitorLocation = useVisitorLocation()
  const rates = useState<Record<string, number>>('exchange-rates', () => ({ GBP: 1 }))
  const loaded = useState('exchange-rates-loaded', () => false)

  onMounted(async () => {
    if (loaded.value) return
    loaded.value = true
    try {
      const response = await $fetch<CurrencyResponse>('/api/currency')
      rates.value = response.rates
    } catch (error) {
      console.error('Currency exchange request failed', error)
    }
  })

  const currencyCode = computed(() => visitorLocation.value.currencyCode || 'GBP')
  const format = (amountGBP: number) => {
    const rate = rates.value[currencyCode.value] || 1
    const amount = amountGBP * rate
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode.value,
      maximumFractionDigits: currencyCode.value === 'JPY' ? 0 : 2
    }).format(amount)
  }

  return { currencyCode, format }
}
