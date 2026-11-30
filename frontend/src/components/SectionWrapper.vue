<template>
    <section :class="sectionClasses">
        <div
            v-if="constrain"
            :class="innerClasses"
        >
            <slot></slot>
        </div>
        <template v-else>
            <slot></slot>
        </template>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
    background?: 'white' | 'gray' | 'muted' | 'gradient' | 'none'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
    edges?: 'all' | 'top' | 'bottom'
    customClass?: string
    constrain?: boolean
    innerClass?: string
}>(), {
    background: 'white',
    paddingY: 'md',
    edges: 'all',
    customClass: '',
    constrain: true,
    innerClass: 'container'
})

const backgroundMap: Record<string, string> = {
    white: 'bg-white',
    gray: 'bg-surface-muted',
    muted: 'bg-surface-muted',
    none: '',
    gradient: 'bg-surface-muted'
}

const paddingMap = {
    all: {
        none: '',
        sm: 'py-12 md:py-16',
        md: 'py-16 md:py-20',
        lg: 'py-20 md:py-28'
    },
    top: {
        none: '',
        sm: 'pt-12 md:pt-16',
        md: 'pt-16 md:pt-20',
        lg: 'pt-20 md:pt-28'
    },
    bottom: {
        none: '',
        sm: 'pb-12 md:pb-16',
        md: 'pb-16 md:pb-20',
        lg: 'pb-20 md:pb-28'
    }
}

const sectionClasses = computed(() => {
    return [
        backgroundMap[props.background] ?? '',
        paddingMap[props.edges][props.paddingY],
        props.customClass
    ].filter(Boolean).join(' ')
})

const innerClasses = computed(() => props.innerClass)

</script>
