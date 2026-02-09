<script setup>


</script>


<<template>
  <div class="not-found-container">
    <div class="content-wrapper">
     <img 
  src="/Gemini_Generated_Image_jj0vvajj0vvajj0v.png" 
  alt="Tu t'es perdu Yanvitche" 
  class="floating-img"
/>
      
      <div class="text-section">
        <h1 class="error-code">404</h1>
        <h2 class="main-msg">TU T'ES PERDU YANVITCHE CODEUR 😂</h2>
        <p class="sub-msg">Même le meilleur débuggeur ne peut pas trouver ce que tu cherches ici.</p>
        
        <router-link to="/" class="btn-home">
          RETOURNER AU CODE SOURCE
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Conteneur principal plein écran */
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #0b0e14; /* Fond sombre pour matcher le style de l'image */
  color: #e0e0e0;
  font-family: 'Inter', sans-serif;
  padding: 2rem;
}

.content-wrapper {
  max-width: 600px;
  text-align: center;
}

/* Image avec animation de flottement */
.floating-img {
  width: 100%;
  max-width: 450px;
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  animation: float 4s ease-in-out infinite;
}

/* Animation CSS */
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

.error-code {
  font-size: 5rem;
  font-weight: 900;
  margin-top: 2rem;
  background: linear-gradient(to right, #42b883, #35495e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.main-msg {
  font-size: 1.5rem;
  margin: 1rem 0;
  color: #fff;
}

.sub-msg {
  opacity: 0.7;
  margin-bottom: 2rem;
}

/* Bouton stylé */
.btn-home {
  padding: 1rem 2rem;
  background-color: #42b883;
  color: #fff;
  text-decoration: none;
  border-radius: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-home:hover {
  background-color: #33a06f;
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(66, 184, 131, 0.4);
}
</style>