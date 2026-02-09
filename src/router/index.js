import { createRouter, createWebHistory } from "vue-router";
import connection from "@/views/Home.vue";
import Creationcompt from "@/views/Creationcompt.vue";
import Home from "@/views/Acceuil.vue";
import Reinitialisation from "@/views/Reinitialisation.vue";
import NotFound from "@/views/NotFound.vue";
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
  },
  // 2. AJOUTE LA ROUTE 404 ICI (TOUJOURS EN DERNIER)
  {
    // Cette syntaxe capture absolument tout ce qui n'a pas été trouvé au-dessus
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: { title: 'Tu es perdu !' } // Optionnel : pour changer le titre de l'onglet
  }
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});
export default router