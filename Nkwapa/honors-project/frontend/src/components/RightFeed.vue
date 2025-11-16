<!-- <script setup>
import { ref } from "vue";

const recentChats = ref([
  "Dr. Akom – Follow-up appointment",
  "Dr. Mensah – Lab review",
  "Dr. Nartey – Counseling session",
]);

const latestNews = ref([
  "Akomapa Clinic launches new blood pressure program",
  "NHIS updates registration process",
  "Tips: Managing diabetes with diet",
]);
</script> 

<template>
  <aside class="right-panel">
    <section class="feed-section">
      <h2>CHAT</h2>
      <ul>
        <li v-for="(chat, index) in recentChats" :key="index"><div>{{ chat }}</div></li>
      </ul>
    </section>

    <section class="feed-section">
      <h2>LATEST NEWS</h2>
      <ul>
        <li v-for="(news, index) in latestNews" :key="index"><link>{{ news }}</li>
      </ul>
    </section>
  </aside>
</template>

<style scoped>
.right-panel {
  width: 300px;
  background-color: #30876c;
  border-left: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  padding: 15px;
  height: 100%;
  box-sizing: border-box;
  
}

.feed-section {
  margin-bottom: 25px;
}

.feed-section h2 {
  font-size: 22px;
  color: #4b1b77;
  margin-bottom: 10px;
}

.feed-section ul {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

.feed-section li {
  padding: 8px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.feed-section li:hover {
  background-color: #4b1b77;
  color: #f7f7f7;
}
</style> -->


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useUserStore } from "@/stores/counter";

const userStore = useUserStore();
const recentChats = ref([]);
const appointments = ref([]);

async function getChats(){
  try {
    const currentUserId = userStore.user._id;
    
    const res = await axios.get(`http://localhost:3000/mymessages/${currentUserId}`, {
      params: { userId: currentUserId },
    });

    let chats = res.data;
    console.log('chats:', chats)

    chats.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    chats = chats.slice(0, 4);

    // For each chat, get partner user info (exclude current user)
    for (const chat of chats) {
      chat.users = [];
      for (const userId of chat.participants) {
        if (userId === currentUserId) continue;
        const userData = (await axios.get(`http://localhost:3000/users/${userId}`)).data;
        if (userData) chat.users.push(userData);
      }
    }

    // Map into a display-friendly format
    console.log("CHATS",chats)
    
    recentChats.value = chats.map(chat => {
      console.log("chat",chat);
      const partner = chat.users.find(user=>user._id != currentUserId);
      if(!partner) return;
      return {
        id: chat._id,
        partnerId: partner._id,
        name: partner ? `${partner.firstname} ${partner.lastname}` : "No partner",
        role: partner ? partner.role : "No partner",
      };
    }).filter(v=>v != undefined);
  } catch (err) {
    console.error("Error loading recent chats:", err);
  }
}

onMounted(() => {
  getChats();
});

window.getChats = getChats;

</script>

<template>
  <aside class="right-panel">
    <section class="feed-section">
      <h2>RECENT CHATS</h2>
      <ul>
        <li
          v-for="(chat, index) in recentChats"
          :key="index"
        >
          <router-link :to="`/message/${chat.partnerId}`" class="chat-link">
            <strong>{{ chat.name }}</strong>
            <small>({{ chat.role }})</small>
          </router-link>
        </li>
      </ul>
    </section>

    <section class="feed-section">
      <h2>APPOINTMENTS</h2>
      <ul>
        <li v-for="(news, index) in latestNews" :key="index">
          <div>{{ news }}</div>
        </li>
      </ul>
    </section>
  </aside>
</template>

<style scoped>
.right-panel {
  /* width: 30vw; */
  background-color: #30876c;
  border-left: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  padding: 15px;
  height: 100%;
  box-sizing: border-box;
}

.feed-section {
  margin-bottom: 25px;
}

.feed-section h2 {
  font-size: 22px;
  color: #fff;
  margin-bottom: 10px;
}

.feed-section ul {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

.feed-section li {
  padding: 8px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.feed-section li:hover {
  background-color: #4b1b77;
  color: #f7f7f7;
}

.chat-link {
  text-decoration: none;
  color: #30876c;
}

.chat-link:hover {
  color: #f7f7f7;
}
</style>
