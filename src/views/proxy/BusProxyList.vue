<template>
  <div>
    <!--引用表格-->
   <BasicTable @register="registerTable" :rowSelection="rowSelection">
     <!--插槽:table标题-->
      <template #tableTitle>
<!--          <a-button type="primary" @click="handleAdd" v-auth="'depository:bus_proxy:add'" preIcon="ant-design:plus-outlined"> 新增</a-button>-->
          <a-button  type="primary" preIcon="ant-design:export-outlined" @click="onExportXls"> 导出</a-button>
          <a-button  type="primary" preIcon="ant-design:export-outlined" @click="updateGostConfig"> 一键更新所有GOST直连协议</a-button>
<!--          <j-upload-button  type="primary" v-auth="'depository:bus_proxy:importExcel'" preIcon="ant-design:import-outlined" @click="onImportXls">导入</j-upload-button>-->
          <a-dropdown v-if="selectedRowKeys.length > 0">
              <template #overlay>
                <a-menu>
                  <a-menu-item key="1" @click="batchHandleDelete">
                    <Icon icon="ant-design:delete-outlined"></Icon>
                    删除
                  </a-menu-item>
                  <a-menu-item key="2" @click="batchHandleUpdateConfig">
                    <Icon icon="ant-design:check-circle-filled"></Icon>
                    更新GOST直连协议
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
        <TableAction :actions="getTableAction(record)" :dropDownActions="getDropDownAction(record)"/>
      </template>
      <!--字段回显插槽-->
      <template #htmlSlot="{text}">
         <div v-html="text"></div>
      </template>
      <!--省市区字段回显插槽-->
      <template #pcaSlot="{text}">
         {{ getAreaTextByCode(text) }}
      </template>
      <template #fileSlot="{text}">
         <span v-if="!text" style="font-size: 12px;font-style: italic;">无文件</span>
         <a-button v-else :ghost="true" type="primary" preIcon="ant-design:download-outlined" size="small" @click="downloadFile(text)">下载</a-button>
      </template>
    </BasicTable>
    <!-- 表单区域 -->
    <BusProxyModal @register="registerModal" @success="handleSuccess"></BusProxyModal>
    <config-modal v-model:show="show" :record="currentRecord" @ok="handleOk()"></config-modal>
    <ReplaceIpModal @register="repalceIpModal" @success="handleSuccess"></ReplaceIpModal>
    <UpdateProtocolModal @register="updateProtocolModal" @success="handleSuccess"></UpdateProtocolModal>
    <SwitchDedicatedModal @register="switchDedicatedModal" @success="handleSuccess"></SwitchDedicatedModal>
  </div>
</template>

<script lang="ts" name="depository-busProxy" setup>
  import {ref, computed, unref} from 'vue';
  import {BasicTable, useTable, TableAction} from '/@/components/Table';
  import {useModal} from '/@/components/Modal';
  import { useListPage } from '/@/hooks/system/useListPage';
  import BusProxyModal from './components/BusProxyModal.vue';
  import UpdateProtocolModal from './components/UpdateProtocolModal.vue';
  import SwitchDedicatedModal from './components/SwitchDedicatedModal.vue';
  import ReplaceIpModal from './components/ReplaceIpModal.vue';
  import {columns, searchFormSchema} from './BusProxy.data';
  import {
    list,
    testOne,
    deleteOne,
    batchDelete,
    getImportUrl,
    getExportUrl,
    replaceQRCode
  } from './BusProxy.api';
  import { downloadFile } from '/@/utils/common/renderUtils';
  import ConfigModal from './components/ConfigModal.vue';
  import { getAreaTextByCode } from '../../components/Form/src/utils/Area';

  components: {
    ConfigModal
  }

  const currentRecord = ref<Object>();
  const checkedKeys = ref<Array<string | number>>([]);
  //注册model
  const [registerModal, { openModal }] = useModal();
  //更新model
  const [updateProtocolModal, { openModal: openUpdateProtocolModal }] = useModal();
  //更换
  const [repalceIpModal, { openModal: openReplaceIpModal }] = useModal();
  //更新专线
  const [switchDedicatedModal, { openModal: openSwitchDedicatedModal }] = useModal();
  //注册table数据
  const { prefixCls,tableContext,onExportXls,onImportXls } = useListPage({
      tableProps:{
           title: '代理信息表',
           api: list,
           columns,
           canResize:false,
           formConfig: {
              //labelWidth: 120,
              schemas: searchFormSchema,
              autoSubmitOnEnter:true,
              showAdvancedButton:true,
              fieldMapToNumber: [
              ],
              fieldMapToTime: [
              ],
            },
           actionColumn: {
               width: 120,
               fixed:'right'
            },
      },
       exportConfig: {
            name:"代理信息表",
            url: getExportUrl,
          },
          importConfig: {
            url: getImportUrl,
            success: handleSuccess
          },
  })

  const [registerTable, {reload},{ rowSelection, selectedRowKeys }] = tableContext

  const show = ref<Boolean>(false);

  function handleOk(){
    show.value = false;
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
   * 更新GOST配置事件
   */
  async function updateGostConfig(proxyProtocol) {
    openUpdateProtocolModal(true, { proxyProtocol: proxyProtocol, type: 'all' });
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
   * 测试事件
   */
  async function handleTest(record) {
    await testOne({ id: record.id }, handleSuccess);
  }

  /**
   * 配置文件
   */
  function handleConfig(record: Recordable) {
    currentRecord.value = record;
    show.value = true;
  }
   /**
    * 删除事件
    */
  async function handleDelete(record) {
     await deleteOne({id: record.id}, handleSuccess);
   }

  async function handleReplaceIp(record) {
    openReplaceIpModal(true, {
      record,
    });
  }

  async function handleSwitchDedicated(record) {
    openSwitchDedicatedModal(true, {
      record,
    });
  }

  async function handleReplaceQRCode(record) {
    await replaceQRCode(record, handleSuccess);
  }

   /**
    * 批量删除事件
    */
  async function batchHandleDelete() {
     await batchDelete({ids: selectedRowKeys.value}, handleSuccess);
   }

  /**
   * 批量更新配置
   */
  function batchHandleUpdateConfig(proxyProtocol) {
    openUpdateProtocolModal(true, { ids: selectedRowKeys.value, proxyProtocol: proxyProtocol, type: 'batch' });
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
  function getTableAction(record){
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
  function getDropDownAction(record){
       return [
         {
           label: '详情',
           onClick: handleDetail.bind(null, record),
         },
         {
           label: '代理测试',
           popConfirm: {
             title: '是否测试代理连通性',
             confirm: handleTest.bind(null, record),
           }
         },
         {
           label: '更换IP',
           onClick:handleReplaceIp.bind(null,record),
         },
         {
           label: '更换二维码',
           popConfirm: {
             title: '是否确认更换二维码',
             confirm: handleReplaceQRCode.bind(null, record),
           }
         },
         {
           label: '更换专线',
           onClick: handleSwitchDedicated.bind(null, record),
         },
         {
           label: '获取配置文件',
           onClick: handleConfig.bind(null, record),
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
