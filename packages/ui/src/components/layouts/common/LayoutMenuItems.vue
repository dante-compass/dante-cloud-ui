<template>
  <div v-for="(item, index) in items" :key="index">
    <q-expansion-item
      v-if="!hasChildren(item)"
      :label="item.title"
      :icon="item.unactivatedIcon"
      :to="item.to"
      :header-inset-level="level"
      expand-separator
      expand-icon="1"
    ></q-expansion-item>
    <q-expansion-item
      v-else
      :label="item.title"
      :group="item.title"
      :header-inset-level="level"
      :header-class="isActive(item) ? 'expansion-item--active' : ''"
      :model-value="isActive(item)"
      expand-separator
    >
      <template #header="{ expanded }">
        <q-item-section avatar ">
          <q-icon :name="getIcon(item, expanded)" />
        </q-item-section>
        <q-item-section>{{ item.title }}</q-item-section>
      </template>
      <template #default>
        <layout-menu-items :items="item.children!" :level="level + 0.5"></layout-menu-items>
      </template>
    </q-expansion-item>
  </div>
</template>

<script setup lang="ts">
import type { RouteLocationAsPathGeneric } from 'vue-router';
import type { MenuItem } from '@herodotus/framework';

import { useTabsViewStore } from '@herodotus/framework';
import { useRoute } from 'vue-router';
import { isEmpty, findIndex } from 'lodash-es';

defineOptions({ name: 'LayoutMenuItems' });

interface Props {
  items: Array<MenuItem>;
  level: number;
}

defineProps<Props>();

const tabsViewStore = useTabsViewStore();
const thisRoute = useRoute();

const currentActiveTab = computed(() => {
  return tabsViewStore.activatedTab;
});

const getRoutePath = (item: MenuItem) => {
  const currentItem = markRaw(item);
  if (currentItem.to) {
    const to = currentItem.to as RouteLocationAsPathGeneric;
    return to.path;
  }

  return item.to;
};

const isActive = (item: MenuItem) => {
  const path = getRoutePath(item);

  if (item.children) {
    const index = findIndex(item.children, (subItem) => {
      console.log('----subItem-----', subItem);
      console.log('----tab-----', currentActiveTab.value);
      return subItem.title === currentActiveTab.value.meta.title;
    });
    return index !== -1;
  }

  return false;
};

const hasChildren = (item: MenuItem) => {
  return !isEmpty(item.children);
};

const getIcon = (item: MenuItem, expanded: boolean) => {
  const unactivatedIcon = item.unactivatedIcon;
  const activatedIcon = item.activatedIcon;

  if (expanded) {
    if (activatedIcon) {
      return activatedIcon;
    }
  }
  return unactivatedIcon;
};
</script>

<style lang="scss" scoped>
.q-item__section--avatar {
  color: inherit;
  min-width: 0;
}

.expansion-item--active {
  color: var(--q-primary);
}
</style>
