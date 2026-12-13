<script setup lang="js">
  import { reactive } from 'vue';
  import ExamplePage from './components/ExamplePage.vue';
  import ResultsPage from './components/ResultsPage.vue';
  import StartPage from './components/StartPage.vue';
  import { ref } from 'vue';

  const currentPage = ref('start');
  const toastContainer = ref(null);

  const settings = reactive(
  {
    operation: 'addition',
    min: 0,
    max: 100,
    numberOfExercises: 10,
    maxTime: 60,
    numbersPerExercise: 2,
    floatingPointMode: false
  });

  const results = reactive(
  {

  });
  
  const handleError = (errorMessage) => 
  {
    toastContainer.value.show(errorMessage, { type: 'error', closable: true });
  };
</script>

<script setup>
</script>

<template>
  <onyks-container class="container" padding="l" gap="m">
    <onyks-header size="4xl" underline>MathQuizer</onyks-header>
    <onyks-alert size="s" type="success">MathQuizer is a simple math quiz application. It allows you to practice addition, subtraction, multiplication, and division problems.</onyks-alert>
    <Transition mode="out-in">
      <start-page v-if="currentPage === 'start'" v-model="settings" @ready="currentPage = 'example'" @error="handleError" />
      <example-page v-else-if="currentPage === 'example'" v-model:settings="settings" v-model:results="results" @return="currentPage = 'start'" />
      <results-page v-else @return="currentPage = 'start'" />
    </Transition>
  </onyks-container>
  <onyks-toast-container ref="toastContainer"></onyks-toast-container>
</template>

<style scoped>
  .container
  {
    width: 100%;
    box-sizing: border-box;
    height: fit-content;
  }

  .v-enter-active, .v-leave-active 
  {
    transition: opacity 0.5s ease;
  }

  .v-enter-from, .v-leave-to 
  {
    opacity: 0;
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

  .btn
  {
      min-width: 100px;
  }
</style>
