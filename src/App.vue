<template>
  <div id="app">
    <Navbar />
    <main>
      <h1>Welcome to My Website</h1>
    </main>
  </div>
</template>

<script>
import Navbar from './components/layout/Navbar.vue';

export default {
  name: "App",
  components: {
    Navbar
  }
};
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

main {
  padding: 2rem;
}
</style>
