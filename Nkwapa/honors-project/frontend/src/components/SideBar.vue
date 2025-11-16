<script setup>
import router from "@/router";
import { useUserStore } from "@/stores/counter";
import { ref } from "vue";

const userStore = useUserStore();

const menuItems = ref([
  { icon: "home", label: "HOME", path:"main" },
  { icon: "account_circle", label: "PROFILE", path:"profile" },
  { icon: "search", label: "SEARCH", path:"search" },
  { icon: "forum", label: "CHAT", path2:`/mymessages/${userStore.user._id}` },
]);

const handleClick = (item) => {
  console.log(`Clicked ${item.label}`);

  if(item.path2){
    router.push({path:item.path2});
  }
  else router.push({name:item.path});
};
</script> 

<template>
  <aside class="sidebar">
    <div class="side-panel-button" v-for="item in menuItems" :key="item.label" @click="handleClick(item)">
      <span class="material-symbols-outlined">{{ item.icon }}</span>
      <p>{{ item.label }}</p>
    </div>
  </aside>
</template>


<style scoped>
.sidebar {
  /* width: 20vw; */
  background-color: #f7f7f7;
  border-right: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 15px;
  /* height: 100vh; */
  box-sizing: border-box;
  color: #30786c;
}

.side-panel-button {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 80%;
  padding: 10px 12px;
  cursor: pointer;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.side-panel-button:hover {
  background-color: #30786c;
}
.side-panel-button:hover > span{
    color: #f7f7f7;
}

.side-panel-button:hover > p  {
    color: #f7f7f7;
}

.material-symbols-outlined {
  font-size: 22px;
  color: #30786c;
}

.side-panel-button p {
  margin: 0;
  font-weight: 500;
  color: #30786c;
}
</style>
