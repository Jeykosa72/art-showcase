import { createApp } from 'vue';
import App from './App.vue';

// Import self-hosted fonts
import '@fontsource/space-grotesk/700.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/noto-sans-jp/900.css';
import '@fontsource/caveat/700.css';

import './assets/styles/main.css';

// Import GSAP plugins
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Import Sakuga-VFX components
import './vendor/sakuga/core.js';
import './vendor/sakuga/button/button.js';
import './vendor/sakuga/tabs/tabs.js';
import './vendor/sakuga/progress/progress.js';
import './vendor/sakuga/rating/rating.js';
import './vendor/sakuga/toast/toast.js';

const app = createApp(App);
app.mount('#app');
