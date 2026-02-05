<script setup>
import Form from "./Form.vue";
</script>
<template>
  <div class="home-container">
    <h2>Remus Vanger's Game</h2>
    
    <Form />

    <p class="separator">ou</p>

    <div class="btnHome">
      <router-link to="/creation" class="main-btn">Créer un compte</router-link>
      
      <p>
        <router-link to="/rinit" class="forgot-link">Mot de passe oublié ?</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  color: white; /* Force le texte en blanc pour contrer le fond image */
  padding-bottom: 50px;
}

h2 {
  text-align: center;
  font-size: 45px;
  margin-top: 50px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5); /* Optionnel: aide à lire sur l'image */
}

.separator {
  text-align: center;
  margin: 15px 0;
  font-weight: bold;
}

.btnHome {
  display: flex;
  flex-direction: column;
  max-width: 400px;
  margin: 0 auto; 
  padding: 0 20px;
  align-items: center;
}

/* On transforme le lien en bouton visuel */
.main-btn {
  display: block;
  width: 100%;
  text-align: center;
  padding: 12px;
  background-color: #42b72a; 
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: bold;
  font-size: 17px;
  transition: background 0.3s;
}

.main-btn:hover {
  background-color: #36a420;
}

.forgot-link {
  color: #66bb6a; /* On reste dans ton thème vert pour la cohérence */
  text-decoration: none;
  font-size: 14px;
  margin-top: 10px;
  display: inline-block;
}

.forgot-link:hover {
  text-decoration: underline;
}
</style>