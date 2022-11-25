import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '地区名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '编码',
    align:"center",
    dataIndex: 'code'
   },
   {
    title: '腾讯编码',
    align:"center",
    dataIndex: 'qcloud'
   },
   {
    title: 'luminat编码',
    align:"center",
    dataIndex: 'luminat'
   },
   {
    title: 'vultr编码',
    align:"center",
    dataIndex: 'vultr'
   },
   {
    title: '亚马逊编码',
    align:"center",
    dataIndex: 'aws'
   },
   {
    title: 'Ucloud',
    align:"center",
    dataIndex: 'ucloud'
   },
   {
    title: '阿里云',
    align:"center",
    dataIndex: 'aliyun'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '地区名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '编码',
    field: 'code',
    component: 'Input',
  },
  {
    label: '腾讯编码',
    field: 'qcloud',
    component: 'Input',
  },
  {
    label: 'luminat编码',
    field: 'luminat',
    component: 'Input',
  },
  {
    label: 'vultr编码',
    field: 'vultr',
    component: 'Input',
  },
  {
    label: '亚马逊编码',
    field: 'aws',
    component: 'Input',
  },
  {
    label: 'Ucloud',
    field: 'ucloud',
    component: 'Input',
  },
  {
    label: '阿里云',
    field: 'aliyun',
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