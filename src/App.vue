<template>
<Navbar />
  <main>
    <RouterView />
  </main>
</template>

<script>

  import './components/assets/styles/main.css';
  import Navbar from './components/layout/Navbar.vue';
  export default {
  name: "App",
  components: {
    Navbar
  }
};
</script>