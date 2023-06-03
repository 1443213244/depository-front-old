import {BasicColumn} from '/src/components/Table';
import {FormSchema} from '/src/components/Table';
import { rules} from '/src/utils/helper/validator';
import { render } from '/src/utils/common/renderUtils';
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
    title: '地区',
    align:"center",
    dataIndex: 'regionId_dictText'
   },
   {
    title: '平台',
    align:"center",
    dataIndex: 'platformId_dictText'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
  {
    title: '原始价格',
    align:"center",
    dataIndex: 'originalPrice'
  },
   {
    title: '平台折扣',
    align:"center",
    dataIndex: 'discount'
   },
   {
    title: '折扣价格',
    align:"center",
    dataIndex: 'discountPrice'
   },
  {
    title: '是否授权',
    align:"center",
    dataIndex: 'isAuthorization_dictText'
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
    label: 'IP定价名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '地区',
    field: 'regionId',
    component: 'JTreeSelect',
    componentProps:{
      dict:"bus_region,name,id",
      pidValue:"0",
    },
  },
  {
    label: '平台',
    field: 'platformId',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_platform,name,id"
    },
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
    label: '平台用户名',
    field: 'username',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'sys_user,username,username',
    },
    colProps: { span: 6 },
  },
  {
    label: '是否授权',
    field: 'isAuthorization',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_live"
    },
    colProps: {span: 6},
  },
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
    label: '地区',
    field: 'regionId',
    component: 'JTreeSelect',
    componentProps:{
      dict:"bus_region,name,id",
      pidValue:"0",
    },
  },
  {
    label: '平台',
    field: 'platformId',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_platform,name,id"
    },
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
    label: '原始价格',
    field: 'originalPrice',
    component: 'Input',
    show: false
  },
  {
    label: '平台折扣',
    field: 'discount',
    component: 'Input',
  },
  {
    label: '平台用户名',
    field: 'username',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'sys_user,username,username',
    },
  },
  {
    label: '是否授权',
    field: 'isAuthorization',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_live"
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
