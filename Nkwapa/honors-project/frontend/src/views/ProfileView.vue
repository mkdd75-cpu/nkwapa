<!-- <script setup>
import { useUserStore } from '@/stores/counter';
import { computed, ref } from 'vue';


const userStore = useUserStore();
const editing = ref(false);

const canEdit = computed(()=>{
    return userStore.user.role != "patient";
})
function canEdit2 () {
    editing.value = !editing.value;
    //  if (editable) {
    //     return editable = false; 
    // }
    // return editable = true;
}

</script>

<template>
    <div class="profile-header">
        <h2>Patient Profile</h2>
        <button @click="canEdit2" class="material-symbols-outlined">Edit</button>
    </div>

    <input v-if="canEdit" type="text" name="" id="" :value="userStore.user.email">
    <div v-else>{{ userStore.user.email }}</div>
    <section class="info-section">
      <h3>Personal Information</h3>

      <input v-if="editing" type="text" name="" id="" :value="userStore.user.firstname">
      <p v-else><strong>Name:</strong> {{ userStore.user.firstname }}</p>

      <input v-if="editing" type="text" name="" id="" :value="userStore.user.lastname">
      <p v-else><strong>Name:</strong> {{ userStore.user.lastname }}</p>
      
      <input v-if="editing" type="email" name="" id="" :value="userStore.user.email">
      <p v-else><strong>Email:</strong> {{ userStore.user.email }}</p>
      <!-- <p><strong>Email:</strong> {{ user.email }}</p> -->
      <!-- <p><strong>Phone:</strong> {{ user.phone }}</p> -->
      <!-- <p><strong>Date of Birth:</strong> {{ formatDate(user.dob) }}</p> -->
      <!-- <p><strong>Gender:</strong> {{ user.gender }}</p> -->
      <!-- <p><strong>Address:</strong> {{ user.address?.street }}, {{ user.address?.city }}, {{ user.address?.stateOrRegion }}</p> --
    </section>

    <!-- <section class="info-section"> -->
      <!-- <h3>Emergency Contact</h3> -->
      <!-- <p><strong>Name:</strong> {{ user.emergencyContact?.name }}</p> -->
      <!-- <p><strong>Email:</strong> {{ user.emergencyContact?.email }}</p> -->
      <!-- <p><strong>Phone:</strong> {{ user.emergencyContact?.phone }}</p> --
    <!-- </section> --

    <input v-if="canEdit" type="text" name="" id="" :value="userStore.user.email">
    <div v-else>{{ userStore.user.email }}</div>

</template> -->
<!-- <script setup>
import { useUserStore } from '@/stores/counter';
import { ref, watch } from 'vue';

const userStore = useUserStore();
const editing = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

// Clone user data safely (deep copy)
const user = ref(JSON.parse(JSON.stringify(userStore.user || {})));

// Keep user copy updated if store changes (optional)
watch(
  () => userStore.user,
  (newVal) => {
    user.value = JSON.parse(JSON.stringify(newVal || {}));
  },
  { deep: true }
);

function toggleEdit() {
  editing.value = !editing.value;
  successMessage.value = "";
  errorMessage.value = "";
}

