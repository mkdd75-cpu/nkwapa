<script setup>
import { useUserStore } from '@/stores/counter';
import DoctorView from '@/views/DoctorView.vue';
import PatientView from '@/views/PatientView.vue';
import PreceptorView from '@/views/PreceptorView.vue';
const userStore = useUserStore();
</script>

<template>
    <PatientView v-if="userStore.user?.role === 'patient'" />
    <DoctorView v-if="userStore.user?.role === 'doctor'" />
    <PreceptorView v-if="userStore.user?.role === 'preceptor'" />
</template> 