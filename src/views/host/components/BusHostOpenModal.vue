<template>
  <div>
    <a-modal v-model:visible="visible" title="开通主机" @ok="handleOk" width="1000px" @cancel="cancel">
      <a-form ref="formRef" :model="formState" name="horizontal_login" class="hostfrom" autocomplete="off"
        :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }">
        <a-form-item label="使用场景">
          <a-select v-model:value="formState.secene" :options="secens" style="width: 120px"></a-select>
        </a-form-item>
        <a-form-item label="地区">
          <a-tree-select v-model:value="formState.region" show-search style="width: 63%"
            :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }" placeholder="选择地区" allow-clear
            :tree-data="treeData" @change="changeRegion">
            <template #title="{ value: val, title }">
              <b v-if="val === 'parent 1-1'" style="color: #08c">sss</b>
              <template v-else>{{ title }}</template>
            </template>
          </a-tree-select>
        </a-form-item>
        <a-form-item label="平台" name="platform" :rules="[{ message: '请选择平台!' }]">
          <a-radio-group v-model:value="formState.platform" button-style="solid" @change="changPlatform">
            <a-radio-button :value="item.id" v-for="item in platforms">{{ item.name }}</a-radio-button>
          </a-radio-group>
        </a-form-item>
<!--        <a-form-item label="主机分类" name="platform" :rules="[{ message: '请选择主机分类!' }]">
          <a-radio-group v-model:value="formState.platform" button-style="solid" @change="changPlatform">
            <a-radio-button :value="item.id" v-for="item in platforms">{{ item.name }}</a-radio-button>
          </a-radio-group>
        </a-form-item>-->
        <a-form-item label="账号" name="account" :rules="[{ message: '请选择账号!' }]">
          <a-select size="middle" style="width: 200px" :options="accounts" v-model:value="formState.account"
            plplaceholder="选择地区"></a-select>
        </a-form-item>
        <a-form-item label="带宽" name="bw">
          <a-row>
            <a-col :span="12">
              <a-slider v-model:value="formState.bw" :min="1" :max="20" />
            </a-col>
            <a-col :span="4">
              <a-input-number v-model:value="formState.bw" :min="1" :max="20" style="margin-left: 5px" />
            </a-col>
          </a-row>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch, reactive, onMounted } from 'vue';
import type { SelectProps, TreeSelectProps } from 'ant-design-vue';
import { getChildList, availablePlatforms } from '../../region/BusRegion.api';
import { list } from '../../scene/BusScene.api';
import { getAccount } from '../../platform/BusPlatform.api';
import { openHost } from '../BusHost.api';


interface FormState {
  platform: string;
  account: string;
  region: string;
  bw: string;
  secene: string;
}

export default defineComponent({
  props: {
    show: {
      type: Boolean,
      default: false
    }
  },
  setup(props, context) {
    const formRef = ref();
    const treeData = ref<TreeSelectProps['treeData']>();
    const platforms = ref()
    const accounts = ref<SelectProps['options']>();
    const secens = ref<SelectProps['options']>();

    const formState = reactive<FormState>({
      platform: '',
      account: '',
      region: '1581479937965420545',
      bw: '10',
      secene: '1596714239539908609',
    });

    const visible = ref<boolean>(false);

    const formartTree = (data, root) => {
      const tree: Array<any> = [];
      if (data.length > 0) {
        data.forEach(item => {
          const map = new Map()
          if (item.pid === root) {
            map.set('title', item.name);
            map.set('value', item.id);
            const child = formartTree(data, item.id);
            if (child) {
              item.children = child
              map.set('children', child)
            }
            tree.push(Object.fromEntries(map))
          }
        });
      }

      return tree;
    };

    const getScene = (data) => {
      const secenArry: Array<any> = [];
      formState.secene = data[0].id;
      data.forEach(element => {
        const seceneMap = new Map();
        seceneMap.set('label', element.name);
        seceneMap.set('value', element.id);
        secenArry.push(Object.fromEntries(seceneMap));
      });
      return secenArry;
    }

    onMounted(async () => {
      const regions = await getChildList();
      treeData.value = formartTree(regions.records, '0');
      const scenes = await list();
      secens.value = getScene(scenes.records);
    });

    const getPlatform = () => {
      availablePlatforms({ 'id': formState.region,'scene':formState.secene }).then(
        res => {
          formState.platform = res[0].id;
          getAccounts();
          platforms.value = res;
        }
      )
    };

    const getAccounts = () => {
      formState.account = '';
      getAccount({ 'id': formState.platform }).then(res => {
        const taccounts: Array<any> = []
        res.forEach(item => {
          const map = new Map()
          map.set('value', item.id)
          map.set('label', item.account)
          taccounts.push(Object.fromEntries(map))
        });
        if (taccounts.length > 0) {
          formState.account = taccounts[0].value
          accounts.value = taccounts
        }
      })
    };

    getPlatform();

    const resetForm = () => {
      formRef.value.resetFields();
      formState.region = '1581479937965420545';
      getPlatform();
    };


    const changeRegion = () => {
      platforms.value = ''
      getPlatform()
    };

    const changPlatform = () => {
      getAccounts();
    };

    watch(() => props.show, (newValue) => {
      visible.value = newValue
    })

    const showModal = () => {
      visible.value = true;
    };

    const handleOk = (e: MouseEvent) => {
      openHost(formState)
      context.emit("update:show", false);
      visible.value = false;
      resetForm();
    };

    const cancel = (e: MouseEvent) => {
      console.log(e);
      context.emit("update:show", false);
      resetForm();
    };

    return {
      formState,
      visible,
      showModal,
      platforms,
      accounts,
      secens,
      formRef,
      getPlatform,
      getScene,
      resetForm,
      getAccounts,
      changeRegion,
      changPlatform,
      treeData,
      formartTree,
      handleOk,
      cancel,
    };
  },
});
</script>
<style scoped>
.hostfrom {
  padding-top: 10px;
}
</style>
