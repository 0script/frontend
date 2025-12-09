<template>
  <nav class="navbar">
    <div class="logo">DQUEU</div>
    <div class="nav-buttons">
      <button @click="login">Login</button>
      <button @click="register">Register</button>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  methods: {
    login() {
      console.log("Login clicked");
    },
    register() {
      console.log("Register clicked");
    }
  }
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  background-color: #333;
  color: #fff;
}

.nav-buttons button {
  margin-left: 1rem;
  padding: 0.5rem 1rem;
  border: none;
  background-color: #555;
  color: #fff;
  cursor: pointer;
}

.nav-buttons button:hover {
  background-color: #777;
}
</style>