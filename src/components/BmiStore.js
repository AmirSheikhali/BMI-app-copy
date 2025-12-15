import { defineStore } from 'pinia'// import the define store from Pinia

import { ref, computed } from 'vue' // impritng the ref and computed from vue

export const useBmiStore = defineStore('bmi', () => {
  
  const height = ref(0) // this will store the  height data the user put in meters
  const weight = ref(0) // this will store the users wieght in kiligramas
  const bmi = computed(() => {
    if (height.value > 0) {
      return (weight.value / (height.value * 2)).toFixed(2)
    }
    return 0
  })
  const category = computed(() => {
    const value = parseFloat(bmi.value)
    if (value === 0) return '' // no category if the user bmi is 0
    if (value < 18.5) return 'Underweight'
    if (value < 25) return 'Normal weight'
    if (value < 30) return 'Overweight'
    return 'Obese'
  })

  return { height, weight, bmi, category }
})
