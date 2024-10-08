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
      //提交表单并获取响应
      const response = await restore(values);
      
      // 创建一个Blob对象
      const blob = new Blob([response], { type: 'application/octet-stream' });
      const url = window.URL.createObjectURL(blob);
      
      // 创建一个临时的链接元素
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'gost.yaml'); // 设置下载的文件名
      document.body.appendChild(link);
      
      // 触发下载
      link.click();
      
      // 清理
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      //关闭弹窗
      closeModal();
      //刷新列表
      emit('success');
    } catch (error) {
      // 处理错误（可选）
      console.error('下载失败:', error);
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
