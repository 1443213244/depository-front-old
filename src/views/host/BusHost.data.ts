import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import {JVxeTypes,JVxeColumn} from '/@/components/jeecg/JVxeTable/types'
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '实例ID',
    align:"center",
    dataIndex: 'instanceid'
   },
   {
    title: '端口',
    align:"center",
    dataIndex: 'port'
   },
   {
    title: '账号',
    align:"center",
    dataIndex: 'username'
   },
   {
    title: '密码',
    align:"center",
    dataIndex: 'password'
   },
   {
    title: '地区',
    align:"center",
    dataIndex: 'region_dictText'
   },
   {
    title: '平台',
    align:"center",
    dataIndex: 'platform_dictText'
   },
   {
    title: '流量(G)',
    align:"center",
    dataIndex: 'traffic'
   },
   {
    title: '自动续费',
    align:"center",
    dataIndex: 'autoRenew_dictText'
   },
   {
    title: '状态',
    align:"center",
    dataIndex: 'status_dictText'
   },
   {
    title: '所属账号',
    align:"center",
    dataIndex: 'account_dictText'
   },
   {
    title: '备注',
    align:"center",
    dataIndex: 'remarks'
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
      label: "实例ID",
      field: "instanceid",
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "地区",
      field: "region",
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "平台",
      field: "platform",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_platform,name,id"
      },
      colProps: {span: 6},
 	},
	{
      label: "自动续费",
      field: "autoRenew",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"auto_renew"
      },
      colProps: {span: 6},
 	},
	{
      label: "状态",
      field: "status",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"instance_status"
      },
      colProps: {span: 6},
 	},
	{
      label: "备注",
      field: "remarks",
      component: 'Input',
      colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '实例ID',
    field: 'instanceid',
    component: 'Input',
  },
  {
    label: '端口',
    field: 'port',
    component: 'InputNumber',
  },
  {
    label: '账号',
    field: 'username',
    component: 'Input',
  },
  {
    label: '密码',
    field: 'password',
    component: 'Input',
  },
  {
    label: '地区',
    field: 'region',
    component: 'JTreeSelect',
    componentProps:{
        dict:"bus_region,name,id",
        pidValue:"0",
    },
  },
  {
    label: '平台',
    field: 'platform',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_platform,name,id"
     },
  },
  {
    label: '流量(G)',
    field: 'traffic',
    component: 'InputNumber',
  },
  {
    label: '自动续费',
    field: 'autoRenew',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"auto_renew"
     },
  },
  {
    label: '状态',
    field: 'status',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"instance_status"
     },
  },
  {
    label: '所属账号',
    field: 'account',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_account,account,id"
     },
  },
  {
    label: '备注',
    field: 'remarks',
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
//子表单数据
//子表表格配置
export const busIpColumns: JVxeColumn[] = [
    {
      title: 'IP地址',
      key: 'ip',
      type: JVxeTypes.input,
      width:"200px",
      placeholder: '请输入${title}',
      defaultValue:'',
    },
    {
      title: '是否是主IP',
      key: 'isMain',
      type: JVxeTypes.inputNumber,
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