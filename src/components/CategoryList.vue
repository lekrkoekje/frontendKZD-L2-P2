<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Category } from '@/types/category'

const categories = ref<Category[]>([])

async function loadCategories() {
  // categories.json staat in /public, dus Vite serveert het op /data/categories.json
  const response = await fetch('/data/categories.json')
  categories.value = await response.json()
}

onMounted(loadCategories)
</script>

<template>
  <section id="categories" class="py-4" aria-labelledby="categories-title">
    <div class="container">
      <h2 id="categories-title" class="visually-hidden">Our categories</h2>

      <ul class="row g-3 list-unstyled mb-0">
        <li v-for="category in categories" :key="category.id" class="col-12 col-md-6 col-lg-4">
          <article :id="category.id" class="card h-100">
            <div class="card-body">
              <h3 class="card-title h5 fw-normal">{{ category.title }}</h3>
              <p class="card-text small mb-0">{{ category.description }}</p>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
