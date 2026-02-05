import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// import './style.css'  <-- Supprime ou commente cette ligne !

const app = createApp(App)

app.use(router)

app.mount('#app')