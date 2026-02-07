<template>
    <button :class="[
        'px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2',
        variantClasses,
        block ? 'w-full justify-center' : ''
    ]">
        <slot />
    </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: {
        type: String,
        default: 'primary'
    },
    block: Boolean
})

const variantClasses = computed(() => {
    switch (props.variant) {
        case 'primary':
            return 'bg-primary-600 text-white hover:bg-primary-700'

        case 'outline':
            return 'border border-gray-200 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800'

        case 'ghost':
            return 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'

        default:
            return ''
    }
})
</script>
