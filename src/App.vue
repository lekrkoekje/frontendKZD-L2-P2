<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import CategoryList from './components/CategoryList.vue'
import AnimalList from './components/AnimalList.vue'
import ShopSection from './components/ShopSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <CategoryList />
    <AnimalList />
    <ShopSection />
  </main>
  <SiteFooter />
</template>
