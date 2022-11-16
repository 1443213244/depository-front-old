import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: 'IP地址',
    align:"center",
    dataIndex: 'ip'
   },
   {
    title: '端口',
    align:"center",
    dataIndex: 'port'
   },
   {
    title: '地区',
    align:"center",
    dataIndex: 'region_dictText'
   },
   {
    title: '主机',
    align:"center",
    dataIndex: 'host_dictText'
   },
   {
    title: '状态',
    align:"center",
    dataIndex: 'isAvailable_dictText'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: 'IP地址',
    field: 'ip',
    component: 'Input',
  },
  {
    label: '端口',
    field: 'port',
    component: 'InputNumber',
  },
  {
    label: '地区',
    field: 'region',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_region,name,id"
     },
  },
  {
    label: '主机',
    field: 'host',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_host,instanceid,id"
     },
  },
  {
    label: '状态',
    field: 'isAvailable',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"is_available"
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