async function saveChanges() {
  if (!user.value._id) {
    errorMessage.value = "User ID missing. Cannot update profile.";
    return;
  }

  try {
    // Clean up user object for PATCH (avoid reactive proxies)
    const updatedUser = JSON.parse(JSON.stringify(user.value));

    const res = await fetch(`http://localhost:3000/users/${updatedUser._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    });

    if (!res.ok) {
      throw new Error(`Failed to update user: ${res.statusText}`);
    }

    const savedData = await res.json();

    // Update store and UI
    userStore.user = { ...savedData };
    user.value = { ...savedData };
    editing.value = false;
    successMessage.value = "Profile updated successfully!";
    errorMessage.value = "";
  } catch (err) {
    console.error("Error updating user:", err);
    errorMessage.value = "Failed to save changes. Please try again.";
  }
}
</script>

<template>
  <div class="profile-wrapper">
    <div class="profile-container">
      <header class="profile-header">
        <h2>User Profile</h2>
        <button
          @click="toggleEdit"
          class="edit-btn material-symbols-outlined"
          :title="editing ? 'Cancel editing' : 'Edit profile'"
        >
          {{ editing ? 'close' : 'edit' }}
        </button>
      </header>

      <section class="info-section">
        <h3>Personal Information</h3>

        <div class="field">
          <label>First Name:</label>
          <input v-if="editing" v-model="user.firstname" type="text" />
          <p v-else>{{ user.firstname || '—' }}</p>
        </div>

        <div class="field">
          <label>Middle Name:</label>
          <input v-if="editing" v-model="user.middlename" type="text" />
          <p v-else>{{ user.middlename || '—' }}</p>
        </div>

        <div class="field">
          <label>Last Name:</label>
          <input v-if="editing" v-model="user.lastname" type="text" />
          <p v-else>{{ user.lastname || '—' }}</p>
        </div>

        <div class="field">
          <label>Email:</label>
          <input v-if="editing" v-model="user.email" type="email" />
          <p v-else>{{ user.email || '—' }}</p>
        </div>

        <div class="field">
          <label>Phone:</label>
          <input v-if="editing" v-model="user.phone" type="tel" />
          <p v-else>{{ user.phone || '—' }}</p>
        </div>

        <div class="field">
          <label>Date of Birth:</label>
          <input v-if="editing" v-model="user.dob" type="date" />
          <p v-else>{{ user.dob || '—' }}</p>
        </div>

        <div class="field">
          <label>Gender:</label>
          <select v-if="editing" v-model="user.gender">
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <p v-else>{{ user.gender || '—' }}</p>
        </div>

        <div class="field">
          <label>Address:</label>
          <template v-if="editing">
            <input v-model="user.address.street" type="text" placeholder="Street" />
            <input v-model="user.address.city" type="text" placeholder="City" />
            <input v-model="user.address.stateOrRegion" type="text" placeholder="State or Region" />
          </template>
          <p v-else>
            {{ user.address?.street || '—' }}, 
            {{ user.address?.city || '' }} 
            {{ user.address?.stateOrRegion || '' }}
          </p>
        </div>
      </section>

      <section class="info-section">
        <h3>Emergency Contact</h3>
        <div class="field">
          <label>Name:</label>
          <input v-if="editing" v-model="user.emergencyContact.name" type="text" />
          <p v-else>{{ user.emergencyContact?.name || '—' }}</p>
        </div>

        <div class="field">
          <label>Email:</label>
          <input v-if="editing" v-model="user.emergencyContact.email" type="email" />
          <p v-else>{{ user.emergencyContact?.email || '—' }}</p>
        </div>

        <div class="field">
          <label>Phone:</label>
          <input v-if="editing" v-model="user.emergencyContact.phone" type="tel" />
          <p v-else>{{ user.emergencyContact?.phone || '—' }}</p>
        </div>
      </section>

      <div v-if="editing" class="actions">
        <button class="save-btn material-symbols-outlined" @click="saveChanges">Save</button>
      </div>

      <p v-if="successMessage" class="success">{{ successMessage }}</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<style scoped>
.profile-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem 1rem;
  background: #eef2ef;
  box-sizing: border-box;
}

.profile-container {
  width: 100%;
  max-width: 750px;
  background: #ffffff;
  border: 2px solid #30876c;
  border-radius: 18px;
  padding: 2rem;
  color: #2b6452;
  box-shadow: 0 4px 14px rgba(48, 135, 108, 0.15);
}

.profile-header {
  position: sticky;
  top: 0;
  background: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.6rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid #30876c;
  z-index: 10;
}

.edit-btn {
  background-color: #ffffff;
  border: 2px solid #30876c;
  color: #30876c;
  padding: 0.4rem 0.9rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.25s;
}

.edit-btn:hover {
  background-color: #30876c;
  color: #ffffff;
}

.save-btn {
  background-color: #30876c;
  color: #fff;
  padding: 0.8rem 1.6rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.save-btn:hover {
  background-color: #26725a;
}

.success {
  color: #1f8b4c;
  text-align: center;
  font-weight: 600;
  margin-top: 1.2rem;
}

.error {
  color: #d14c4c;
  text-align: center;
  font-weight: 600;
  margin-top: 1.2rem;
}
</style>
 -->

<!-- 
<script setup>
import { useUserStore } from '@/stores/counter';
import { computed, ref } from 'vue';

const userStore = useUserStore();
const editing = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

// Create a local editable copy of the user data
const user = ref(JSON.parse(JSON.stringify(userStore.user || {})));

// const canEdit = computed(() => {
//   return userStore.user.role !== "patient";
// });

function toggleEdit() {
  console.log("Toggling edit mode");
  // if (!canEdit.value) return;
  editing.value = !editing.value;
  successMessage.value = "";
  errorMessage.value = "";
}

async function saveChanges() {
  try {
   // Normally, you'd send a PUT request to the backend
    await fetch(`http://localhost:3000/users/${user.value._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user.value)
    });

    userStore.user = { ...user.value }; // Update store locally
    editing.value = false;
    successMessage.value = "Profile updated successfully!";
  } catch (err) {
    console.error(err);
    errorMessage.value = "Failed to save changes.";
  }
}
</script>

