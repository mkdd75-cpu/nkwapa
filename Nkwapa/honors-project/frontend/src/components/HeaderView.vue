<script setup>
import { useUserStore } from '@/stores/counter';

const userStore = useUserStore();


function goto(site){
  open(site,'_blank');
} 

</script>

<template>
  <header class="header-container">
    <div class="logo-section">
      <img src="../../public/Nkwapa Watch (3).png" alt="Nkwapa Health Logo" class="logo-image" />
      <h1 class="logo-text">Nkwapa Health</h1>
    </div>

    <nav class="nav-links">
      <button class="nav-button" @click="goto('https://www.akomapa.org/')">Go to Akomapa Clinic</button>
      <button v-if="userStore.user" class="nav-button logout" @click="userStore.logout">Logout</button>
    </nav>
  </header>
</template>

<style scoped>
.header-container > div > h1{
    color: #30786c;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #f7f7f7;
  right: 0;
  left: 0;
  height: 9vh;
  padding: 0px 30px;
  /* width: 100%; */
  z-index: 100;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border-bottom: solid 3px #30786c ;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-image {
  height: 50px;
  width: 50px;
  border-radius: 10%;
  border: solid 1px #4b1b77;
}

.logo-text {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-button {
  background: none;
  border: none;
  color: #30786c;
  font-size: 15px;
  cursor: pointer;
  transition: color 0.3s ease;
  padding: 10px 15px;

}

.nav-button:hover {
  color: #30786c;
  border-bottom: solid;
    border-radius: 1rem;
}

.logout{
    padding: 10px 15px;
    border-radius: 1rem;
}

.logout:hover {
  color: #e74c3c;
  border-bottom: solid;
    border-radius: 1rem;
}
</style>
