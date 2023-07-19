<template>
  <BasicModal v-bind="$attrs" @register="restoreModal" title="恢复GOST专线配置" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" name="RestoreModal" setup>
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { restore } from '../BusDedicated.api';
  import { formRestoreSchema } from '../BusDedicated.data';
  // 声明Emits
  const emit = defineEmits(['success', 'register']);
  //表单配置
  const [registerForm, { resetFields, validate }] = useForm({
    schemas: formRestoreSchema,
    showActionButtonGroup: false,
  });
  //表单赋值
  const [restoreModal, { setModalProps, closeModal }] = useModalInner(async () => {
    //重置表单
    await resetFields();
    setModalProps({ confirmLoading: false });
  });
  //表单提交事件
  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      //提交表单
      await restore(values);
      //关闭弹窗
      closeModal();
      //刷新列表
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
