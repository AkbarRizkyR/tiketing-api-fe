<template>
    <div class="relative w-full">
        <span class="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <MagnifyingGlassIcon class="w-5 h-5" />
        </span>

        <input type="text" class="w-full pl-10 pr-4 py-2 text-sm border rounded-lg
      focus:outline-none focus:ring-1 focus:ring-primary-600 focus:border-primary-600
      bg-white dark:bg-gray-900
      border-gray-200 dark:border-gray-700
      text-gray-800 dark:text-gray-200" v-bind="$attrs" />
    </div>
</template>

<script setup>
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
</script>
