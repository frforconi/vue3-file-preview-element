import { createApp } from 'vue'
import App from './App.vue'
import './styles.css'

// Register the web component BEFORE Vue's mount
import 'file-preview-element'

createApp(App).mount('#app')
