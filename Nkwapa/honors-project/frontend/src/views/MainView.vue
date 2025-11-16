<script setup>
import FooterView from '@/components/FooterView.vue';
import HeaderView from '@/components/HeaderView.vue';
import RightFeed from '@/components/RightFeed.vue';
import SideBar from '@/components/SideBar.vue';
import PatientView from "@/views/PatientView.vue";
import DoctorView from "@/views/DoctorView.vue";
import PreceptorView from "@/views/PreceptorView.vue";
import { useUserStore } from '@/stores/counter';

const userStore = useUserStore();

</script>
 
<template>
    <!-- <div>
        {{ userStore }}
    </div> -->
    <nav style="width: 100%; position:sticky; top: 0;">
        <HeaderView />
    </nav>
    <div class="main-container">
        <SideBar />

        <div class="main-feed">
            <RouterView name="focus"></RouterView>
        </div>

        <RightFeed />
    </div>
    <FooterView />
</template>

<style scoped>
.main-container {
    overflow: hidden;
    /* padding: 60px 0px; */
    height: 70vh;
    display: grid;
    grid-template-columns: 1fr 4fr 2fr;
    background-color: transparent;
    height: 83vh;
}

.main-feed{
    overflow: scroll;
}

.main-container>*:not(:last-child) {
    border-right: solid 3px #30786c;
}

.main-feed>div>h2 {
    color: #30786c;
}
</style>