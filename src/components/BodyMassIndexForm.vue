<script setup>
import { ref } from 'vue' // import ref from vue 
import { useBmiStore } from './BmiStore' // importing the bmi pinai store

const height = ref (0)
const weight = ref (0)
const emit = defineEmits (['stats-entered'])
const BodyMassStore = useBmiStore()

function statsEntered(){
    //todo add another arguemtn, the weight 
    emit ('stats-entered',height.value , weight.value)
    
}

//todo create a new reactive  variable for weight 

</script>

<template>
    <div id="bmi-chart">
 
 <h2>Enter your height and weight </h2>

 <label>Height in meters</label>
 <input v-model="height">

 <br>

 <label>Weight in kilograms</label>
 <input v-model="weight">
 <br>

 <button v-on:click="statsEntered">Calculate</button>
 </div>

</template>

<style scoped>
    #bmi-chart{
        font-size: large

    }
    p{
        font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif

    }
    

</style>
