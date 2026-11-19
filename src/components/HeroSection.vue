<script setup lang="ts">
const slides = [
  {
    src: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1000&q=75&auto=format&fit=crop',
    alt: 'Wedding bouquet with roses, peonies and eucalyptus',
    title: 'Wedding Florals',
    text: 'Elegant arrangements for your big day',
  },
  {
    src: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1000&q=75&auto=format&fit=crop',
    alt: 'Pink roses and greenery in a glass jar on a table',
    title: 'Seasonal Bouquets',
    text: 'Fresh picks for every season',
  },
  {
    src: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=1000&q=75&auto=format&fit=crop',
    alt: 'Small succulent in a mint green pot',
    title: 'Indoor Plants',
    text: 'Greenery for home and office',
  },
]
</script>

<template>
  <section
    id="home"
    class="hero d-flex align-items-center py-5 text-white"
    aria-labelledby="hero-title"
  >
    <div class="container">
      <div class="row align-items-center g-4">
        <div class="col-md-6">
          <h1 id="hero-title" class="display-6 fw-normal">Fresh Flowers, Thoughtfully Arranged</h1>
          <p>
            Seasonal blooms crafted for everyday moments and meaningful occasions. Sourced
            responsibly and arranged with care.
          </p>
          <a href="#categories" class="btn btn-primary">Shop Flowers</a>
        </div>

        <div class="col-md-6">
          <div
            id="heroCarousel"
            class="carousel slide hero-carousel"
            data-bs-ride="carousel"
            aria-label="Featured flowers"
          >
            <div class="carousel-indicators">
              <button
                v-for="(slide, index) in slides"
                :key="slide.title"
                type="button"
                data-bs-target="#heroCarousel"
                :data-bs-slide-to="index"
                :class="{ active: index === 0 }"
                :aria-current="index === 0 ? 'true' : undefined"
                :aria-label="`Slide ${index + 1}: ${slide.title}`"
              ></button>
            </div>

            <div class="carousel-inner">
              <div
                v-for="(slide, index) in slides"
                :key="slide.title"
                class="carousel-item"
                :class="{ active: index === 0 }"
              >
                <img
                  :src="slide.src"
                  class="d-block w-100"
                  :alt="slide.alt"
                  width="1000"
                  height="667"
                  :loading="index === 0 ? 'eager' : 'lazy'"
                />
                <div class="carousel-caption">
                  <h2 class="h4 fw-normal">{{ slide.title }}</h2>
                  <p>{{ slide.text }}</p>
                </div>
              </div>
            </div>

            <button
              class="carousel-control-prev"
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide="prev"
            >
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button
              class="carousel-control-next"
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide="next"
            >
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
