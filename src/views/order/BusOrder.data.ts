import { BasicColumn } from '/@/components/Table';
import { FormSchema } from '/@/components/Table';
import { rules } from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { JVxeTypes, JVxeColumn } from '/@/components/jeecg/JVxeTable/types';
import { Button } from '/@/components/Button';
import { Badge } from 'ant-design-vue';
import { usePermission } from '/@/hooks/web/usePermission';
const { hasPermission } = usePermission();
//列表数据
// @ts-ignore
// @ts-ignore
export const columns: BasicColumn[] = [
  {
    title: '订单ID',
    align: 'center',
    dataIndex: 'id',
  },
  {
    title: '订单状态',
    align: 'center',
    dataIndex: 'status_dictText',
  },
  {
    title: '场景',
    align: 'center',
    dataIndex: 'scene_dictText',
  },
  {
    title: '协议',
    align: 'center',
    dataIndex: 'protocol_dictText',
  },
  {
    title: '地区',
    align: 'center',
    dataIndex: 'region_dictText',
  },
  {
    title: '平台',
    align: 'center',
    dataIndex: 'platform_dictText',
  },
  {
    title: '专线带宽',
    align: 'center',
    dataIndex: 'dedicated',
  },
  {
    title: '时长',
    align: 'center',
    dataIndex: 'duration_dictText',
  },
  {
    title: '订单金额',
    align: 'center',
    dataIndex: 'amount',
  },
  {
    title: '优惠金额',
    align: 'center',
    dataIndex: 'discount',
  },
  {
    title: '实付金额',
    align: 'center',
    dataIndex: 'paid',
    slots: {
      customRender: 'paid',
    },
  },
  {
    title: '平台余额',
    align: 'center',
    dataIndex: 'userBalance',
  },
  {
    title: '支付方式',
    align: 'center',
    dataIndex: 'payChannel_dictText',
  },
  {
    title: '支付状态',
    align: 'center',
    dataIndex: 'payStatus_dictText',
  },
  {
    title: '创建人',
    align: 'center',
    dataIndex: 'createBy',
  },
  {
    title: '创建日期',
    align: 'center',
    dataIndex: 'createTime',
  },
  {
    title: '到期时间',
    align: 'center',
    dataIndex: 'expire',
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
  {
    label: '订单状态',
    field: 'status',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'order_status',
    },
    colProps: { span: 6 },
  },
  {
    label: '支付状态',
    field: 'payStatus',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'pay_status',
    },
    colProps: { span: 6 },
  },
  {
    label: '创建人',
    field: 'createBy',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'sys_user,username,username',
    },
    colProps: { span: 6 },
    ifShow: ({ values}) => {
      return hasPermission('order:createBy');
    },
  },
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '场景',
    field: 'scene',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'bus_scene,name,id',
    },
    dynamicRules: ({ model, schema }) => {
      return [{ required: true, message: '请输入场景!' }];
    },
  },
  {
    label: '协议',
    field: 'protocol',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'bus_protocol,name,id',
    },
    dynamicRules: ({ model, schema }) => {
      return [{ required: true, message: '请输入协议!' }];
    },
  },
  {
    label: '地区',
    field: 'region',
    component: 'JTreeSelect',
    componentProps: {
      dict: 'bus_region,name,id',
      pidValue: '0',
    },
    dynamicRules: ({ model, schema }) => {
      return [{ required: true, message: '请输入地区!' }];
    },
  },
  {
    label: '平台',
    field: 'platform',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'bus_platform,name,id',
    },
    dynamicRules: ({ model, schema }) => {
      return [{ required: true, message: '请输入平台!' }];
    },
  },
  {
    label: '专线带宽',
    field: 'dedicated',
    component: 'InputNumber',
    dynamicRules: ({ model, schema }) => {
      return [{ required: true, message: '请输入专线带宽!' }];
    },
  },
  {
    label: '时长',
    field: 'duration',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'bus_duration,duration,id',
    },
    dynamicRules: ({ model, schema }) => {
      return [{ required: true, message: '请输入时长!' }];
    },
  },
  {
    label: '支付方式',
    field: 'payChannel',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'pay_channel',
    },
  },
  // TODO 主键隐藏字段，目前写死为ID
  {
    label: '',
    field: 'id',
    component: 'Input',
    show: false,
  },
];
//子表单数据
//子表表格配置
export const busOrderDetailColumns: JVxeColumn[] = [
  {
    title: '产品名称',
    key: 'productName',
    type: JVxeTypes.input,
    width: '200px',
    placeholder: '请输入${title}',
    defaultValue: '',
  },
  {
    title: '价格',
    key: 'price',
    type: JVxeTypes.inputNumber,
    width: '200px',
    placeholder: '请输入${title}',
    defaultValue: '',
  },
  {
    title: '数量',
    key: 'quantity',
    type: JVxeTypes.inputNumber,
    width: '200px',
    placeholder: '请输入${title}',
    defaultValue: '',
  },
];

export const busOrderDetailFormSchema: JVxeColumn[] = [
  {
    title: '产品名称',
    key: 'productName',
    type: JVxeTypes.input,
    width: '200px',
    placeholder: '请输入${title}',
    defaultValue: '',
  },
  {
    title: '价格',
    key: 'price',
    type: JVxeTypes.inputNumber,
    width: '200px',
    placeholder: '请输入${title}',
    defaultValue: '',
  },
  {
    title: '数量',
    key: 'quantity',
    type: JVxeTypes.inputNumber,
    width: '200px',
    placeholder: '请输入${title}',
    defaultValue: '',
  },
];

/**
 * 流程表单调用这个方法获取formSchema
 * @param param
 */
export function getBpmFormSchema(_formData): FormSchema[] {
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
