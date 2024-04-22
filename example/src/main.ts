import { createApp, h } from "vue"
import WebCompressor from "web-compressor";
import "bootstrap"
import "bootstrap/dist/css/bootstrap.css"

import App from "./App.vue"

createApp({
  created() {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    if (window.location.pathname === '/plan' && urlParams.get('p')) {
      const decodedUrlSafe = urlParams.get('p').replace(/-/g, '+').replace(/_/g, '/');
      const { decompress } = new WebCompressor('gzip');
      decompress(decodedUrlSafe).then((urlPlan) => {
        const { src, query } = JSON.parse(urlPlan);
        setPlanData('', JSON.stringify(src), query);
      });
    }
  },
  render: () => h(App),
}).mount("#app")

declare global {
  interface Window {
    setPlanData: () => void
  }
}
