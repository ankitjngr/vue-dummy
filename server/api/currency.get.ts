import { defineEventHandler } from 'h3'

type CurrencyResponse = {
  result?: string
  rates?: Record<string, number>
}

export default defineEventHandler(async () => {
  try {
    const response = await $fetch<CurrencyResponse>('https://open.er-api.com/v6/latest/GBP', {
      timeout: 2500
    })
    if (response.result === 'success' && response.rates) {
      return { rates: response.rates }
    }
  } catch (error) {
    console.error('Currency exchange request failed', error)
  }

  return {
    rates: {
      GBP: 1,
      USD: 1.34,
      EUR: 1.15,
      INR: 119.2,
      AED: 4.92,
      AUD: 2.02,
      CAD: 1.84,
      NZD: 2.25,
      JPY: 206
    }
  }
})
