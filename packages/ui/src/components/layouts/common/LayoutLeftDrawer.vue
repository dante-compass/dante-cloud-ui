<template>
  <q-drawer v-model="application.leftDrawer" show-if-above bordered :width="300">
    <q-scroll-area class="fit">
      <q-list padding>
        <layout-menu-items :items="elementStore.appMenus" :level="0"></layout-menu-items>
      </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useApplicationStore, useElementStore } from '@herodotus/framework';

import LayoutMenuItems from './LayoutMenuItems.vue';

defineOptions({ name: 'LayoutLeftDrawer', components: { LayoutMenuItems } });

const application = useApplicationStore();
const elementStore = useElementStore();
</script>
