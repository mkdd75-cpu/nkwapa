<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from "@/stores/counter";

const router = useRouter();
const userStore = useUserStore();
const currentUser = ref(userStore.user);

const search = ref("");
const results = ref([]);
const error = ref("");
const visibleId = ref(null);

async function submit() {
  error.value = "";
  results.value = [];

  try {
    const url = new URL(`http://localhost:3000/users`);
    url.searchParams.set("firstname", search.value);

    const res = await fetch(url);

    if (!res.ok) throw new Error("There was a problem fetching results.");

    const data = await res.json();

    if (currentUser.value.role === "patient") {
      results.value = data.filter((user) => user.role !== "patient");
    } else {
      results.value = data;
    }

  } catch (err) {
    console.error(err);
    error.value = "Failed to fetch results.";
  }
}

// Toggle visibility for each user’s menu individually
function toggleVisibility(userId) {
  visibleId.value = visibleId.value === userId ? null : userId;
}

function viewUser(userId) {
  router.push(`/update-user/${userId}`);
}

// Start private chat with selected user
function messageUser(userId) {
  router.push(`/message/${userId}`);
}

function addReview(userId) {
  console.log("Adding review for user:", userId);
  //router.push(`/add-review/${userId}`);
}
</script>

<template>
  <div class="search-container">
    <h2>Search Users</h2>

    <div class="search-bar">
      <input type="text" v-model="search" placeholder="Enter first name..." />
      <button @click="submit">Search</button>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="results-count">
      ({{ results.length }}) results found
    </div>

    <div class="results-panel">
      <div
        v-for="user in results"
        :key="user._id"
        class="user-card card-info"
      >
        <div>
          <p>
            <strong>Name:</strong>
            {{ user.firstname }}
            <span v-if="user.middlename && user.middlename.trim() !== ''">
              {{ user.middlename }}
            </span>
            {{ user.lastname }}
          </p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          <p><strong>Role:</strong> {{ user.role }}</p>
          <p v-if="user.role !== 'patient'">
            <strong>Cohort:</strong> {{ user.cohort ?? 'N/A' }}
          </p>
        </div>

        <div class="options">
          <button
            @click="toggleVisibility(user._id)"
            class="material-symbols-outlined"
          >
            more_vert
          </button>

          <div v-if="visibleId === user._id" class="menu">
            <div @click="messageUser(user._id)">Message</div>

            <div
              v-if="currentUser.role === 'doctor' || currentUser.role === 'preceptor'"
              @click="viewUser(user._id)"
            >
              Make Changes
            </div>
            <div v-if="currentUser.role === 'preceptor' || currentUser.role === 'patient'"
              @click="addReview(user._id)"
            >
              Add a Review
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.options {
  position: relative;
  display: inline-block;
}

.menu {
  position: absolute;
  right: 0;
  top: 2rem;
  background: white;
  border: 1px solid #30876c;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  z-index: 10;
  width: 140px;
}

.menu div {
  padding: 0.5rem 1rem;
  cursor: pointer;
  color: #30876c;
  transition: background 0.2s;
}

.menu div:hover {
  background: #30876c;
  color: white;
}

.card-info{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.search-container {
  color: #30876c;
  max-width: 600px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: #f7f7f7;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: #30876c 3px solid;
}

.search-bar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.search-bar input {
  flex: 1;
  padding: 0.6rem;
  /* border-radius: 1rem; */
  /* border: 2px solid #30876c; */
  /* color: #30876c; */
}

.search-bar input:focus {
  outline: none;
  border-color: #206b56;
}

.search-bar button {
  padding: 0px 20px;
  line-height: 0;
  border: solid 2px #30876c;
  background-color: var(--green);
  color: var(--white);
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s;
}

.search-bar button:hover {
  background-color: #30876c;
  color: #f7f7f7;
}

.results-count {
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.results-panel {
  max-height: 300px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.results-panel::-webkit-scrollbar {
  width: 6px;
}

.results-panel::-webkit-scrollbar-thumb {
  background-color: #30876c;
  border-radius: 10px;
}

.user-card {
  background: #f7f7f7;
  border: 1px solid #30876c;
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.user-card:hover {
  background: #30876c;
  color: #f7f7f7;
  transform: translateY(-2px);
}

.user-card p {
  margin: 0.3rem 0;
}

.error {
  color: red;
  margin-top: 0.5rem;
}
</style>