import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import {JVxeTypes,JVxeColumn} from '/@/components/jeecg/JVxeTable/types'
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '平台名称',
    align:"center",
    dataIndex: 'name'
   },
  {
    title: '自动开通',
    align:"center",
    dataIndex: 'isAvailableAuto_dictText'
  },
  {
    title: '自动销毁',
    align:"center",
    dataIndex: 'isAvailableDestroy_dictText'
  },
  {
    title: '主机或代理',
    align:"center",
    dataIndex: 'isHostProxy_dictText'
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
  {
    label: '平台名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '自动开通',
    field: 'isAvailableAuto',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_available_auto"
    },
  },
  {
    label: '自动销毁',
    field: 'isAvailableDestroy',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_available_destroy"
    },
  },
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '平台名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '自动开通',
    field: 'isAvailableAuto',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_available_auto"
    },
  },
  {
    label: '自动销毁',
    field: 'isAvailableDestroy',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_available_destroy"
    },
  },
  {
    label: '主机或代理',
    field: 'isHostProxy',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"is_host_proxy"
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
//子表单数据
//子表表格配置
export const busAccountColumns: JVxeColumn[] = [
    {
      title: '账号',
      key: 'account',
      type: JVxeTypes.input,
      width:"200px",
      placeholder: '请输入${title}',
      defaultValue:'',
    },
    {
      title: '密钥ID',
      key: 'accessKey',
      type: JVxeTypes.input,
      width:"200px",
      placeholder: '请输入${title}',
      defaultValue:'',
    },
    {
      title: '密钥证书',
      key: 'accessSecret',
      type: JVxeTypes.input,
      width:"200px",
      placeholder: '请输入${title}',
      defaultValue:'',
    },
  ]


/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
// 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
