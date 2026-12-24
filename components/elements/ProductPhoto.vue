<script setup lang="ts">
import { photoStyle } from '~/store/catalogPhotos'

const props = defineProps<{
  src: string
  alt: string
  variant?: string
  contain?: boolean
  loading?: 'eager' | 'lazy'
}>()
const emit = defineEmits<{ error: [] }>()
const frame = computed(() => photoStyle(props.src, props.variant))
</script>

<template>
  <span class="relative block overflow-hidden">
    <img :src="src" :alt="alt" :loading="loading" decoding="async"
      :class="frame ? 'absolute h-auto max-w-none' : ['h-full w-full', contain ? 'object-contain' : 'object-cover']"
      :style="frame" @error="emit('error')">
  </span>
</template>
