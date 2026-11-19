<script setup lang="ts">
const links = [
  { href: '#home', label: 'Home' },
  { href: '#roses', label: 'Roses' },
  { href: '#bouquets', label: 'Bouquets' },
  { href: '#plants', label: 'Plants' },
  { href: '#gifts', label: 'Gifts' },
  { href: '#location', label: 'Location', active: true },
]
</script>

<template>
  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand" href="#home">Florist</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="mainNav" class="collapse navbar-collapse">
          <ul class="navbar-nav me-auto">
            <li v-for="link in links" :key="link.href" class="nav-item">
              <a
                class="nav-link"
                :class="{ active: link.active }"
                :href="link.href"
                :aria-current="link.active ? 'page' : undefined"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>
