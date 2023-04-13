<template>
  <div>
    <a-spin :spinning="loading">
    <!--引用表格-->
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <!--插槽:table标题-->
      <template #tableTitle>
        <a-button type="primary" @click="handleOpen" preIcon="ant-design:plus-outlined">自动开通</a-button>
        <a-button type="primary" @click="handleAdd" preIcon="ant-design:plus-outlined"> 手动新增</a-button>
        <a-button type="primary" preIcon="ant-design:export-outlined" @click="onExportXls"> 导出</a-button>
        <j-upload-button type="primary" preIcon="ant-design:import-outlined" @click="onImportXls">导入</j-upload-button>
        <a-button type="primary" preIcon="ant-design:desktop-outlined" @click="openTerminal">SSH终端</a-button>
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
    </a-spin>
    <!-- 表单区域 -->
    <BusHostModal @register="registerModal" @success="handleSuccess"></BusHostModal>
    <BusHostOpenModal v-model:show="visible" @success="handleSuccess"></BusHostOpenModal>
  </div>
</template>

<script lang="ts" name="depository-busHost" setup>
import { ref, computed, unref, reactive } from 'vue';
import { BasicTable, useTable, TableAction } from '/@/components/Table';
import { useListPage } from '/@/hooks/system/useListPage'
import { useModal } from '/@/components/Modal';
import BusHostModal from './components/BusHostModal.vue'
import { columns, searchFormSchema } from './BusHost.data';
import { downloadFile } from '/@/utils/common/renderUtils';
import BusHostOpenModal from './components/BusHostOpenModal.vue';
import {
  list,
  deleteOne,
  batchDelete,
  getImportUrl,
  getExportUrl,
  destroy,
  manualDestroy,
  spuglogin,
  handleProxy,
  generateTestProxy
} from './BusHost.api';
import {soldOutOne} from "/@/views/host/BusHost.api";
const checkedKeys = ref<Array<string | number>>([]);
const loading = ref<boolean>(false);
//注册model
const [registerModal, { openModal }] = useModal();
//注册table数据
const { prefixCls, tableContext, onExportXls, onImportXls } = useListPage({
  tableProps: {
    title: 'bus_host',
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
        ['createTime', ['createTime_begin', 'createTime_end'], 'YYYY-MM-DD'],
        ['expire', ['expire_begin', 'expire_end'], 'YYYY-MM-DD'],
      ],
    },
    actionColumn: {
      width: 120,
      fixed: 'right'
    },
  },
  exportConfig: {
    name: "bus_host",
    url: getExportUrl,
  },
  importConfig: {
    url: getImportUrl,
    success: handleSuccess
  },
})

const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext
const visible = ref<boolean>(false)
const spug = reactive({
  username: "rexchou",
  password: "Esong@2022!"
})
/**
 * 开通主机事件
 */
function handleOpen() {
  visible.value = true;
}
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
 * 详情
*/
function handleDetail(record: Recordable) {
  openModal(true, {
    record,
    isUpdate: true,
    showFooter: false,
  });
}
/**
 * 自动销毁事件
 */
async function handleDestroy(record) {
  await destroy({id: record.id}, handleSuccess);
}

/**
 * 手动销毁事件
 */
async function handleManualDestroy(record) {
  await manualDestroy({id: record.id}, handleSuccess);
}
/**
 * 删除事件
 */
async function handleDelete(record) {
  await deleteOne({ id: record.id }, handleSuccess);
}
/**
 * 主机下架
 */
async function handleSoldOut(record) {
  await soldOutOne({id:record.id,status:0}, handleSuccess);
}

async function handleGenerateProxy(record) {
  await generateTestProxy({
    id:record.id,
    scene:record.scene,
    username:record.username,
    password:record.password,
    region:record.region,
    platform:record.platform,
    instanceid:record.instanceid,
    expire:record.expire
  }, handleSuccess);
}
async function handleProxyTest(record) {
  await handleProxy({id:record.id}, handleSuccess);
}

/**
 * 主机上架
 * @param record
 * @param status
 */
async function handlePutAway(record) {
  await soldOutOne({id:record.id,status:2}, handleSuccess);
}
/**
 * 批量删除事件
 */
async function batchHandleDelete() {
  await batchDelete({ ids: selectedRowKeys.value }, handleSuccess);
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
      label: '手动生成测试代理',
      popConfirm: {
        title: '是否手动生成测试代理，生成代理之后将自动测试连通性',
        confirm: handleGenerateProxy.bind(null, record),
      }
    },
    {
      label: '代理测试',
      popConfirm: {
        title: '是否测试主机的代理连通性',
        confirm: handleProxyTest.bind(null, record),
      }
    },
    {
      label: '主机上架',
      popConfirm: {
        title: '是否上架主机',
        confirm: handlePutAway.bind(null, record),
      }
    },
    {
      label: '主机下架',
      popConfirm: {
        title: '是否下架主机',
        confirm: handleSoldOut.bind(null, record),
      }
    },
    {
      label: '自动销毁',
      popConfirm: {
        title: '是否确认销毁',
        confirm: handleDestroy.bind(null, record),
      },
    },
    {
      label: '手动销毁',
      popConfirm: {
        title: '确认是否手动销毁，将同时删除测试代理及专线',
        confirm: handleManualDestroy.bind(null, record),
      },
    },
    {
      label: '删除',
      popConfirm: {
        title: '是否确认删除',
        confirm: handleDelete.bind(null, record),
      }
    },
  ]
}

function openTerminal() {
      // spuglogin(spug);
      // window.open('http://127.0.0.1:3000/ssh')
  window.open('http://spug.cloud2345.com/ssh')
    }

</script>

<style scoped>

</style>
