import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
  {
    title: 'ID',
    align:"id",
    dataIndex: 'id'
  },
   {
    title: 'IP地址',
    align:"center",
    dataIndex: 'ip'
   },
   {
    title: '终端用户名',
    align:"center",
    dataIndex: 'finalUsername'
   },
  {
    title: '销售平台名称',
    align:"center",
    dataIndex: 'createBy'
  },
  {
    title: '绑定类型',
    align:"center",
    dataIndex: 'type_dictText'
  },
  {
    title: '分配状态',
    align:"center",
    dataIndex: 'allocationState_dictText'
  },
  {
    title: '创建日期',
    align:"center",
    dataIndex: 'createTime'
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "IP地址",
      field: 'ip',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "终端用户名",
      field: 'finalUsername',
      component: 'Input',
      colProps: {span: 6},
 	},
  {
    label: "销售平台名称",
    field: 'createBy',
    component: 'Input',
    colProps: {span: 6},
  },
  {
    label: "绑定类型",
    field: "type",
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"ip_type"
    },
    colProps: {span: 6},
  },
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: 'IP地址',
    field: 'ip',
    component: 'Input',
  },
  {
    label: '终端用户名',
    field: 'finalUsername',
    component: 'Input',
  },
  {
    label: '销售平台',
    field: 'createBy',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'sys_user,username,username',
    },
  },
  {
    label: '绑定类型',
    field: 'type',
    component: 'JDictSelectTag',
    defaultValue: '0',
    componentProps: {
      dictCode: 'ip_type',
    },
  },
  {
    label: '分配状态',
    field: 'allocationState',
    component: 'JDictSelectTag',
    defaultValue: '1',
    componentProps:{
      dictCode: 'allocation_state',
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