<template>
  <div class="profile-wrapper">
    <div class="profile-container">
      <header class="profile-header">
        <h2>User Profile</h2>
        <button
          @click="toggleEdit"
          class="edit-btn material-symbols-outlined"
          :title="editing ? 'Cancel editing' : 'Edit profile'"
        >
          {{ editing ? 'close' : 'edit' }}
        </button>
      </header>

      <section class="info-section">
        <h3>Personal Information</h3>

        <div class="field">
          <label>First Name:</label>
          <input v-if="editing" v-model="user.firstname" type="text" />
          <p v-else>{{ user.firstname || '—' }}</p>
        </div>

        <div class="field">
          <label>Middle Name:</label>
          <input v-if="editing" v-model="user.middlename" type="text" />
          <p v-else>{{ user.middlename || '—' }}</p>
        </div>

        <div class="field">
          <label>Last Name:</label>
          <input v-if="editing" v-model="user.lastname" type="text" />
          <p v-else>{{ user.lastname || '—' }}</p>
        </div>

        <div class="field">
          <label>Email:</label>
          <input v-if="editing" v-model="user.email" type="email" />
          <p v-else>{{ user.email || '—' }}</p>
        </div>

        <div class="field">
          <label>Phone:</label>
          <input v-if="editing" v-model="user.phone" type="tel" />
          <p v-else>{{ user.phone || '—' }}</p>
        </div>

        <div class="field">
          <label>Date of Birth:</label>
          <input v-if="editing" v-model="user.dob" type="date" />
          <p v-else>{{ user.dob || '—' }}</p>
        </div>

        <div class="field">
          <label>Gender:</label>
          <select v-if="editing" v-model="user.gender">
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <p v-else>{{ user.gender || '—' }}</p>
        </div>

        <div class="field">
          <label>Address:</label>
          <template v-if="editing">
            <input v-model="user.address.street" type="text" placeholder="Street" />
            <input v-model="user.address.city" type="text" placeholder="City" />
            <input v-model="user.address.stateOrRegion" type="text" placeholder="State or Region" />
          </template>
          <p v-else>
            {{ user.address?.street || '—' }}, 
            {{ user.address?.city || '' }} 
            {{ user.address?.stateOrRegion || '' }}
          </p>
        </div>
      </section>

      <section class="info-section">
        <h3>Emergency Contact</h3>
        <div class="field">
          <label>Name:</label>
          <input v-if="editing" v-model="user.emergencyContact.name" type="text" />
          <p v-else>{{ user.emergencyContact?.name || '—' }}</p>
        </div>

        <div class="field">
          <label>Email:</label>
          <input v-if="editing" v-model="user.emergencyContact.email" type="email" />
          <p v-else>{{ user.emergencyContact?.email || '—' }}</p>
        </div>

        <div class="field">
          <label>Phone:</label>
          <input v-if="editing" v-model="user.emergencyContact.phone" type="tel" />
          <p v-else>{{ user.emergencyContact?.phone || '—' }}</p>
        </div>
      </section>

      <div v-if="editing" class="actions">
        <button class="save-btn material-symbols-outlined" @click="saveChanges">Save</button>
      </div>

      <p v-if="successMessage" class="success">{{ successMessage }}</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<style scoped>
.profile-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem 1rem;
  background: #eef2ef;
  /* min-height: 100vh; */
  box-sizing: border-box;
}

.profile-container {
  width: 100%;
  max-width: 750px;
  background: #ffffff;
  border: 2px solid #30876c;
  border-radius: 18px;
  padding: 2rem;
  color: #2b6452;
  box-shadow: 0 4px 14px rgba(48, 135, 108, 0.15);
  overflow-y: auto;
  /* max-height: calc(100vh - 4rem); */
}

