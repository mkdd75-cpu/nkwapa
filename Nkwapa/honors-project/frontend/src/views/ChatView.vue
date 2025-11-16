<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/counter'

const userStore = useUserStore()
const route = useRoute()
console.log(userStore.user)

const partnerId = computed(()=>{
  return route.params.user_id;
})
const userId = computed(()=>{
  return userStore.user._id;
});

const messages = ref([])
const newMessage = ref('')
const partner = ref({ firstname: '', lastname: '', role: '' })

// Load the chat partner’s info
async function loadPartnerInfo() {
  try {
    const res = await fetch(`http://localhost:3000/users/${partnerId.value}`)
    if (!res.ok) throw new Error('Failed to fetch partner info')
    const data = await res.json()
    console.log("partner data:",data,partnerId.value);
    partner.value = data
  } catch (err) {
    console.error(err)
  }
}

// Load the chat messages
async function loadMessages() {
  try {
    const res = await fetch(`http://localhost:3000/message/${userId.value}/${partnerId.value}`)
    if (!res.ok) throw new Error('Failed to fetch messages')
    const data = await res.json()

    messages.value = data.messages.map(m => ({
      sender: m.sender._id === userId.value ? 'You' : m.sender.firstname,
      text: m.content,
      timestamp: m.timestamp
    }))


  } catch (err) {
    console.error(err)
  }
}

// Send a new message
async function sendMessage() {
  if (!newMessage.value.trim()) return
  const messageText = newMessage.value.trim()
  newMessage.value = ''

  try {
    const res = await fetch(`http://localhost:3000/directmessages/${userId.value}/${partnerId.value}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: messageText })
    })

    if (!res.ok) throw new Error('Failed to send message')
    const updatedChat = await res.json()

    messages.value = updatedChat.messages.map(m => ({
      sender: m.sender._id === userId.value ? 'You' : m.sender.firstname,
      text: m.content,
      timestamp: m.timestamp
    }))

    window.getChats();
  } catch (err) {
    console.error(err)
  }
}

function load(){
  loadPartnerInfo()
  loadMessages()
}

onMounted(() => {
  load();
})

watch(()=>route.params,()=>{
  console.log(partnerId.value,route.params.user_id);
  load();
});

</script>



<template>
  <div class="chat-container">
    <header class="chat-header">
      <h2>Private Chat</h2>
      <p class="chat-partner" v-if="partner">
        Chatting with:
        <strong>{{ partner.firstname }} {{ partner.lastname }}</strong>
        <span v-if="partner.role">({{ partner.role }})</span>
      </p>
      <p class="chat-partner" v-else>Partner not found</p>
    </header>

    <div class="chat-box">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        :class="['message', msg.sender === 'You' ? 'sent' : 'received']"
      >
        <p>{{ msg.text }}</p>
      </div>
    </div>

    <div class="chat-input">
      <input
        v-model="newMessage"
        @keyup.enter="sendMessage"
        placeholder="Type a message..."
      />
      <button class="material-symbols-outlined" @click="sendMessage">
        Send
      </button>
    </div>
  </div>
</template>


<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 85vh;
  width: 70%;
  margin: 2rem auto;
  background: #f9fafb;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  overflow: hidden;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.chat-header {
  background-color: #30876c;
  color: white;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #ddd;
}

.chat-partner {
  font-size: 0.9rem;
  color: #e3e3e3;
}

.chat-box {
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  background-color: #f0f4f8;
}

.message {
  max-width: 70%;
  padding: 0.8rem 1rem;
  border-radius: 10px;
  word-wrap: break-word;
  font-size: 0.95rem;
}

.sent {
  align-self: flex-end;
  background-color: #30876c;
  color: white;
}

.received {
  align-self: flex-start;
  background-color: #e5e5ea;
  color: black;
}

.chat-input {
  display: flex;
  padding: 1rem;
  border-top: 1px solid #ccc;
  background: white;
}

.chat-input input {
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  font-size: 1rem;
}

.chat-input button {
  margin-left: 0.5rem;
  padding: 0.8rem 1.2rem;
  background-color: #30876c;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s ease-in-out;
}

.chat-input button:hover {
  background-color: #f7f7f7;
  color: #30876c;
  border: solid 2px #30876c;
}
</style>
