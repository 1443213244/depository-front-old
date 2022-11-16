<template>
  <div>
    <a-modal v-model:visible="visible" title="开通主机" @ok="handleOk" width="1000px" @cancel="cancel">
      <a-form :model="formState" name="horizontal_login" class="hostfrom" autocomplete="off" :label-col="{ span: 6 }"
        :wrapper-col="{ span: 18 }">
        <a-form-item label="平台" name="platform" :rules="[{ required: true, message: 'Please input your username!' }]">
          <a-radio-group v-model:value="formState.platform" button-style="solid">
            <a-radio-button value="a">AWS</a-radio-button>
            <a-radio-button value="b">Ali</a-radio-button>
            <a-radio-button value="c">Ucloud</a-radio-button>
          </a-radio-group>
        </a-form-item>
        <a-form-item label="地区">
          <a-tree-select v-model:value="value" show-search style="width: 30%"
            :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }" placeholder="Please select" allow-clear
            tree-default-expand-all :tree-data="treeData">
            <template #title="{ value: val, title }">
              <b v-if="val === 'parent 1-1'" style="color: #08c">sss</b>
              <template v-else>{{ title }}</template>
            </template>
          </a-tree-select>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch, reactive } from 'vue';
import type { TreeSelectProps } from 'ant-design-vue';
import { getRegion } from '../BusHost.api';
import { get } from 'sortablejs';

interface FormState {
  platform: string;
  region: string;
  remember: boolean;
}

export default defineComponent({
  props: {
    show: {
      type: Boolean,
      default: false
    }
  },
  setup(props, context) {
    const formState = reactive<FormState>({
      platform: '',
      region: '',
      remember: true,
    });

    const value = ref<string>();
    const treeData = ref<TreeSelectProps['treeData']>([
      {
        title: 'parent 1',
        value: 'parent 1',
        children: [
          {
            title: 'parent 1-0',
            value: 'parent 1-0',
            children: [
              {
                title: 'my leaf',
                value: 'leaf1',
              },
              {
                title: 'your leaf',
                value: 'leaf2',
              },
            ],
          },
          {
            title: 'parent 1-1',
            value: 'parent 1-1',
          },
        ],
      },
    ]);

    const formartTree = (data, root) => {
      const tree: Array<any> = [];
      if (data.length > 0) {
        data.forEach(item => {
          if (item.pid === root) {
            const child = formartTree(data, item.id);
            if (child) {
              item.children = child
            }
            tree.push(item)
          }
        });
      }
      return tree;
    }

    const visible = ref<boolean>(false);

    let data: Array<any> = []

    watch(() => props.show, (newValue, oldValue) => {
      visible.value = newValue
    })
    const showModal = () => {
      visible.value = true;
    };

    const handleOk = (e: MouseEvent) => {
      context.emit("update:show", false)
      visible.value = false;
      getRegion().then(res => {
        data = res.records
      })
      const tree = formartTree(data, '0');
      console.log(tree)
    };

    const cancel = (e: MouseEvent) => {
      console.log(e);
      context.emit("update:show", false)
    };

    return {
      formState,
      visible,
      showModal,
      value,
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
