import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '场景名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '支持协议',
    align:"center",
    dataIndex: 'protocol_dictText'
   },
   // {
   //  title: '专线入口IP',
   //  align:"center",
   //  dataIndex: 'entranceIp'
   // },
   // {
   //  title: '专线出口IP',
   //  align:"center",
   //  dataIndex: 'exportIp'
   // },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '场景名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '支持协议',
    field: 'protocol',
    component: 'JSelectMultiple',
    componentProps:{
        dictCode:"bus_protocol,name,id"
     },
  },
  // {
  //   label: '专线入口IP',
  //   field: 'entranceIp',
  //   component: 'Input',
  // },
  // {
  //   label: '专线出口IP',
  //   field: 'exportIp',
  //   component: 'Input',
  // },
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
