<template>
  <div>
    <!--引用表格-->
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <!--插槽:table标题-->
      <template #tableTitle>
        <a-button type="primary" @click="handleAdd" preIcon="ant-design:plus-outlined"> 新增</a-button>
        <a-button type="primary" preIcon="ant-design:export-outlined" @click="onExportXls"> 导出</a-button>
        <j-upload-button type="primary" preIcon="ant-design:import-outlined" @click="onImportXls">导入</j-upload-button>
        <a-button type="primary" preIcon="ant-design:arrow-right" @click="handleRestore"> 一键恢复GOST专线配置</a-button>
        <a-dropdown v-if="selectedRowKeys.length > 0">
          <template #overlay>
            <a-menu>
              <a-menu-item key="1" @click="batchHandleDelete">
                <Icon icon="ant-design:delete-outlined"></Icon>
                删除
              </a-menu-item>
            </a-menu>
          </template>
          <a-button>批量操作
            <Icon icon="mdi:chevron-down"></Icon>
          </a-button>
        </a-dropdown>
      </template>
      <!--操作栏-->
      <template #action="{ record }">
        <TableAction :actions="getTableAction(record)" :dropDownActions="getDropDownAction(record)" />
      </template>
      <!--字段回显插槽-->
      <template #htmlSlot="{ text }">
        <div v-html="text"></div>
      </template>
      <!--省市区字段回显插槽-->
      <template #pcaSlot="{ text }">
        {{ getAreaTextByCode(text) }}
      </template>
      <template #fileSlot="{ text }">
        <span v-if="!text" style="font-size: 12px;font-style: italic;">无文件</span>
        <a-button v-else :ghost="true" type="primary" preIcon="ant-design:download-outlined" size="small"
          @click="downloadFile(text)">下载</a-button>
      </template>
    </BasicTable>
    <!-- 表单区域 -->
    <BusDedicatedModal @register="registerModal" @success="handleSuccess"></BusDedicatedModal>
    <RestoreModal @register="restoreModal" @success="handleSuccess"></RestoreModal>
    <BusDedicatedBindModal v-model:show="visible" v-model:record="currentRecord" @success="handleSuccess"></BusDedicatedBindModal>
    <TrafficControlModal @register="trafficControlModal" @success="handleSuccess"></TrafficControlModal>
  </div>
</template>

<script lang="ts" name="depository-busDedicated" setup>
import { ref, computed, unref, watch } from 'vue';
import { BasicTable, useTable, TableAction } from '/@/components/Table';
import { useModal } from '/@/components/Modal';
import { useListPage } from '/@/hooks/system/useListPage'
import BusDedicatedModal from './components/BusDedicatedModal.vue'
import BusDedicatedBindModal from './components/BusDedicatedBindModal.vue'
import RestoreModal from "/@/views/dedicated/components/RestoreModal.vue";
import { columns, searchFormSchema } from './BusDedicated.data';
import { list, deleteOne, batchDelete, getImportUrl, getExportUrl, unbind } from './BusDedicated.api';
import { downloadFile } from '/@/utils/common/renderUtils';
import TrafficControlModal from "/@/views/dedicated/components/DedicatedTrafficControlModal.vue";
const checkedKeys = ref<Array<string | number>>([]);
//注册model
const [registerModal, { openModal }] = useModal();
//恢复model
const [restoreModal, { openModal: openRestoreModal }] = useModal();
//流控model
const [trafficControlModal, { openModal: openTrafficControlModal }] = useModal();
//注册table数据
const { prefixCls, tableContext, onExportXls, onImportXls } = useListPage({
  tableProps: {
    title: '专线表',
    api: list,
    columns,
    canResize: false,
    formConfig: {
      //labelWidth: 120,
      schemas: searchFormSchema,
      autoSubmitOnEnter: true,
      showAdvancedButton: true,
      fieldMapToNumber: [
      ],
      fieldMapToTime: [
        ['expire', ['expire_begin', 'expire_end'], 'YYYY-MM-DD HH:mm:ss'],
      ],
    },
    actionColumn: {
      width: 120,
      fixed: 'right'
    },
  },
  exportConfig: {
    name: "专线表",
    url: getExportUrl,
  },
  importConfig: {
    url: getImportUrl,
    success: handleSuccess
  },
})

const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext
const visible = ref<boolean>(false)
const currentRecord = ref<Object>();

/**
 * 新增事件
 */
function handleAdd() {
  openModal(true, {
    isUpdate: false,
    showFooter: true,
  });
}
/**
 * 编辑事件
 */
function handleEdit(record: Recordable) {
  openModal(true, {
    record,
    isUpdate: true,
    showFooter: true,
  });
}

/**
 * 绑定事件
 */
function handleBind(record: Recordable) {
  currentRecord.value = record;
  visible.value = true;
}

/**
* 解绑事件
*/
async function handleUnbind(record) {
  await unbind({ id: record.id }, handleSuccess);
}

function handleRestore(serverNumber) {
  openRestoreModal(true, { serverNumber: serverNumber});
}
function handleTrafficControl(record: Recordable) {
  openTrafficControlModal(true,{
    record,
  });
}

/**
 * 详情
*/
function handleDetail(record: Recordable) {
  console.log(record.proxyId);
  openModal(true, {
    record,
    isUpdate: true,
    showFooter: false,
  });
}
/**
 * 删除事件
 */
async function handleDelete(record) {
  await deleteOne({ id: record.id }, handleSuccess);
}
/**
 * 批量删除事件
 */
async function batchHandleDelete() {
  await batchDelete({ids: selectedRowKeys.value}, handleSuccess);
}
/**
 * 成功回调
 */
function handleSuccess() {
  (selectedRowKeys.value = []) && reload();
}
/**
   * 操作栏
   */
function getTableAction(record) {
  return [
    {
      label: '编辑',
      onClick: handleEdit.bind(null, record),
    }
  ]
}
/**
   * 下拉操作栏
   */
function getDropDownAction(record) {
  return [
    {
      label: '详情',
      onClick: handleDetail.bind(null, record),
    },
    {
      label: '流控设置',
      onClick:handleTrafficControl.bind(null,record),
    },
    {
      label: '绑定代理',
      onClick: handleBind.bind(null, record),
      ifShow: (_action) => {
        return record.proxyId === '';
      },
    },
    {
      label: '解绑代理',
      ifShow: (_action) => {
        return record.proxyId !== '';
      },
      popConfirm: {
        title: '是否确认解绑',
        confirm: handleUnbind.bind(null, record),
      }
    },

    {
      label: '删除',
      popConfirm: {
        title: '是否确认删除',
        confirm: handleDelete.bind(null, record),
      }
    }
  ]
}


</script>

<style scoped>

</style>
