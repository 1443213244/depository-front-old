import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '主机名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '使用场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
   {
    title: '所属节点',
    align:"center",
    dataIndex: 'dedicatedNode_dictText'
   },
   {
    title: 'IP地址',
    align:"center",
    dataIndex: 'ipAddress'
   },
   {
    title: '用户名',
    align:"center",
    dataIndex: 'user'
   },
   {
    title: '密码',
    align:"center",
    dataIndex: 'password'
   },
   {
    title: '服务状态',
    align:"center",
    dataIndex: 'status_dictText'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "主机名称",
      field: 'name',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "使用场景",
      field: 'sceneId',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_scene,name,id"
      },
      colProps: {span: 6},
 	},
	{
      label: "所属节点",
      field: 'dedicatedNode',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"dedicated_node"
      },
      colProps: {span: 6},
 	},
	{
      label: "IP地址",
      field: 'ipAddress',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "服务状态",
      field: 'status',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"is_install"
      },
      colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '主机名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '使用场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_scene,name,id"
     },
  },
  {
    label: '所属节点',
    field: 'dedicatedNode',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"dedicated_node"
     },
  },
  {
    label: 'IP地址',
    field: 'ipAddress',
    component: 'Input',
  },
  {
    label: '用户名',
    field: 'user',
    component: 'Input',
  },
  {
    label: '密码',
    field: 'password',
    component: 'Input',
  },
  {
    label: '服务状态',
    field: 'status',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"is_install"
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