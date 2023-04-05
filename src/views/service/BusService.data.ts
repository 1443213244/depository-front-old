import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
  {
    title: '工单号',
    align: "center",
    dataIndex: 'id'
  },
  {
    title: '订单号',
    align: "center",
    dataIndex: 'orderId'
  },
   {
    title: '分类',
    align:"center",
     dataIndex: 'serviceType_dictText'
   },
   {
    title: '内容',
    align:"center",
    dataIndex: 'content'
   },
  {
    title: '原因',
    align:"center",
    dataIndex: 'remarks'
  },
  {
    title: '工单状态',
    align:"center",
    dataIndex: 'serviceStatus_dictText'
  },
  {
    title: '终端用户名',
    align:"center",
    dataIndex: 'finalUsername'
  },
  {
    title: '创建人',
    align:"center",
    dataIndex: 'createBy'
  },
  {
    title: '创建日期',
    align:"center",
    dataIndex: 'createTime'
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
  {
    label: '分类',
    field: 'serviceType',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'service_type',
    },
  },
  {
    label: '工单状态',
    field: 'serviceStatus',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'service_status',
    },
  }
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '分类',
    field: 'serviceType',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'service_type',
    },
  },
  {
    label: '内容',
    field: 'content',
    component: 'Input',
  },
  {
    label: '原因',
    field: 'remarks',
    component: 'Input',
  },
  {
    label: '工单状态',
    field: 'serviceStatus',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'service_status',
    },
  },
	// TODO 主键隐藏字段，目前写死为ID
	{
	  label: '',
	  field: 'id',
	  component: 'Input',
	  show: false
	},
];



/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
