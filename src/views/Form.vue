<script setup>
import { ref, computed, onMounted} from "vue";
import { useRouter } from "vue-router";
import bcryptjs from "bcryptjs" // 1. Import de la bibliothèque
const router = useRouter();

const UserEmail = ref("");
const UserPassword = ref("");
const attemps = ref(3);
const errorMessage = ref(""); // <-- Nouvelle variable pour l'affichage
const UserList = ref([
      {
        Name: "KenzoKing32",
        Email: "kenzokng68@gmail.com",
        Password: "Yoikitenkai", 
      },
    ]);
onMounted(() => {
  const storedUsers = localStorage.getItem("user_data");
  console.log(storedUsers);

  if (storedUsers) {
    UserList.value = JSON.parse(storedUsers);
    console.log(UserList.value);  
  } else {
    localStorage.setItem("user_data", JSON.stringify(UserList.value))
  }
});

function LoginUsers() {
  errorMessage.value = "";

  // 3. On cherche d'abord l'utilisateur par son Email
  const existingUser = UserList.value.find((u) => u.Email === UserEmail.value);

  // 4. On vérifie si l'utilisateur existe ET si le mot de passe correspond (via bcrypt)
  const isPasswordCorrect = existingUser 
    ? bcryptjs.compare(UserPassword.value, existingUser.Password) 
    : false;

  if (existingUser && isPasswordCorrect) {
    attemps.value = 3;
    router.push({
      path: "/accueil",
      query: { name: existingUser.Name },
    });
  } else {
    attemps.value--;
    if (attemps.value > 0) {
      errorMessage.value = `Identifiants incorrects. Il vous reste ${attemps.value} essais.`;
    } else {
      errorMessage.value = "Accès bloqué. Trop de tentatives.";
    }
  }
}

const isFormValid = computed(() => {
  // Ajusté à 11 pour que "Yoikitenkai!" fonctionne
  return UserEmail.value.trim() && UserPassword.value.length >= 11;
});
</script>

<template>
  <div class="form-container">
    <form @submit.prevent="LoginUsers" class="glass-form" :class="{ 'shake': errorMessage }">
      <h2>Connexion</h2>

      <div class="input-group">
        <input v-model="UserEmail" type="email" placeholder=" " id="email" />
        <label for="email">Adresse e-mail</label>
      </div>

      <div class="input-group">
        <input v-model="UserPassword" type="password" placeholder=" " id="pass" />
        <label for="pass">Mot de passe</label>
      </div>

      <transition name="slide">
        <div v-if="errorMessage" class="error-bubble">
          {{ errorMessage }}
        </div>
      </transition>

      <button :disabled="!isFormValid || attemps <= 0" class="login-btn">
        Se connecter
      </button>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  display: flex;
  justify-content: center;
  width: 100%;
  padding-top: 40px;
}

.glass-form {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  text-align: center;
}

h2 {
  color: white;
  margin-bottom: 30px;
  font-weight: 300;
  letter-spacing: 2px;
}

.input-group {
  position: relative;
  margin-bottom: 30px;
}

/* L'input invisible/chic */
.input-group input {
  width: 100%;
  padding: 10px 0;
  font-size: 16px;
  color: white;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.5);
  outline: none;
  transition: 0.3s;
}

/* Le Label qui fait tout le boulot */
.input-group label {
  position: absolute;
  top: 10px;
  left: 0;
  color: rgba(255, 255, 255, 0.6);
  pointer-events: none;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* LA MAGIE ICI : Focus et texte présent */
.input-group input:focus~label,
.input-group input:not(:placeholder-shown)~label {
  top: -18px;
  font-size: 12px;
  color: #1877f2;
  /* Bleu pour le focus */
  letter-spacing: 1px;
}

.input-group input:focus {
  border-bottom: 2px solid #1877f2;
}

.login-btn {
  width: 100%;
  height: 50px;
  background: #1877f2;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 10px;
}

.login-btn:disabled {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.3);
  cursor: not-allowed;
}

.login-btn:hover:not(:disabled) {
  background: #166fe5;
  box-shadow: 0 0 15px rgba(24, 119, 242, 0.5);
}

/* La bulle d'erreur Glassmorphism rouge */
.error-bubble {
  background: rgba(255, 77, 77, 0.15);
  border: 1px solid rgba(255, 77, 77, 0.3);
  color: #ff9999;
  padding: 10px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 14px;
  backdrop-filter: blur(5px);
}

/* Animation de glisse pour le message */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* L'effet de secousse (Shake) pour le formulaire */
.shake {
  animation: shake-anim 0.4s cubic-bezier(.36, .07, .19, .97) both;
}

@keyframes shake-anim {

  10%,
  90% {
    transform: translate3d(-1px, 0, 0);
  }

  20%,
  80% {
    transform: translate3d(2px, 0, 0);
  }

  30%,
  50%,
  70% {
    transform: translate3d(-4px, 0, 0);
  }

  40%,
  60% {
    transform: translate3d(4px, 0, 0);
  }
}
</style>