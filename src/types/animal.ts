// Vorm van één dier zoals de API Ninjas Animals API het teruggeeft (alleen de velden die ik gebruik)
export interface Animal {
  name: string
  characteristics: {
    habitat: string
  }
}
