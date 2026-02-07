<template>
  <div class="flex min-h-screen bg-gray-50 dark:bg-gray-950">

    <Sidebar />

    <div class="flex-1 flex flex-col">
      <Header />

      <main class="p-5">
        <slot />
      </main>
    </div>

  </div>
</template>

<script setup>
import Sidebar from '~/components/layouts/Sidebar.vue'
import Header from '~/components/layouts/Header.vue'
</script>
