<script setup>
import BodyMassIndexForm from './components/BodyMassIndexForm.vue'
import {ref} from 'vue'
import { useBmiStore } from './components/BmiStore'
const userBmi = ref (undefined)
function calculateBMI(height,weight){

}
//todo math here
const bmi = weight / ( height * height )
userBmi.value=bmi
</script>

<template>
  <div id="style">
  <h1>Body Mass Index Calculator</h1>
  <BodyMassIndexForm v-on:stats-entered="calculateBMI"></BodyMassIndexForm>
  
  <p v-if ="userBmi">Your BMI is : {{ userBmi }}</p>
  <p v-else>Enter data and press calculate</p>
  </div>
</template>

<style scoped>
  #style{
    background-color: beige;
  }
  p{
    font-size: medium;
  }

</style>
