<template>
    <SectionWrapper
        id="adults"
        padding-y="md"
        edges="bottom"
        background="none"
    >
        <div class="text-center mb-8">
            <h3 class="font-bold mb-4">
                {{ content.subtitle }}
            </h3>
            <p>{{ content.categoryDescription }}</p>
        </div>

        <div class="panel p-6 md:p-8">
            <CategoryDataTable
                id="categoryTable"
                :data="content.categoryTable"
            />
        </div>
    </SectionWrapper>

    <SectionWrapper
        padding-y="md"
        background="none"
    >
        <SectionHeader
            :title="content.mapSectionTitle"
            :show-divider="false"
        />

        <Tabs
            value="0"
            class="transparent-tabs w-full"
        >
            <TabList>
                <Tab
                    v-for="(tab, index) in content.mapTabs"
                    :key="index"
                    :value="String(index)"
                >
                    {{ tab.label }}
                </Tab>
            </TabList>
            <TabPanels>
                <TabPanel
                    v-for="(tab, index) in content.mapTabs"
                    :key="index"
                    :value="String(index)"
                >
                    <ImageLinkCard
                        :href="tab.mapUrl"
                        :src="tab.imageUrl"
                        :alt="tab.alt"
                    />
                </TabPanel>
            </TabPanels>
        </Tabs>
    </SectionWrapper>

    <SectionWrapper
        padding-y="md"
        background="none"
    >
        <SectionHeader
            title="Startovné"
            :show-divider="false"
        />
        <RegistrationPaymentInfo
            :title="content.registrationPayment.title"
            :description="content.registrationPayment.description"
            :fees="content.registrationPayment.fees"
            :bank-account="content.registrationPayment.bankAccount"
            :variable-symbol-note="content.registrationPayment.variableSymbolNote"
        />
    </SectionWrapper>

    <SectionWrapper
        padding-y="md"
        background="none"
    >
        <SectionHeader
            :title="content.attendance.title"
            :show-divider="false"
        />
        <ContentImageCard
            :image-src="content.attendance.imageSrc"
            :image-position="content.attendance.imagePosition"
            image-object-position="bottom"
        >
            <template #default>
                <div class="space-y-4">
                    <SafeHtml
                        v-for="(paragraph, index) in content.attendance.content"
                        :key="index"
                        :content="paragraph"
                        tag="p"
                    />
                </div>
            </template>
        </ContentImageCard>
    </SectionWrapper>

    <SectionWrapper
        v-if="content.prizes"
        padding-y="md"
        background="none"
    >
        <SectionHeader
            :title="content.prizes.title"
            :show-divider="false"
        />
        <ContentImageCard
            :image-src="content.prizes.imageSrc"
            image-object-position="top"
        >
            <template #default>
                <SafeHtml
                    :content="content.prizes.content"
                    tag="p"
                />
            </template>
        </ContentImageCard>
    </SectionWrapper>

    <SectionWrapper
        padding-y="md"
        background="none"
    >
        <SectionHeader
            :title="content.awards.title"
            :show-divider="false"
        />
        <ContentImageCard
            :image-src="content.awards.imageSrc"
            :image-position="content.awards.imagePosition"
            image-object-position="top"
        >
            <template #default>
                <div class="space-y-4">
                    <SafeHtml
                        v-for="(paragraph, index) in content.awards.content"
                        :key="index"
                        :content="paragraph"
                        tag="p"
                    />
                </div>
            </template>
        </ContentImageCard>
    </SectionWrapper>
</template>

<script setup lang="ts">
import ImageLinkCard from '@/components/ImageLinkCard.vue'
import SafeHtml from '@/components/SafeHtml.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import SectionWrapper from '@/components/SectionWrapper.vue'
import type { InfoPageVariant } from '@/interface/InfoPageContent'
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primevue'
import CategoryDataTable from './CategoryDataTable.vue'
import ContentImageCard from './ContentImageCard.vue'
import RegistrationPaymentInfo from './RegistrationPaymentInfo.vue'

defineProps<{
    content: InfoPageVariant
}>()
</script>

<style scoped>
/* PrimeVue Tabs styles */
.p-tabpanels {
    --p-tabs-tabpanel-background: transparent;
}

.p-tablist-content {
    margin-bottom: 0;
}

.p-tablist {
    --p-tabs-tablist-background: transparent;
}

::v-deep .p-tablist-tab-list {
    justify-content: center;
    gap: 1.5rem;
    --p-tabs-tablist-border-width: 0;
    margin-bottom: 1.5rem;
}

::v-deep .p-tablist-active-bar,
::v-deep .p-tabview .p-tabview-ink-bar,
::v-deep .p-tabview .p-tabview-nav::after {
    display: none;
}

.p-tab {
    --p-tabs-tab-border-width: 1px;
    border-radius: 0.5rem;
    --p-tabs-tab-background: var(--p-button-secondary-background);
    --p-tabs-tab-color: var(--p-button-secondary-color);
    --p-tabs-tab-border-width: 0;
}

.p-tab:not(.p-tab-active):not(.p-disabled):hover {
    --p-tabs-tab-hover-background: var(--p-button-secondary-hover-background);
}

.p-tab[aria-selected="true"] {
    --p-tabs-tab-active-background: var(--p-button-primary-background);
    --p-tabs-tab-active-color: var(--p-button-primary-color);
    --p-tabs-tab-active-border-color: transparent;
}
</style>
