<template>
    <SectionWrapper
        id="kids"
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
            v-if="content.mapSectionTitle"
            :title="content.mapSectionTitle"
            :show-divider="false"
        />

        <ImageLinkCard
            :href="content.mapTabs[0].mapUrl"
            :src="content.mapTabs[0].imageUrl"
            :alt="content.mapTabs[0].alt"
        />

        <div
            v-if="content.descriptionTrack"
            class="mt-8"
        >
            <h3 class="text-xl font-semibold mb-4">
                {{ content.descriptionTrackTitle }}
            </h3>
            <div class="space-y-4">
                <SafeHtml
                    :content="content.descriptionTrack.category1"
                    tag="p"
                />
                <SafeHtml
                    :content="content.descriptionTrack.category2"
                    tag="p"
                />
                <SafeHtml
                    :content="content.descriptionTrack.category3"
                    tag="p"
                />
            </div>
        </div>
    </SectionWrapper>

    <SectionWrapper
        padding-y="md"
        background="none"
    >
        <SectionHeader
            title="Startovné"
            :show-divider="false"
        >
            <p>{{ content.registrationPayment.description }}</p>
        </SectionHeader>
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
import CategoryDataTable from './CategoryDataTable.vue'
import ContentImageCard from './ContentImageCard.vue'

defineProps<{
    content: InfoPageVariant
}>()
</script>
