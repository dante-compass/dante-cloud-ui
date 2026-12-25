<template>
  <q-layout view="lHr LpR lFr" :class="[$q.dark.isActive ? 'bg-black' : 'bg-grey-2']">
    <h-app-header
      :tab-view="settings.display.isTabsView"
      :breadcrumbs="settings.display.showBreadcrumbs"
      message
    ></h-app-header>

    <layout-left-drawer ></layout-left-drawer>

    <layout-right-drawer></layout-right-drawer>

    <layout-container></layout-container>
  </q-layout>
</template>

<script setup lang="ts">
import { useQuasar } from "quasar";
import { useSettingsStore } from "@herodotus/framework";

import { HAppHeader, LayoutContainer, LayoutLeftDrawer, LayoutRightDrawer } from "../common";

defineOptions({
  name: "AppDefaultLayout",
  components: { LayoutContainer, HAppHeader, LayoutRightDrawer },
});

const settings = useSettingsStore();
const $q = useQuasar();
</script>
