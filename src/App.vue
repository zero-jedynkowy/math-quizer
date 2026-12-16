<script setup lang="js">
  import { reactive } from 'vue';
  import ExamplePage from './components/ExamplePage.vue';
  import ResultsPage from './components/ResultsPage.vue';
  import StartPage from './components/StartPage.vue';
  import { ref } from 'vue';
  import 'katex/dist/katex.min.css';

  const state = reactive(
  {
    results: [],
    settings: 
    {
      operation: 'addition',
      min: 0,
      max: 100,
      numberOfExercises: 10,
      maxTime: 5,
      numbersPerExercise: 2,
      floatingPointMode: false
    },
    page: 'start'
  })
  const toastContainer = ref(null);

  const handleError = (errorMessage) => 
  {
    toastContainer.value.show(errorMessage, { type: 'error', closable: true });
  };
</script>

<script setup>
</script>

<template>
  <onyks-container class="container" padding="l" gap="m">
    <onyks-container class="subcontainer" gap="m" type="stack">
      <onyks-header size="4xl" underline>MathQuizer</onyks-header>
      <onyks-alert size="s" type="success">MathQuizer is a simple math quiz application. It allows you to practice addition, subtraction, multiplication, and division problems.</onyks-alert>
    </onyks-container>
    <Transition mode="out-in">
      <start-page v-if="state.page === 'start'" v-model="state.settings" @ready="state.page = 'example'" @error="handleError" />
      <example-page v-else-if="state.page === 'example'" 
        v-model:settings="state.settings" 
        v-model:results="state.results" 
        @return="state.page = 'start'" 
        @end="state.page = 'result'" />
      <results-page v-else-if="state.page === 'result'" 
      @return="state.page = 'start'" v-model:results="state.results"
      v-model:settings="state.settings"/>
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
  }

  body
  {
    overflow-y: scroll;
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

  onyks-textfield
  {
    width: 100%;
  }
</style>
