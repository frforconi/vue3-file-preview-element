<script setup>
defineProps({
  message: { type: String, default: null },
})
</script>

<template>
  <!-- Vue 3: Transition to animate toast entry/exit -->
  <Transition name="toast">
    <div v-if="message" class="toast">{{ message }}</div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  bottom: 32px; right: 32px;
  background: var(--card);
  border: 1px solid var(--success);
  color: var(--success);
  font-family: var(--font-mono);
  font-size: 12px;
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0,0,0,.4);
  z-index: 999;
}

/* Transition classes di Vue */
.toast-enter-active,
.toast-leave-active {
  transition: opacity .25s ease, transform .25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
