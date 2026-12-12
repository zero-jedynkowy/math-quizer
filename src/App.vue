<script setup lang="ts">
  import { reactive } from 'vue';
  import ExamplePage from './components/ExamplePage.vue';
  import ResultsPage from './components/ResultsPage.vue';
  import StartPage from './components/StartPage.vue';

  const settings = reactive({
    operation: 'addition',
    min: 0,
    max: 100,
    numberOfExercises: 10,
    maxTime: 60,
    numbersPerExercise: 2
  });

  const results = reactive(
  {

  });
  
</script>

<script setup>
</script>

<template>
  <onyks-container class="container" padding="l" gap="m">
    <onyks-header size="4xl" underline>MathQuizer</onyks-header>
    <onyks-alert size="s" type="success">MathQuizer is a simple math quiz application. It allows you to practice addition, subtraction, multiplication, and division problems.</onyks-alert>
   
    <start-page :model="settings" />
    <!-- <example-page /> -->
    <!-- <results-page /> -->
  </onyks-container>
</template>

<style scoped>
  .container
  {
    width: 100%;
    box-sizing: border-box;
    height: fit-content;
  }
</style>

<style>
  html, body
  {
    margin: 0;
    padding: 0;
    overflow-y: auto;
  }

  #app
  {
    width: 100vw;
    height: 100vh;
    box-sizing: border-box;
    display: block;
  }
</style>
