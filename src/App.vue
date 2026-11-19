<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import CategoryList from './components/CategoryList.vue'
import ShopSection from './components/ShopSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <CategoryList />
    <ShopSection />
  </main>
  <SiteFooter />
</template>
