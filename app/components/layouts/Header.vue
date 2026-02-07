<template>
    <header
        class="h-[64px] bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center px-5">
        <!-- SEARCH AREA -->
        <div class="flex-1 max-w-md">
            <SearchInput placeholder="Search tickets..." />
        </div>

        <!-- ACTION AREA -->
        <div class="flex items-center gap-3">
            <BaseButton variant="ghost">
                <BellIcon class="w-6 h-6" />
            </BaseButton>
            <BaseButton variant="ghost" @click="toggle">
                <SunIcon v-if="isDark" class="w-6 h-6" />
                <MoonIcon v-else class="w-6 h-6" />
            </BaseButton>
            <BaseButton>
                <PlusIcon class="w-5 h-5" />
                Add Ticket
            </BaseButton>

            <!-- Profile -->
            <div class="flex items-center gap-3 border-l border-gray-200 dark:border-gray-700 pl-4">
                <img src="https://i.pravatar.cc/100" class="w-8 h-8 rounded-full object-cover" />

                <div class="hidden md:block">
                    <p class="text-sm font-medium text-gray-700 dark:text-gray-200">
                        Akbar Rizky
                    </p>
                    <p class="text-xs text-gray-400">
                        Administrator
                    </p>
                </div>

                <ChevronDownIcon class="w-5 h-5 text-gray-400" />
            </div>

        </div>
    </header>
</template>

<script setup>
import {
    BellIcon,
    MoonIcon,
    SunIcon,
    PlusIcon,
    ChevronDownIcon
} from '@heroicons/vue/24/outline'

import BaseButton from '~/components/ui/BaseButton.vue'
import SearchInput from '~/components/ui/SearchInput.vue'

import { useDarkMode } from '~/composables/useDarkMode'

const { isDark, toggle } = useDarkMode()
</script>
