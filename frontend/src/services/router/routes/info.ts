import type { RouteRecordRaw } from 'vue-router'

const info: RouteRecordRaw = {
    path: '/info',
    name: 'InfoSection',
    component: () => import('@/views/app/views/info/InfoLayout.vue'),
    meta: { breadcrumb: 'Informace' },
    children: [
        {
            path: '',
            name: 'Info',
            component: () => import('@/views/app/views/info/InfoView.vue')
        },
        {
            path: 'idea',
            name: 'Idea',
            component: () => import('@/views/app/views/info/IdeaView.vue'),
            meta: { breadcrumb: 'Idea závodu' }
        }
    ]
}

export default info
