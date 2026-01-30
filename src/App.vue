<template>
  <nav class="nav">
    <router-link to="/home">Home</router-link>
    <router-link to="/faq">FAQ</router-link>
    <router-link to="/plans">Plans</router-link>
  </nav>

  <router-view />
</template>

<script>
export default {
  name: "App",

  data() {
    return {};
  },
};
</script>

<style >
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.nav {
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
  margin-block: 50px; 
}
.nav a {
  text-decoration: none;
  color: #6e38f7;
}
</style>