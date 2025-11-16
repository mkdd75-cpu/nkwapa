import { ref, toRaw, watch } from 'vue'
import { defineStore } from 'pinia'
import router from '@/router';

export const useUserStore = defineStore("User", () => {
  const user = ref()
  const role = ref(localStorage.getItem("role") || 'patient');
   const isAuthenticated = ref(false)

  try{
    user.value = JSON.parse(localStorage.getItem("user"));
  }
  catch(e){}
 

function setUser(userData) {
    user.value = userData
    role.value = userData.role || 'patient'
    isAuthenticated.value = true

    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("role", role.value)
  }

  function logout() {
    user.value = null
    role.value = 'patient'
    isAuthenticated.value = false
    localStorage.removeItem("user")
    localStorage.removeItem("role")
    router.push({name:"signin"});
    console.log("logged out successfully")
  }
  watch(role, (v) => {
    localStorage.setItem("role", v)
  })

  return { user, role , isAuthenticated, setUser, logout,   };
})

window.USER = function(){
  return toRaw(useUserStore().user);
}