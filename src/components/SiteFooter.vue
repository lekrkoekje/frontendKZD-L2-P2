<script setup lang="ts">
const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  { label: 'Twitter', href: 'https://x.com/' },
]
</script>

<template>
  <footer class="py-4">
    <div class="container">
      <nav aria-label="Social media">
        <ul class="row list-unstyled mb-0 gy-2">
          <li v-for="social in socials" :key="social.label" class="col-6 col-md-3">
            <a
              :href="social.href"
              class="link-light link-underline-opacity-0 link-underline-opacity-75-hover"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ social.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
