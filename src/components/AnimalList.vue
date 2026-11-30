<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Animal } from '@/types/animal'

// De dieren die in mijn tuin leven
const gardenAnimals = [
  'hedgehog',
  'european robin',
  'red squirrel',
  'rabbit',
  'red fox',
  'mole',
  'house sparrow',
  'common frog',
]

const animals = ref<Animal[]>([])

async function fetchAnimal(name: string): Promise<Animal> {
  const response = await fetch(`https://api.api-ninjas.com/v1/animals?name=${name}`, {
    headers: { 'X-Api-Key': import.meta.env.VITE_API_NINJAS_KEY },
  })
  const results: Animal[] = await response.json()
  // De API zoekt op een deel van de naam, dus kies de exacte match als die er is
  return results.find((animal) => animal.name.toLowerCase() === name) ?? results[0]!
}

async function loadAnimals() {
  animals.value = await Promise.all(gardenAnimals.map(fetchAnimal))
}

onMounted(loadAnimals)
</script>

<template>
  <section id="garden" class="py-4" aria-labelledby="garden-title">
    <div class="container">
      <h2 id="garden-title" class="visually-hidden">Animals in my garden</h2>

      <ul class="row g-3 list-unstyled mb-0">
        <li v-for="animal in animals" :key="animal.name" class="col-12 col-md-6 col-lg-4">
          <article class="card h-100">
            <div class="card-body">
              <h3 class="card-title h5 fw-normal">{{ animal.name }}</h3>
              <p class="card-text small mb-0">{{ animal.characteristics.habitat }}</p>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
