<template>
  <div class="doctor-view">
    <h2>Doctor Profile</h2>

    <section class="info-section">
      <h3>Personal Information</h3>
      <p><strong>Name:</strong> {{ fullName }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Phone:</strong> {{ user.phone }}</p>
      <p><strong>Gender:</strong> {{ user.gender }}</p>
    </section>

    <section class="info-section"> 
      <h3>Professional Information</h3>
      <p><strong>Cohort:</strong> {{ user.cohort }}</p>
      <p><strong>Specialization:</strong> {{ user.specialization }}</p>
      <p><strong>Patients:</strong> {{ user.patients?.length || 0 }}</p>
    </section>

    <section class="info-section">
      <h3>Ratings & Reviews</h3>
      <p><strong>Average Rating:</strong> {{ averageRating }}</p>
      <ul>
        <li v-for="(review, i) in user.reviews || []" :key="i">
          <strong>{{ review.reviewer }}:</strong> {{ review.comment }} ({{ review.rating }}/5)
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { useUserStore } from "@/stores/counter";
import { computed } from "vue";

const userStore = useUserStore();
const user = computed(() => userStore.user || {});

const fullName = computed(() =>
  [user.value.firstname, user.value.middlename, user.value.lastname]
    .filter(Boolean)
    .join(" ")
);

const averageRating = computed(() => {
  const ratings = user.value.ratings || [];
  if (!ratings.length) return "No ratings yet";
  const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
  return avg.toFixed(1);
});
</script>

<style scoped>
h2{
    color: #30876c;
}

.doctor-view {
  padding: 20px;
  background-color: #fff;
}

.info-section {
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
}

.info-section h3 {
  margin-bottom: 10px;
  color: #30876c;
}
</style>
