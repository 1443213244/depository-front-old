import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: 'IP定价ID',
    align:"center",
    dataIndex: 'ipPriceId'
   },
   {
    title: 'IP定价名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '地区ID',
    align:"center",
    dataIndex: 'regionId'
   },
   {
    title: '平台ID',
    align:"center",
    dataIndex: 'platformId'
   },
   {
    title: '场景ID',
    align:"center",
    dataIndex: 'sceneId'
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
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: 'IP定价ID',
    field: 'ipPriceId',
    component: 'Input',
  },
  {
    label: 'IP定价名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '地区ID',
    field: 'regionId',
    component: 'Input',
  },
  {
    label: '平台ID',
    field: 'platformId',
    component: 'Input',
  },
  {
    label: '场景ID',
    field: 'sceneId',
    component: 'Input',
  },
  {
    label: '平台折扣',
    field: 'discount',
    component: 'Input',
  },
  {
    label: '平台用户名',
    field: 'username',
    component: 'Input',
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