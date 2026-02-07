<template>
    <div class="flex flex-col gap-1">
        <label v-if="label" class="text-sm text-gray-600 dark:text-gray-300">
            {{ label }}
        </label>

        <input class="px-3 py-2 border rounded-lg text-sm
      focus:outline-none focus:ring-1 focus:ring-primary-600 focus:border-primary-600
      bg-white dark:bg-gray-900
      border-gray-200 dark:border-gray-700
      text-gray-800 dark:text-gray-200" v-bind="$attrs" />
    </div>
</template>

<script setup>
defineProps({
    label: String
})
</script>
