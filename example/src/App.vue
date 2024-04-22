<script setup>
import { ref, computed, provide, watch } from "vue"
import WebCompressor from "web-compressor";
import AboutView from "./views/AboutView.vue"
import HomeView from "./views/HomeView.vue"
import NotFoundView from "./views/NotFoundView.vue"
import PlanView from "./views/PlanView.vue"

const routes = {
  "/": HomeView,
  "/about": AboutView,
  "/plan": PlanView,
}

const currentPath = ref("/")
provide("currentPath", currentPath)

const currentView = computed(() => {
  return routes[currentPath.value] || NotFoundView
})

watch(currentPath, async (newPath, oldPath) => {
  if (newPath !== '/plan') {
    history.pushState(null, null, newPath);
  }
})

const planData = ["", "", ""]
provide("planData", planData)

function setPlanData(name, plan, query) {
  const { compress } = new WebCompressor('gzip');
  const jsonPlan = JSON.stringify({ src: JSON.parse(plan), query });
  compress(jsonPlan).then((arrayBuffer) => {
    const urlSafe = ('' + arrayBuffer).replace(/\+/g, '-').replace(/\//g, '_');

    planData[0] = plan;
    planData[1] = query;
    currentPath.value = '/plan';
    history.pushState(null, null, 'plan?p=' + urlSafe);
  });
}
provide("setPlanData", setPlanData)
window.setPlanData = setPlanData
</script>

<template>
  <component :is="currentView" />
</template>
