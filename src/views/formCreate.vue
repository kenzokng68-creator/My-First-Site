<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import bcrypt from "bcryptjs";

const router = useRouter();

// États pour l'inscription uniquement
const UserName = ref('');
const UserEmail = ref('');
const UserPassword = ref('');

// Gestion des erreurs
const errorMsg = ref('');

// Récupération des données locales
const savedData = localStorage.getItem("user_data");
const UserList = ref(savedData ? JSON.parse(savedData) : []);

// Validation du formulaire (Bouton activé si conditions remplies)
const isFormValid = computed(() => {
  return (
    UserEmail.value.trim() !== "" &&
    UserName.value.trim() !== "" &&
    UserPassword.value.length >= 12
  );
});

// --- FONCTION : INSCRIPTION ---
const addUsers = () => {
  errorMsg.value = "";

  // 1. Vérifier si l'email existe déjà
  const emailExists = UserList.value.some(u => u.Email === UserEmail.value);
  if (emailExists) {
    errorMsg.value = "Cet email est déjà enregistré !";
    return;
  }

  try {
    // 2. Sécuriser le mot de passe (Hachage)
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(UserPassword.value, salt);

    // 3. Créer l'objet utilisateur
    const newUser = {
      Name: UserName.value,
      Email: UserEmail.value,
      Password: hashedPassword, 
    };

    // 4. Sauvegarde
    UserList.value.push(newUser);
    localStorage.setItem("user_data", JSON.stringify(UserList.value));

    // 5. Redirection
    router.push({ path: '/accueil', query: { name: newUser.Name } });

  } catch (error) {
    errorMsg.value = "Erreur technique lors de l'inscription.";
    console.error(error);
  }
};
</script>

<template>
  <div class="container">
    <form @submit.prevent="addUsers" class="glass-card" :class="{ 'shake-error': errorMsg }">
      
      <div class="header">
        <h3>Rejoindre l'aventure</h3>
        <p>Créez votre profil en quelques secondes</p>
      </div>

      <div class="input-group">
        <input v-model="UserName" type="text" placeholder=" " required />
        <label>Nom d'utilisateur</label>
      </div>

      <div class="input-group">
        <input v-model="UserEmail" type="email" placeholder=" " required />
        <label>Adresse e-mail</label>
      </div>

      <div class="input-group">
        <input v-model="UserPassword" type="password" placeholder=" " required />
        <label>Mot de passe (12+ car.)</label>
      </div>

      <transition name="fade">
        <div v-if="errorMsg" class="error-text">
          <span class="icon">⚠️</span>
          {{ errorMsg }}
        </div>
      </transition>

      <button :disabled="!isFormValid" class="submit-btn">
        <span>S'inscrire</span>
        <div class="liquid"></div>
      </button>

    </form>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
}

.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
}

.header {
  text-align: center;
  margin-bottom: 30px;
  color: white;
}

.header h3 {
  font-size: 2rem;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

.input-group {
  position: relative;
  margin-bottom: 25px;
}

.input-group input {
  width: 100%;
  padding: 12px 0;
  font-size: 16px;
  color: white;
  background: transparent;
  border: none;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
  outline: none;
  transition: 0.3s;
}

.input-group label {
  position: absolute;
  top: 12px;
  left: 0;
  color: rgba(255, 255, 255, 0.6);
  pointer-events: none;
  transition: 0.3s;
}

.input-group input:focus~label,
.input-group input:not(:placeholder-shown)~label {
  top: -15px;
  font-size: 12px;
  color: #66bb6a;
}

.input-group input:focus {
  border-bottom: 2px solid #66bb6a;
}

.submit-btn {
  position: relative;
  width: 100%;
  height: 55px;
  background: #66bb6a;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  overflow: hidden;
  transition: 0.5s;
  z-index: 1;
}

.submit-btn:disabled {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.3);
  cursor: not-allowed;
}

.submit-btn:hover:not(:disabled) {
  box-shadow: 0 0 20px #66bb6a;
  transform: scale(1.02);
}

.error-text {
  color: #ff4d4d;
  font-size: 14px;
  margin-bottom: 15px;
  text-align: center;
  font-weight: 500;
  background: rgba(255, 77, 77, 0.1);
  padding: 8px;
  border-radius: 8px;
  border: 1px solid rgba(255, 77, 77, 0.2);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>