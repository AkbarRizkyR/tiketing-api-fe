<template>
    <aside class="hidden md:flex flex-col w-[280px] bg-white border-r border-gray-200 min-h-screen">

        <!-- LOGO AREA -->
        <div class="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
            <LogoIcon class="w-8 h-8 text-primary-600" />

            <h1 class="text-base font-semibold text-gray-800">
                Ticket Support
            </h1>
        </div>

        <!-- MENU AREA -->
        <nav class="flex-1 px-3 py-4">

            <!-- MAIN MENU -->
            <p class="text-[11px] text-gray-400 uppercase tracking-wider px-2 mb-2">
                MAIN
            </p>

            <ul class="space-y-1 mb-6">
                <li v-for="menu in mainMenus" :key="menu.id">
                    <NuxtLink :to="menu.path"
                        class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 text-sm transition"
                        active-class="bg-green-50 text-primary-600 font-medium">
                        <MenuIcon>
                            <component :is="menu.icon" class="w-5 h-5" />
                        </MenuIcon>

                        {{ menu.label }}
                    </NuxtLink>
                </li>
            </ul>

            <div class="border-t border-gray-100 my-3"></div>

            <!-- MANAGEMENT MENU -->
            <p class="text-[11px] text-gray-400 uppercase tracking-wider px-2 mb-2">
                MANAGEMENT
            </p>

            <ul class="space-y-1">
                <li v-for="menu in managementMenus" :key="menu.id">
                    <NuxtLink :to="menu.path"
                        class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 text-sm transition"
                        active-class="bg-green-50 text-primary-600 font-medium">
                        <MenuIcon>
                            <component :is="menu.icon" class="w-5 h-5" />
                        </MenuIcon>

                        {{ menu.label }}
                    </NuxtLink>
                </li>
            </ul>

        </nav>

    </aside>
</template>

<script setup>
import {
    HomeIcon,
    InboxIcon,
    TicketIcon,
    ClockIcon,
    BoltIcon,
    DocumentTextIcon,
    UsersIcon,
    EnvelopeIcon,
    ChartBarIcon,
    Cog6ToothIcon
} from '@heroicons/vue/24/outline'

import LogoIcon from '@/components/LogoIcon.vue'
import MenuIcon from './MenuIcon.vue'

const mainMenus = [
    {
        id: 1,
        label: 'Dashboard',
        path: '/',
        icon: HomeIcon
    },
    {
        id: 2,
        label: 'Inbox',
        path: '/inbox',
        icon: InboxIcon
    },
    {
        id: 3,
        label: 'Ticket Assignment',
        path: '/assignment',
        icon: TicketIcon
    },
    {
        id: 4,
        label: 'Ticket Topics',
        path: '/topics',
        icon: DocumentTextIcon
    },
    {
        id: 5,
        label: 'SLA Management',
        path: '/sla',
        icon: ClockIcon
    }
]

const managementMenus = [
    {
        id: 6,
        label: 'Custom Ticket Status',
        path: '/status',
        icon: DocumentTextIcon
    },
    {
        id: 7,
        label: 'Automation',
        path: '/automation',
        icon: BoltIcon
    },
    {
        id: 8,
        label: 'Saved Answers',
        path: '/answers',
        icon: DocumentTextIcon
    },
    {
        id: 9,
        label: 'Team Work',
        path: '/team',
        icon: UsersIcon
    },
    {
        id: 10,
        label: 'Email Integration',
        path: '/email',
        icon: EnvelopeIcon
    },
    {
        id: 11,
        label: 'Report and Statistics',
        path: '/reports',
        icon: ChartBarIcon
    },
    {
        id: 12,
        label: 'Settings',
        path: '/settings',
        icon: Cog6ToothIcon
    }
]
</script>
