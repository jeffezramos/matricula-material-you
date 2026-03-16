import { createApp } from 'vue'
import App from './App.vue'

// Vuetify e Material 3 Oficial
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'
import { md3 } from 'vuetify/blueprints'

const vuetify = createVuetify({
  blueprint: md3,
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#6750A4',
          'on-primary': '#FFFFFF',
          background: '#F3EDF7',
          surface: '#FEF7FF',
          'surface-variant': '#E7E0EC',
          error: '#B3261E',
        }
      }
    }
  },
})

createApp(App).use(vuetify).mount('#app')