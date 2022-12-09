<template>
  <div>
    <a-modal v-model:visible="visible" title="绑定代理" @ok="handleOk" width="1000px" @cancel="cancel">
      <a-form ref="formRef" :model="formState" name="horizontal_login" class="hostfrom" autocomplete="off"
        :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }">
        <a-form-item label="选择代理IP" name="proxyID" :rules="{
        required: true,
        message: '代理IP不能为空',
        trigger: 'blur',
      }">
          <a-select v-model:value="formState.proxyID" :options="proxys" style="width: 120px"></a-select>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch, reactive, onMounted } from 'vue';
import type { SelectProps, TreeSelectProps } from 'ant-design-vue';
import { unbound } from '../../proxy/BusProxy.api'
import { bind } from '../BusDedicated.api'
import { object } from 'vue-types';



interface FormState {
  dedicatedId: string;
  proxyID: string;
}

export default defineComponent({
  props: {
    show: {
      type: Boolean,
      default: false
    },
    record: {
      type: Object,
    }
  },
  setup(props, context) {
    const visible = ref<boolean>(false);
    const formRef = ref();
    const formState = reactive<FormState>({
      dedicatedId: '',
      proxyID: '',
    });

    const proxys = ref<SelectProps['options']>();

    async function getProxys(sceneId: String) {
      const data = await unbound(sceneId);
      proxys.value = formatProxySelect(data);
    }

    const formatProxySelect = (data) => {
      const proxyArry: Array<any> = [];
      if (data.length !== 0) {
        data.forEach(element => {
          const proxyMap = new Map();
          proxyMap.set('label', element.ip)
          proxyMap.set('value', element.id)
          proxyArry.push(Object.fromEntries(proxyMap));
        });
        formState.proxyID = data[0].id;
      }
      return proxyArry;
    }

    const resetForm = () => {
      formRef.value.resetFields();
    };

    watch(() => props.show, (newValue) => {
      visible.value = newValue;
      formState.proxyID = '';
      formState.dedicatedId = props.record.id;
      getProxys({ sceneId: props.record.sceneId });
    })

    const showModal = () => {
      visible.value = true;
    };

    const handleOk = (e: MouseEvent) => {
      context.emit("update:show", false);
      bind({ id: formState.dedicatedId, proxyId: formState.proxyID });
      resetForm();
      visible.value = false;
      context.emit('success');
    };

    const cancel = (e: MouseEvent) => {
      context.emit("update:show", false);
      resetForm();
    };

    return {
      visible,
      formRef,
      formState,
      proxys,
      getProxys,
      formatProxySelect,
      resetForm,
      showModal,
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
  