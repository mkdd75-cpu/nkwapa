<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";

const route = useRoute();
const user = ref(null);
const editMode = ref(false);

onMounted(async () => {
    console.log("ROUTE",route.params);
  try {
    const res = await axios.patch(`http://localhost:3000/users/${route.params.user_id}`);
    user.value = res.data;
  } catch (err) {
    console.error("Error loading user:", err);
  }
});

async function updateUser() {
  try {
    const res = await axios.patch(`http://localhost:3000/users/${user.value._id}`, user.value);
    user.value = res.data;
    editMode.value = false;
    alert("User info updated!");
  } catch (err) {
    console.error("Update error:", err);
  }
}
</script>

<template>
  <div class="container mt-5">
    <h2>Patient Details</h2>
    <div v-if="user" class="card p-4 mt-3">
      <p><strong>Name:</strong> {{ user.firstname }} {{ user.lastname }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Role:</strong> {{ user.role }}</p>
      <p><strong>Gender:</strong> {{ user.gender }}</p>

      <h4 class="mt-4">Medical Records</h4>
      <ul v-if="user.medicalRecords?.length">
        <li v-for="record in user.medicalRecords" :key="record._id">
          Record ID: {{ record._id }}
        </li>
      </ul>

      <button class="btn btn-primary mt-3" @click="editMode = !editMode">
        {{ editMode ? 'Cancel' : 'Edit Info' }}
      </button>

      <div v-if="editMode" class="mt-3">
        <input v-model="user.email" class="form-control mb-2" placeholder="Email" />
        <input v-model="user.address" class="form-control mb-2" placeholder="Address" />
        <button class="btn btn-success" @click="updateUser">Save Changes</button>
      </div>
    </div>

    <p v-else>Loading patient data...</p>
  </div>
</template>



<style>
.container {
  max-width: 700px;
}
</style>
