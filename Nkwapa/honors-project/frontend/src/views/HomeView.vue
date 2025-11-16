<script setup lang="ts">
import FooterView from '@/components/FooterView.vue';

</script>

<!-- <template>
    <nav class="nav_container">
        <button>
            <RouterLink to="/signin">Sign In</RouterLink>
        </button>
        <button>
            <RouterLink to="/joinus">Join Us</RouterLink>
        </button>
    </nav>
 
    <main class="home_main">
        <h1>Home</h1><br>

        <p>Welcome to our Home Page!</p>
    </main>
</template>

<style scoped>

:deep(a) {
    text-decoration: none;
    color: var(--gray-light);
}

</style> -->


<template>
    <div class="home-container">

        <!-- Navigation -->
        <nav class="nav-container">
            <button class="nav-btn">
                <RouterLink to="/signin">Sign In</RouterLink>
            </button>
            <button class="nav-btn">
                <RouterLink to="/joinus">Join Us</RouterLink>
            </button>
        </nav>

        <!-- Main Content -->
        <main class="home-main">
            <h1>Welcome to Our Platform</h1>
            <p>Discover, connect, and explore.</p>
        </main>

        <!-- Logo Section -->
        <div class="logo-section">
            <!-- Replace the src below with your actual logo path -->
            <img src="../../public/Nkwapa Watch (3).png" alt="App Logo" class="logo" />
        </div>
    </div>
    <FooterView />
</template>

<style scoped>
.home-container {
    background-color: #f7f7f7;
    color: #333;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    font-family: "Poppins", sans-serif;
    padding: 2rem;
}

/* Logo Section */
.logo-section {
    margin-bottom: 1rem;
}

.logo {
    margin-top: 40px;
    width: 400px;
    height: auto;
    border: solid 2px #4b1b77;
    border-radius: 10px;
}

/* Navigation Bar */
.nav-container {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
}

.nav-btn {
    background-color: #30876c;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.7rem 1.4rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.nav-btn:hover {
    background-color: #256e58;
}

:deep(a) {
    text-decoration: none;
    color: inherit;
}

/* Main Section */
.home-main {
    text-align: center;
    max-width: 600px;
}

.home-main h1 {
    font-size: 2rem;
    color: #30876c;
    margin-bottom: 0.5rem;
}

.home-main p {
    color: #555;
    font-size: 1.1rem;
}
</style>
