
<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useUserStore } from "@/stores/counter";

const chats = ref([]);

const userStore = useUserStore();

onMounted(async () => {
  try {
    const currentUserId = userStore.user._id;
    const res = await axios.get(`http://localhost:3000/mymessages/${currentUserId}`, {
      params: { userId: currentUserId },
    });
    console.log("my messages",res.data);
    chats.value = res.data;
    for(const chat of chats.value){
        chat.users = [];
        for(const userId of chat.participants){
            if(userId == currentUserId) continue;
            let userData = (await axios.get(`http://localhost:3000/users/${userId}`)).data;
            if(userData) chat.users.push(userData);
        }
    }
    console.log("final data",chats.value);
  } catch (err) {
    console.error("Error loading chat users:", err);
  }
});
</script>


<template>
  <div class=" mt-5">
    <h3>CHATS</h3>
    <ul class="list-group mt-3">
      <div
        v-for="chat in chats"
        :key="chat._id"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        <div v-for="user in chat.users" class="chat-card">
          <router-link
          :to="`/message/${chat.users[0]._id}`"
        ><div><strong>{{ user.firstname }} {{ user.lastname }} ({{ user.role }})</strong></div></router-link>
        </div>
      </div>
    </ul>
  </div>
</template>

<style>

.chat-card{
  padding: 15px;
  background-color: #f7f7f7;
  border: solid 2px #30876c;
  border-radius: 1rem;
  color: #30876c;
  max-width: 60%;
  margin-bottom: 10px;
}

.chat-card :link{
  color: #30876c;
  text-decoration: none;
}

.chat-card:hover{
  color: #f7f7f7;
  background-color: #30876c;
}
</style>
