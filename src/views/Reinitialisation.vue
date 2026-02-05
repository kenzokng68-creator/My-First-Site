<script setup>
import { ref } from 'vue';
const userNumber= ref();
const UserEmail= ref('')
const Stocker = ref([])
function submitForm(){
const VerifUser = {
    Email : UserEmail.value,
    Fix : userNumber.value,
}
Stocker.value.push(VerifUser)
userNumber.value = "";
UserEmail.value = "";
}
</script>

<template>
  <form @submit.prevent="submitForm" class="form">
    <div class="labelGroup">
      <input type="email" placeholder=" " v-model="UserEmail" />
      <label for="">Adresse e-mail</label>
    </div>
    <div class="labelGroup">
        <input type="tel" placeholder=" " v-model="userNumber">
        <label for="">Numero de telephone</label>
    </div>
    <button>Envoyer</button>
  </form>
</template>

<style scoped>
.labelGroup {
  position : relative;
  margin-top: 20px;
}
.form{
    display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 40px;
  width: 350px;
  margin: 50px auto;
border-radius: 15px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur (10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
  padding: 10px 0;
  color: white;
  outline: none;
}
button {
  margin-top: 20px;
  padding: 12px;
  background: rgba(102, 187, 106, 0.3); /* Vert transparent */
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: rgba(102, 187, 106, 0.6);
  box-shadow: 0 0 15px rgba(102, 187, 106, 0.4);
}
/* Floating Label */
/* phase 1 : le label doit etre pose sur l'input */
label {
    position: absolute;
    top: 10px;
    left: 0;
    transition: all 0.3s ease;
    pointer-events: none;
}
/* phase 2 : l'elevation de label au clic */
input:focus ~ label,
input:not(:placeholder-shown) ~ label {
    top: -20px; /* le label monte au-dessus de la ligne */
    font-size: 12px; /* Il devient plus petit pour laisser la place */
    color:  #66bb6a;
}
/* phase 3 : je te donne vie my guy*/
input:focus {
  border-bottom: 2px solid #66bb6a;
}
/* Pourquoi ajouter :not(:placeholder-shown) ?
Si tu apprends le :focus, tu dois apprendre son jumeau.

Le problème : Si tu enlèves ton curseur de l'input après avoir écrit, le label va redescendre et s'écraser sur ton texte.

La solution : On ajoute une règle qui dit : "Si l'input n'est PAS vide (not :placeholder-shown), garde le label en haut". */
</style>
