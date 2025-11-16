
<script setup>

</script>

<template>
  <footer class="footer">
    <div class="footer-left">
      <img src="../../public/Nkwapa Watch (3).png" alt="Nkwapa Health Logo" class="footer-logo" />
      <span class="footer-title">Nkwapa Health</span>
    </div>

    <div class="footer-links">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Use</a> 
      <a href="#">Contact Us</a>
    </div>

    <div class="footer-right">
      <p>© 2025 Nkwapa Health. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #f7f7f7;
  border-top: 1px solid #ddd;
  padding: 15px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color:#30786c;
  position: sticky;
  bottom: 0;
  z-index: 50;
  height: 7vh;
  width: 100vw;
  border-top: solid 3px #30786c;
  box-sizing: border-box;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-logo {
  width: 40px;
  height: 40px;
  border-radius: 10%;
  border: solid 1px #4b1b77;
}

.footer-title {
  font-weight: 800;
  color: #30786c;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  text-decoration: none;
  color: #30786c;
  transition: color 0.3s ease;
}

.footer-links a:hover {
    text-decoration: underline;  
}

.footer-right {
  color: #888;
}
</style>
