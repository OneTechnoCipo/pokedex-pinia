import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // Esto busca el index.ts que acabamos de corregir
import './assets/main.css' // ¡Esta línea es la que conecta el diseño!
const app = createApp(App)

app.use(createPinia())
app.use(router) // Aquí es donde registras el router en tu app

app.mount('#app')
