import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '专线定价ID',
    align:"center",
    dataIndex: 'dedicatedPriceId'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
   {
    title: '平台折扣',
    align:"center",
    dataIndex: 'discount'
   },
   {
    title: '平台用户名',
    align:"center",
    dataIndex: 'username'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
  {
    label: '场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_scene,name,id"
    },
  },
  {
    label: '平台用户名',
    field: 'username',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'sys_user,username,username',
    },
    colProps: { span: 6 },
  },
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '专线定价ID',
    field: 'dedicatedPriceId',
    component: 'Input',
  },
  {
    label: '场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_scene,name,id"
    },
  },
  {
    label: '平台折扣',
    field: 'discount',
    component: 'InputNumber',
  },
  {
    label: '平台用户名',
    field: 'username',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'sys_user,username,username',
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
