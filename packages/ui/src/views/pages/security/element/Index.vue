<template>
  <div class="q-gutter-y-md">
    <h-element-condition v-model:conditions="conditions"></h-element-condition>
    <h-table
      :rows="tableRows"
      :columns="headers"
      :row-key="rowKey"
      selection="single"
      v-model:selected="selected"
      v-model:pagination="pagination"
      v-model:pageNumber="pagination.page"
      :totalPages="totalPages"
      :loading="loading"
      status
      reserved
      @request="findItems"
    >
      <template #top-left>
        <h-button color="primary" icon="mdi-plus" label="新建菜单" @click="toCreate" />
      </template>

      <template #body-cell-clientType="props">
        <q-td key="clientType" :props="props">
          <q-chip v-if="props.row.clientType" color="purple">
            {{ getDictionaryItemDisplay('ClientType', props.row.clientType) }}
          </q-chip>
        </q-td>
      </template>

      <template #body-cell-menuScenario="props">
        <q-td key="menuScenario" :props="props">
          <q-chip v-if="props.row.menuScenario" color="purple">
            {{ getDictionaryItemDisplay('MenuScenario', props.row.menuScenario) }}
          </q-chip>
        </q-td>
      </template>

      <template #body-cell-icon="props">
        <q-td key="icon" :props="props">
          <h-action-button color="primary" :icon="props.row.icon" :tooltip="props.row.icon"></h-action-button>
        </q-td>
      </template>

      <template #body-cell-activatedIcon="props">
        <q-td key="activatedIcon" :props="props">
          <h-action-button
            color="primary"
            :icon="props.row.activatedIcon"
            :tooltip="props.row.activatedIcon"
          ></h-action-button>
        </q-td>
      </template>

      <template #body-cell-isHaveChild="props">
        <q-td key="isHaveChild" :props="props">
          <h-column-boolean :value="props.row.isHaveChild"></h-column-boolean>
        </q-td>
      </template>

      <template #body-cell-isNotKeepAlive="props">
        <q-td key="isNotKeepAlive" :props="props">
          <h-column-boolean :value="props.row.isNotKeepAlive"></h-column-boolean>
        </q-td>
      </template>

      <template #body-cell-isHideAllChild="props">
        <q-td key="isHideAllChild" :props="props">
          <h-column-boolean :value="props.row.isHideAllChild"></h-column-boolean>
        </q-td>
      </template>

      <template #body-cell-isDetailContent="props">
        <q-td key="isDetailContent" :props="props">
          <h-column-boolean :value="props.row.isDetailContent"></h-column-boolean>
        </q-td>
      </template>

      <template #body-cell-isIgnoreAuth="props">
        <q-td key="isIgnoreAuth" :props="props">
          <h-column-boolean :value="props.row.isIgnoreAuth"></h-column-boolean>
        </q-td>
      </template>

      <template #body-cell-actions="props">
        <q-td key="actions" :props="props">
          <h-action-button
            color="brown"
            icon="mdi-account-box-edit-outline"
            tooltip="配置角色"
            @click="toAuthorize(props.row)"
          ></h-action-button>
          <h-action-edit-button @click="toEdit(props.row)"></h-action-edit-button>
          <h-action-delete-button
            v-if="!props.row.reserved"
            @click="deleteItemById(props.row[rowKey])"
          ></h-action-delete-button>
        </q-td>
      </template>
    </h-table>
  </div>
</template>

<script setup lang="ts">
import type { SysElementEntity, SysElementConditions, SysElementProps } from '@herodotus/api';
import type { QTableColumnProps } from '@/composables/declarations';

import { useTable, useDateTime, useDictionary } from '@/composables/hooks';
import { PAGE_NAME, API } from '@/configurations';

import { HActionDeleteButton, HActionEditButton, HTable, HColumnBoolean, HActionButton } from '@/components';
import HElementCondition from './Search.vue';

defineOptions({
  name: PAGE_NAME.SYS_ELEMENT,
  components: { HColumnBoolean, HElementCondition, HActionButton, HActionDeleteButton, HActionEditButton, HTable },
});

const { defaultFormat } = useDateTime();
const {
  tableRows,
  totalPages,
  pagination,
  loading,
  toEdit,
  toCreate,
  toAuthorize,
  findItems,
  deleteItemById,
  conditions,
} = useTable<SysElementConditions, SysElementEntity>(API.core.sysElement(), PAGE_NAME.SYS_ELEMENT, false, {
  direction: 'ASC',
  properties: ['path'],
});

const selected = ref([]);
const rowKey: SysElementProps = 'elementId';

const headers: QTableColumnProps = [
  { name: 'title', field: 'title', align: 'center', label: '标题' },
  { name: 'name', field: 'name', align: 'center', label: '组件名称' },
  { name: 'path', field: 'path', align: 'center', label: '请求路径' },
  { name: 'clientType', field: 'clientType', align: 'center', label: '应用类型' },
  { name: 'menuScenario', field: 'menuScenario', align: 'center', label: '菜单场景' },
  { name: 'icon', field: 'icon', align: 'center', label: '图标' },
  { name: 'activatedIcon', field: 'activatedIcon', align: 'center', label: '激活图标' },
  { name: 'isHaveChild', field: 'isHaveChild', align: 'center', label: '有子节点' },
  { name: 'isHideAllChild', field: 'isHideAllChild', align: 'center', label: '隐藏下级节点' },
  { name: 'isDetailContent', field: 'isDetailContent', align: 'center', label: '三级路由' },
  { name: 'isNotKeepAlive', field: 'isNotKeepAlive', align: 'center', label: '不缓存' },
  { name: 'isIgnoreAuth', field: 'isIgnoreAuth', align: 'center', label: '忽略认证' },
  {
    name: 'updateBy',
    field: 'updateBy',
    align: 'center',
    label: '最后修改人',
  },
  {
    name: 'updateTime',
    field: 'updateTime',
    align: 'center',
    label: '修改时间',
    format: (value) => defaultFormat(value),
  },
  { name: 'reserved', field: 'reserved', align: 'center', label: '保留数据' },
  { name: 'status', field: 'status', align: 'center', label: '状态' },
  { name: 'actions', field: 'actions', align: 'center', label: '操作' },
];

const { getDictionaryItemDisplay } = useDictionary('ClientTyp', 'ElementCategory', 'MenuScenario');
</script>
