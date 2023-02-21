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
    title: 'ALI',
    align:"center",
    dataIndex: 'aliyun'
  },
  {
    title: 'ALI-L',
    align:"center",
    dataIndex: 'aliyunLight'
  },
   {
    title: 'qcloud',
    align:"center",
    dataIndex: 'qcloud'
   },
   {
    title: 'luminati',
    align:"center",
    dataIndex: 'luminat'
   },
   {
    title: 'vultr',
    align:"center",
    dataIndex: 'vultr'
   },
   {
    title: 'AWS',
    align:"center",
    dataIndex: 'aws'
   },
   {
    title: 'ucloud',
    align:"center",
    dataIndex: 'ucloud'
   },
  {
    title: 'AWS-L',
    align:"center",
    dataIndex: 'awsLight'
  },
  {
    title: 'scloud',
    align:"center",
    dataIndex: 'scloud'
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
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
    label: 'ALI',
    field: 'aliyun',
    component: 'Input',
  },
  {
    label: 'ALI-L',
    field: 'aliyunlight',
    component: 'Input',
  },
  {
    label: 'qcloud',
    field: 'qcloud',
    component: 'Input',
  },
  {
    label: 'luminat',
    field: 'luminat',
    component: 'Input',
  },
  {
    label: 'vultr',
    field: 'vultr',
    component: 'Input',
  },
  {
    label: 'AWS',
    field: 'aws',
    component: 'Input',
  },
  {
    label: 'ucloud',
    field: 'ucloud',
    component: 'Input',
  },
  {
    label: 'AWS-L',
    field: 'awslight',
    component: 'Input',
  },
  {
    label: 'scloud',
    field: 'scloud',
    component: 'Input',
  },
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
    label: 'ALI',
    field: 'aliyun',
    component: 'Input',
  },
  {
    label: 'ALI-L',
    field: 'aliyunlight',
    component: 'Input',
  },
  {
    label: 'qcloud',
    field: 'qcloud',
    component: 'Input',
  },
  {
    label: 'luminat',
    field: 'luminat',
    component: 'Input',
  },
  {
    label: 'vultr',
    field: 'vultr',
    component: 'Input',
  },
  {
    label: 'AWS',
    field: 'aws',
    component: 'Input',
  },
  {
    label: 'ucloud',
    field: 'ucloud',
    component: 'Input',
  },
  {
    label: 'AWS-L',
    field: 'awslight',
    component: 'Input',
  },
  {
    label: 'scloud',
    field: 'scloud',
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
