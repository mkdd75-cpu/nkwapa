<script setup>
import { useUserStore } from "@/stores/counter";
import { onMounted, ref, toRaw } from "vue";
import axios from "axios";

const userStore = useUserStore();

const encounters = ref([]);

const visitName = ref("");
const visitType = ref("");
const visitDate = ref("");
const visitReason = ref("");
const whoWith = ref("")

onMounted(async ()=>{
  let res = await fetch(`http://localhost:3000/encounter/${userStore.user._id}`);
  if(res.ok){
    encounters.value = await res.json();
  }
  console.log("encounters",toRaw(encounters.value));
})

console.log(userStore.user)

const setAppointment = ref(false);

function getAverageRating(ratings) {
  if (ratings.length == 0) return 0;
  return ratings.reduce((a, b) => a + b) / ratings.length;
}
function getStarIcons(ratings) {
  const avg = getAverageRating(ratings);
  const fullStars = Math.floor(avg);
  const hasHalfStar = avg % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const stars = [];

  // full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push('<span class="material-symbols-outlined star full" style="color: #30876c;">star_rate</span>');
  }

  // half star
  if (hasHalfStar) {
    stars.push('<span class="material-symbols-outlined star half" style="color: #30876c;">star_rate_half</span>');
  }

  return stars.join('');
}


async function createAppointment() {
  setAppointment.value = !setAppointment.value
  console.log(setAppointment.value)
}
async function submitCreateAppointment(){
  let res = await fetch(`http://localhost:3000/encounter/${userStore.user._id}?name=${visitName.value}&type=${visitType.value}&date=${visitDate.value}&reason=${visitReason.value}&who=${whoWith.value}`,{
    method:"POST",
    body:JSON.stringify({
      name:visitName.value,
      type:visitType.value,
      date:visitDate.value,
      reason:visitReason.value
    })
  });

  console.log("response: ",res.status);
}
</script>


<template>
  <div class="preceptor-view">
    <h2>Preceptor Profile</h2>
    <div class="info-container">
      <section class="info-section">
        <h3>Personal Information</h3>
        <p><strong>Name:</strong> {{ userStore.user.firstname }} {{ userStore.user.lastname }}</p>
        <p><strong>Role:</strong> {{ userStore.user.role }}</p>

        <p><strong>Email:</strong> {{ userStore.user.email }}</p>
        <p><strong>Phone:</strong> {{ userStore.user.phone }}</p>
        <p><strong>Gender:</strong> {{ userStore.user.gender }}</p>
      </section>
      <section class="info-section">
        <h3>Professional Information</h3>
        <p><strong>Cohort:</strong> {{ userStore.user.cohort }}</p>

        <p><strong>Specialization:</strong> {{ userStore.user.specialization }}</p>
        <p><strong>Assigned Students Doctors:</strong> {{ userStore.user.patients?.length || 0 }}</p>
      </section>
    </div>
    <div class="info-container">
      <section class="info-section">
        <h3>Ratings & Reviews</h3>
        <p><strong>Average Rating:</strong> {{ getAverageRating(userStore.user.ratings) }}</p>
        <div v-html="getStarIcons(userStore.user.ratings)"></div>
        <pre>User: {{ JSON.stringify(userStore.user, null, 4) }}</pre>
        <!-- <ul> -->
        <!-- <li v-for="(review, i) in userStore.user.reviews || []" :key="i"> -->
        <!-- <strong>{{ review.reviewer }}:</strong> {{ userStore.review.comment }} ({{ userStore.review.rating }}/5) -->
        <!-- </li> -->
        <!-- </ul> -->
      </section>
    </div>
    <section class="info-section">
      <h3>Professional Information</h3>
      <p><strong>Cohort:</strong> {{ userStore.user.cohort }}</p>
      <p><strong>Specialization:</strong> {{ userStore.user.specialization }}</p>
      <p><strong>Assigned Students Doctors:</strong> {{ userStore.user.patients?.length || 0 }}</p>
    </section>

    <section class="info-section">
      <h3>Apppointments</h3>
      <div>{{ JSON.stringify(encounters,undefined,4) }}</div>
      <!-- <p><em> {{ userStore.user.appointments.length ? 0 : 'No Appointments found' || userStore.user.appointments.length}}</em></p> -->
      <!-- <button v-if="userStore.user.appointments.length != 0"> See all appointments</button> -->
      <button @click="createAppointment">Make a new appointment</button>
      <div v-if="setAppointment == true">
        <h4>Appointment Details</h4>
        <label for="name">Name:</label>
        <input type="text" v-model="visitName">
        <label for="name">Visit Type:</label>
        <input type="text" v-model="visitType">
        <label for="name">Visit Date:</label>
        <input type="date" v-model="visitDate">
        <label for="name">Reason:</label>
        <input type="text" v-model="visitReason">
        <label for="name">Who is the appointment with:</label>
        <input type="text" v-model="whoWith">
        <button @click="submitCreateAppointment">Save</button>
      </div>
    </section>


  </div>
</template>

<style scoped>
h2 {
  color: #30876c;
}

.info-container {
  display: flex;
  flex-direction: row;
  gap: 40px;
}

.preceptor-view {
  padding: 20px;
  background-color: #f7f7f7;
}

.info-section {
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  max-width: 500px;
}

.info-section h3 {
  margin-bottom: 10px;
  color: #30876c;
}
</style>
