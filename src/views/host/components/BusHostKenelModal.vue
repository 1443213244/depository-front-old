<template>
    <a-modal v-model:visible="visible" title="更换内核" @ok="handleOk" @cancel="cancel">
        <a-form :model="formState" name="basic" :label-col="{ span: 8 }" :wrapper-col="{ span: 16 }" autocomplete="off">
            <a-form-item label="选择内核" class="item">
                <a-select v-model:value="formState.kernel" style="width: 50%" placeholder="请选择" :options="options"
                    @change="handleChange"></a-select>
            </a-form-item>

        </a-form>
    </a-modal>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from 'vue';
import { SelectProps } from 'ant-design-vue';
import { replaceKernel } from '../BusHost.api'

interface formState {
    kernel: string,
    hostId: string,
}
export default defineComponent({
    props: {
        show: {
            type: Boolean,
            default: false,
        },
        record: {
            type: Object,
            default: () => ({}),
        },
    },

    setup(props, context) {
        const options = ref<SelectProps['options']>([
            { value: 'wg', label: 'wg' },
            { value: 'bbr', label: 'bbr' }
        ])

        const formState = ref<formState>({
            kernel: 'wg',
            hostId: '',

        })
        const visible = ref<boolean>(false);

        watch(() => props.show, (newValue) => {
            visible.value = newValue;
            console.log(newValue);
        })
        watch(() => props.record, (newValue) => {
            formState.value.hostId = newValue.id;
        })

        const showModal = () => {
            visible.value = true;
        };

        const handleChange = () => {
            console.log(formState)
        }

        const handleOk = (e: MouseEvent) => {
            console.log(e);
            replaceKernel(formState.value);
            context.emit('update:show', false);
            visible.value = false;
        };

        const cancel = () => {
            context.emit('update:show', false);
            visible.value = false;
        }

        return {
            visible,
            options,
            formState,
            showModal,
            handleOk,
            cancel,
            handleChange,
        };
    },
});
</script>
<style scoped>
.item {
    margin-top: 10px;
}
</style>
  
  