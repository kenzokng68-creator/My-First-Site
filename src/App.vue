<script setup>


</script>


<template>
  <nav class="nav">
    <router-link to="/">Connection</router-link>
    <router-link to="/accueil">Home</router-link> 
    <router-link to="/creation">Creation de compte</router-link>
  </nav>

  <router-view/>
</template>

<style>
/* IMPORTANT : Supprime le "scoped" pour que ça s'applique à TOUTE la page */

:root, html, body {
  margin: 0 !important;
  padding: 0 !important;
  height: 100% !important;
  width: 100% !important;
}

body {
  /* On force l'image sur le body pour qu'elle soit sous TOUT le site */
   /* Ton fond dégradé */
  background: linear-gradient(55deg, #0a3d20, #2e7d32, #66bb6a);
  background-image:
    radial-gradient(
      circle at 20% 30%,
      rgba(255, 255, 255, 0.15) 0%,
      transparent 50%
    ),
    linear-gradient(55deg, #0a3d20, #2e7d32, #66bb6a);
  background-size: cover !important;
  background-position: center center !important;
  background-repeat: no-repeat !important;
  background-attachment: fixed !important; /* L'image reste fixe si tu scrolles */
  
  /* Sécurité si l'image ne charge pas */
}

/* Style de ta barre de navigation */
.nav {
  display: flex;
  justify-content: space-around;
  padding: 15px 0;
  background: linear-gradient(55deg, #0a3d20, #2e7d32, #66bb6a);
  position: sticky; /* Reste en haut au scroll */
  top: 0;
  z-index: 1000;
}

.nav a {
  text-decoration: none;
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.nav a.router-link-active {
  border-bottom: 3px solid white; /* Souligne la page où l'on se trouve */
}
</style>