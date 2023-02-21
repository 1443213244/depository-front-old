import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '定价名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '地区',
    align:"center",
    dataIndex: 'regionCode_dictText'
   },
   {
    title: '平台',
    align:"center",
    dataIndex: 'platformCode_dictText'
   },
  {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
  },
   {
    title: '价格',
    align:"center",
    dataIndex: 'price'
   },
   {
    title: '是否支持购买',
    align:"center",
    dataIndex: 'isAvailable_dictText'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
  // {
  //   label: '定价名称',
  //   field: 'name',
  //   component: 'Input',
  //   colProps: {span: 6},
  // },
  {
    label: '地区',
    field: 'regionCode',
    component: 'JTreeSelect',
    componentProps:{
      dict:"bus_region,name,id",
      pidValue:"0",
    },
    colProps: {span: 6},
  },
  {
    label: '平台',
    field: 'platformCode',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_platform,name,id"
    },
    colProps: {span: 6},
  },
  {
    label: '场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_scene,name,id"
    },
    colProps: {span: 6},
  },
  {
    label: '价格',
    field: 'price',
    component: 'InputNumber',
    colProps: {span: 6},
  },
  {
    label: '是否支持购买',
    field: 'isAvailable',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_live"
    },
    colProps: {span: 6},
  },
];
//表单数据
export const formSchema: FormSchema[] = [
  // {
  //   label: '定价名称',
  //   field: 'name',
  //   component: 'Input',
  // },
  {
    label: '地区',
    field: 'regionCode',
    component: 'JTreeSelect',
    componentProps:{
        dict:"bus_region,name,id",
        pidValue:"0",
    },
  },
  {
    label: '平台',
    field: 'platformCode',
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
    label: '价格',
    field: 'price',
    component: 'InputNumber',
  },
  {
    label: '是否支持购买',
    field: 'isAvailable',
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
