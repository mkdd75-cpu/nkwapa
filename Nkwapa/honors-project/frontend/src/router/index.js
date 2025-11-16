import MainFeed from '@/components/MainFeed.vue'
import ChatView from '@/views/ChatView.vue'
import HomeView from '@/views/HomeView.vue'
import JoinUs from '@/views/JoinUs.vue'
import MainView from '@/views/MainView.vue'
import ProfileView from '@/views/ProfileView.vue'
import SearchView from '@/views/SearchView.vue'
import SignIn from '@/views/SignIn.vue'
import MessageList from '@/views/MessageList.vue'
import EditView from '@/views/EditView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { authRequired: false }
    },
    {
      path: '/signin',
      name: 'signin',
      component: SignIn,
      meta: { authRequired: false }
    },
    {
      path: '/main',
      component: MainView,
      meta: { authRequired: true },
      children: [
        {
          path: '',
          name: 'main',
          components: {
            focus: MainFeed,
          },
          meta: { authRequired: true }
        },
        {
          path: '/profile',
          name: 'profile',
          components: {
            focus: ProfileView,
          },
          meta: { authRequired: true }
        },
        {
          path: '/message/:user_id',
          name: 'message',
          components: {
            focus: ChatView,
          },
          meta: { authRequired: true }
        },
        {
          path: '/mymessages/:user_id',
          name: 'mymessages',
          components: {
            focus: MessageList,
          },
          meta: { authRequired: true }
        },
        {
          path: '/update-user/:user_id',
          name: 'updateuser',
          components: {
            focus: EditView,
          },
          meta: { authRequired: true }
        },
        {
          path: '/search',
          name: 'search',
          components: {
            focus: SearchView,
          },
          props: true,
          meta: { authRequired: true }
        }
      ]
    },
    {
      path: '/joinus',
      name: 'joinus',
      component: JoinUs,
      meta: { authRequired: false }
    }
  ],
})

export default router
