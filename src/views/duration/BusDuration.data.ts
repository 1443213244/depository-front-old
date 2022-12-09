import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '时长名称',
    align:"center",
    dataIndex: 'duration'
   },
   {
    title: '折扣',
    align:"center",
    dataIndex: 'discount'
   },
  {
    title: '时长数值',
    align:"center",
    dataIndex: 'num'
  },
  {
    title: '时长单位',
    align:"center",
    dataIndex: 'type_dictText'
  }
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '时长名称',
    field: 'duration',
    component: 'Input',
  },
  {
    label: '折扣',
    field: 'discount',
    component: 'InputNumber',
  },
  {
    label: '时长数值',
    field: 'num',
    component: 'InputNumber',
  },
  {
    label: '时长单位',
    field: 'type',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'duration_type',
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
