<script setup>
import { useUserStore } from "@/stores/counter";
import { storeToRefs } from "pinia";

const userStore = useUserStore();

console.log("the user",userStore.user);

function formatDate(date){
  return new Date(date).toLocaleString([],{dateStyle:"medium"})
}

const {user} = storeToRefs(userStore);

</script>

 
<template>
  <div class="patient-view">
    <h2>Patient Profile</h2>

    <section class="info-section">
      <h3>Personal Information</h3>
      <p><strong>Name:</strong> {{ user.firstname }} {{ user.lastname }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Phone:</strong> {{ user.phone }}</p>
      <p><strong>Date of Birth:</strong> {{ formatDate(user.dob) }}</p>
      <p><strong>Gender:</strong> {{ user.gender }}</p>
      <p><strong>Address:</strong> {{ user.address?.street }}, {{ user.address?.city }}, {{ user.address?.stateOrRegion }}</p>
    <!-- </section> -->

    <!-- <section class="info-section"> -->
      <h3>Emergency Contact</h3>
      <p><strong>Name:</strong> {{ user.emergencyContact?.name }}</p>
      <p><strong>Email:</strong> {{ user.emergencyContact?.email }}</p>
      <p><strong>Phone:</strong> {{ user.emergencyContact?.phone }}</p>
    <!-- </section> -->

    <!-- <section class="info-section"> -->
      <h3>NHIS Information</h3>
      <p><strong>Registered:</strong> {{ user.nhisStatus?.isActive ? 'Yes' : 'No' }}</p>
      <p v-if="user.nhisStatus?.isActive"><strong>Expiry:</strong> {{ formatDate(user.nhisStatus?.nhisExpiry) }}</p>
      <p><strong>NHIS ID:</strong> {{ user.nhisStatus?.nhisId || 'N/A' }}</p>
    </section>
  </div>
</template>

<style scoped>
h2{
    color: #30876c;
}

.patient-view {
  padding: 20px;
  background-color: #f7f7f7;
}

.info-section {
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
}

.info-section h3 {
  margin-bottom: 10px;
  margin-top: 30px;
  color: #30876c;
}
</style>
