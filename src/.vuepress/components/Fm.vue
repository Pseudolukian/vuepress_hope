<script setup>
import { computed } from 'vue'
import { usePageFrontmatter } from '@vuepress/client'

const props = defineProps({
  p: { type: String, required: true }
})

const frontmatter = usePageFrontmatter()

const html = computed(() => {
  const parts = props.p.split('.')
  let val = frontmatter.value
  for (const part of parts) {
    if (val && typeof val === 'object' && part in val) {
      val = val[part]
    } else {
      return props.p // fallback: show path if not found
    }
  }
  let str = String(val ?? '')
  // Convert inline markdown: **bold** → <strong>, *italic* → <em>
  str = str.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  str = str.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>')
  return str
})
</script>

<template>
  <span v-html="html" />
</template>
