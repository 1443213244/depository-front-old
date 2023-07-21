<template>
  <BasicModal v-bind="$attrs" @register="updateProtocolModal" title="更新GOST直连转发配置" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" name="UpdateProtocolModal" setup>
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import {batchUpdateConfig, updateConfig} from '../BusProxy.api';
  import { formUpdateProtocolSchema } from '../BusProxy.data';
  // 声明Emits
  const emit = defineEmits(['success', 'register']);
  //表单配置
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formUpdateProtocolSchema,
    showActionButtonGroup: false,
  });
  //表单赋值
  const [updateProtocolModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    //重置表单
    await resetFields();
    setModalProps({ confirmLoading: false });
    //表单赋值
    await setFieldsValue({ ...data });
  });
  //表单提交事件
  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      //提交表单
      console.log(values);
      if (values.type === 'all') {
        await updateConfig(values);
      } else {
        await batchUpdateConfig(values);
      }
      //关闭弹窗
      closeModal();
      //刷新列表
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
