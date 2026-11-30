<template>
    <div class="mx-auto">
        <h4 class="text-lg font-semibold mb-2">
            {{ title }}
        </h4>
        <p class="text-ink/70 mb-8">
            {{ description }}
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div
                v-for="(fee, index) in fees"
                :key="index"
                class="border border-surface-line rounded-2xl p-6"
            >
                <div class="flex items-baseline justify-between gap-4">
                    <div>
                        <div class="font-medium">
                            {{ fee.category }}
                        </div>
                        <div class="text-ink/60">
                            {{ fee.subcategories }}
                        </div>
                    </div>
                    <div class="text-2xl font-semibold shrink-0">
                        {{ fee.price }} Kč
                    </div>
                </div>
                <SafeHtml
                    v-if="fee.note"
                    :content="fee.note"
                    tag="p"
                    class="mt-3"
                />
            </div>
        </div>

        <div
            v-if="bankAccount && variableSymbolNote"
            class="mt-8"
        >
            <h5 class="font-semibold mb-4">
                Platba převodem
            </h5>
            <div class="space-y-4">
                <div>
                    <p class="font-medium">
                        Č. účtu:
                    </p>
                    <p>{{ bankAccount }}</p>
                </div>
                <div>
                    <p class="font-medium">
                        Variabilní symbol:
                    </p>
                    <p>{{ variableSymbolNote }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import SafeHtml from '@/components/SafeHtml.vue'

interface Fee {
    category: string
    subcategories: string
    price: number
    note?: string
}

defineProps<{
    title?: string
    description?: string
    fees?: Fee[]
    bankAccount?: string
    variableSymbolNote?: string
}>()
</script>
