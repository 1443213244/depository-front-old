import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '专线入口IP',
    align:"center",
    dataIndex: 'entranceIp'
   },
   {
    title: '专线出口IP',
    align:"center",
    dataIndex: 'exportIp'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
   {
    title: '实际使用量',
    align:"center",
    dataIndex: 'userCount'
   },
   {
    title: '使用量限制',
    align:"center",
    dataIndex: 'userLimit'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '专线入口IP',
    field: 'entranceIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线入口IP!'},
          ];
     },
  },
  {
    label: '专线出口IP',
    field: 'exportIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线出口IP!'},
          ];
     },
  },
  {
    label: '场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_scene,name,id"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入场景!'},
          ];
     },
  },
  {
    label: '实际使用量',
    field: 'userCount',
    component: 'InputNumber',
  },
  {
    label: '使用量限制',
    field: 'userLimit',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入使用量限制!'},
          ];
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