.profile-header {
  position: sticky;
  top: 0;
  background: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.6rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid #30876c;
  z-index: 10;
}

.profile-header h2 {
  margin: 0;
  font-size: 1.6rem;
}

.edit-btn {
  background-color: #ffffff;
  border: 2px solid #30876c;
  color: #30876c;
  padding: 0.4rem 0.9rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.25s;
}

.edit-btn:hover {
  background-color: #30876c;
  color: #ffffff;
}

.info-section {
  margin-bottom: 1.6rem;
}

.info-section h3 {
  margin-bottom: 0.7rem;
  color: #30876c;
  border-bottom: 1.5px solid #30876c;
  padding-bottom: 0.3rem;
}

.field {
  margin: 1rem 0;
}

.field label {
  font-weight: 600;
  display: block;
  margin-bottom: 0.35rem;
}

.field input,
.field select {
  width: 100%;
  padding: 0.55rem;
  border: 2px solid #30876c;
  border-radius: 8px;
  background: #f9f9f9;
  color: #30876c;
  font-size: 1rem;
}

.field p {
  margin: 0.25rem 0;
  background: #f2f8f5;
  padding: 0.5rem;
  border-radius: 6px;
}

.actions {
  text-align: center;
  margin-top: 1.6rem;
}

.save-btn {
  background-color: #30876c;
  color: #fff;
  padding: 0.8rem 1.6rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.save-btn:hover {
  background-color: #26725a;
}

.success {
  color: #1f8b4c;
  text-align: center;
  font-weight: 600;
  margin-top: 1.2rem;
}

.error {
  color: #d14c4c;
  text-align: center;
  font-weight: 600;
  margin-top: 1.2rem;
}
</style> -->

<script setup>
import { useUserStore } from '@/stores/counter';
import { ref, watch } from 'vue';

const userStore = useUserStore();
const editing = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

// Clone user data safely (deep copy + safe fallbacks)
const user = ref(
  JSON.parse(
    JSON.stringify(
      userStore.user || {
        address: {},
        emergencyContact: {},
      }
    )
  )
);

// Sync with store changes (optional)
watch(
  () => userStore.user,
  (newVal) => {
    user.value = JSON.parse(
      JSON.stringify(
        newVal || {
          address: {},
          emergencyContact: {},
        }
      )
    );
  },
  { deep: true }
);

function toggleEdit() {
  editing.value = !editing.value;
  successMessage.value = "";
  errorMessage.value = "";
}

// helper to determine which fields to show
function hasEmergencyContactSection() {
  const role = userStore.user?.role?.toLowerCase();
  return role === "patient";
}

function hasAddressSection() {
  const role = userStore.user?.role?.toLowerCase();
  return role === "patient" || role === "preceptor";
}

async function saveChanges() {
  if (!user.value._id) {
    errorMessage.value = "User ID missing. Cannot update profile.";
    return;
  }

  try {
    // Ensure nested fields exist before saving
    user.value.address = user.value.address || {};
    user.value.emergencyContact = user.value.emergencyContact || {};

    const updatedUser = JSON.parse(JSON.stringify(user.value));

    const res = await fetch(`http://localhost:3000/users/${updatedUser._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    });

    if (!res.ok) {
      throw new Error(`Failed to update user: ${res.statusText}`);
    }

    const savedData = await res.json();

    userStore.user = { ...savedData };
    user.value = { ...savedData };
    editing.value = false;
    successMessage.value = "Profile updated successfully!";
    errorMessage.value = "";
  } catch (err) {
    console.error("Error updating user:", err);
    errorMessage.value = "Failed to save changes. Please try again.";
  }
}
</script>

<template>
  <div class="profile-wrapper">
    <div class="profile-container">
      <header class="profile-header">
        <h2>User Profile</h2>
        <div style="display: flex; gap: 10px;">
          <button v-if="editing" class="action-btn material-symbols-outlined" @click="saveChanges">Save</button>
          <button
            @click="toggleEdit"
            class="action-btn material-symbols-outlined"
            :title="editing ? 'Cancel editing' : 'Edit profile'"
          >
            {{ editing ? 'close' : 'edit' }}
          </button>
        </div>
      </header>

      <section class="info-section">
        <h3>Personal Information</h3>

        <div class="field">
          <label>First Name:</label>
          <input v-if="editing" v-model="user.firstname" type="text" />
          <p v-else>{{ user.firstname || '—' }}</p>
        </div>

        <div class="field" v-if="user.middlename !== undefined">
          <label>Middle Name:</label>
          <input v-if="editing" v-model="user.middlename" type="text" />
          <p v-else>{{ user.middlename || '—' }}</p>
        </div>

        <div class="field">
          <label>Last Name:</label>
          <input v-if="editing" v-model="user.lastname" type="text" />
          <p v-else>{{ user.lastname || '—' }}</p>
        </div>

        <div class="field">
          <label>Email:</label>
          <input v-if="editing" v-model="user.email" type="email" />
          <p v-else>{{ user.email || '—' }}</p>
        </div>

        <div class="field" v-if="user.phone !== undefined">
          <label>Phone:</label>
          <input v-if="editing" v-model="user.phone" type="tel" />
          <p v-else>{{ user.phone || '—' }}</p>
        </div>

        <div class="field" v-if="user.dob !== undefined">
          <label>Date of Birth:</label>
          <input v-if="editing" v-model="user.dob" type="date" />
          <p v-else>{{ user.dob || '—' }}</p>
        </div>

        <div class="field" v-if="user.gender !== undefined">
          <label>Gender:</label>
          <select v-if="editing" v-model="user.gender">
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <p v-else>{{ user.gender || '—' }}</p>
        </div>

        <div class="field" v-if="hasAddressSection()">
          <label>Address:</label>
          <template v-if="editing">
            <input v-model="user.address.street" type="text" placeholder="Street" />
            <input v-model="user.address.city" type="text" placeholder="City" />
            <input v-model="user.address.stateOrRegion" type="text" placeholder="State or Region" />
          </template>
          <p v-else>
            {{ user.address?.street || '—' }}, 
            {{ user.address?.city || '' }} 
            {{ user.address?.stateOrRegion || '' }}
          </p>
        </div>
      </section>

      <section v-if="hasEmergencyContactSection()" class="info-section">
        <h3>Emergency Contact</h3>
        <div class="field">
          <label>Name:</label>
          <input v-if="editing" v-model="user.emergencyContact.name" type="text" />
          <p v-else>{{ user.emergencyContact?.name || '—' }}</p>
        </div>

        <div class="field">
          <label>Email:</label>
          <input v-if="editing" v-model="user.emergencyContact.email" type="email" />
          <p v-else>{{ user.emergencyContact?.email || '—' }}</p>
        </div>

        <div class="field">
          <label>Phone:</label>
          <input v-if="editing" v-model="user.emergencyContact.phone" type="tel" />
          <p v-else>{{ user.emergencyContact?.phone || '—' }}</p>
        </div>
      </section>

      <p v-if="successMessage" class="success">{{ successMessage }}</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<style scoped>

.info-section label{
  font-weight: bold;
  margin-right: 10px;
  display: inline-block;
  width: 120px;
}

.info-section input{
  margin: 5px 4px 5px 0px;
}

.info-section p {
  display: inline-block;
  margin: 10px 0px;
}

.profile-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem 1rem;
  background: #eef2ef;
  box-sizing: border-box;
}

.profile-container {
  width: 100%;
  max-width: 750px;
  background: #ffffff;
  /* border: 2px solid #30876c; */
  border-radius: 18px;
  padding: 2rem;
  color: #2b6452;
  box-shadow: 0 4px 14px rgba(48, 135, 108, 0.15);
}

.profile-header {
  position: sticky;
  top: 0;
  background: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.6rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid #30876c;
}

.action-btn {
  background-color: #ffffff;
  border: 2px solid #30876c;
  color: #30876c;
  aspect-ratio: 1;
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.25s;
}

.action-btn:hover {
  background-color: #30876c;
  color: #ffffff;
}

.save-btn {
  background-color: #30876c;
  color: #fff;
  aspect-ratio: 1;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.save-btn:hover {
  background-color: #26725a;
}

.success {
  color: #1f8b4c;
  text-align: center;
  font-weight: 600;
  margin-top: 1.2rem;
}

.error {
  color: #d14c4c;
  text-align: center;
  font-weight: 600;
  margin-top: 1.2rem;
}
</style>
