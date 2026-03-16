import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faFlask,
  faClipboardList,
  faUser,
  faFileAlt,
  faChartBar,
  faSearch,
  faCog,
} from '@fortawesome/free-solid-svg-icons'

import App from './App.vue'
import router from './router'
import './style.css'

// FontAwesome icons
library.add(faFlask, faClipboardList, faUser, faFileAlt, faChartBar, faSearch, faCog)

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')
