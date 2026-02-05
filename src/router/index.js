import { createRouter, createWebHistory } from "vue-router";
import connection from "@/views/Home.vue";
import Creationcompt from "@/views/Creationcompt.vue";
import Home from "@/views/Acceuil.vue";
import Reinitialisation from "@/views/Reinitialisation.vue";
const routes = [
  {
    path: '/',
    component: connection
  },
  {
    path: '/accueil',
    component: Home
  },
  {
    path: '/rinit',
    component: Reinitialisation
  },
  {
    path: '/creation',
    component: Creationcompt
  }
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});
export default router