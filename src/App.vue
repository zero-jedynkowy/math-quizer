<script setup lang="ts">
  import StartPage from './components/StartPage.vue';

</script>

<script setup>
</script>

<template>
  <onyks-container class="container" padding="l" gap="m">
    <start-page />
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
