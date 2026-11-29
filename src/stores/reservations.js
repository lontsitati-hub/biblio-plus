import { ref } from 'vue'
import { defineStore } from 'pinia'

const KEY = 'biblio:reservations'

export const useReservationsStore = defineStore('reservations', () => {
  const stored = localStorage.getItem(KEY)
  const items = ref(stored ? JSON.parse(stored) : [])

  function add(reservation) {
    items.value.push({ ...reservation, date: new Date().toISOString() })
    localStorage.setItem(KEY, JSON.stringify(items.value))
  }

  return { items, add }
})
