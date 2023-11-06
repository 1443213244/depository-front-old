import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '代理标识',
    align:"center",
    dataIndex: 'proxyId'
   },
   {
    title: '代理端口',
    align:"center",
    dataIndex: 'port'
   },
   {
    title: '代理用户名',
    align:"center",
    dataIndex: 'username'
   },
   {
    title: '代理密码',
    align:"center",
    dataIndex: 'password'
   },
   {
    title: '代理协议',
    align:"center",
    dataIndex: 'protocol_dictText'
   },
   {
    title: '代理ip',
    align:"center",
    dataIndex: 'ip'
   },
   {
    title: '出售限制数量',
    align:"center",
    dataIndex: 'saleLimit'
   },
   {
    title: '已出售数量',
    align:"center",
    dataIndex: 'saleCount'
   },
   {
    title: '代理平台',
    align:"center",
    dataIndex: 'platform_dictText'
   },
   {
    title: '代理地区',
    align:"center",
    dataIndex: 'region_dictText'
   },
   {
    title: '使用场景',
    align:"center",
    dataIndex: 'scene_dictText'
   },
   {
    title: '所属平台账号',
    align:"center",
    dataIndex: 'account'
   },
   {
    title: '自动续费',
    align:"center",
    dataIndex: 'autoRenew_dictText'
   },
   {
    title: '备注',
    align:"center",
    dataIndex: 'remarks'
   },
  {
    title: '状态',
    align:"center",
    dataIndex: 'status_dictText'
  },
   {
    title: '开通时间',
    align:"center",
    dataIndex: 'startTime'
   },
   {
    title: '到期时间',
    align:"center",
    dataIndex: 'endTime'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '代理标识',
    field: 'proxyId',
    component: 'Input',
  },
  {
    label: '代理端口',
    field: 'port',
    component: 'Input',
  },
  {
    label: '代理用户名',
    field: 'username',
    component: 'Input',
  },
  {
    label: '代理密码',
    field: 'password',
    component: 'Input',
  },
  {
    label: '代理协议',
    field: 'protocol',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'bus_protocol,name,id',
    },
  },
  {
    label: '代理ip',
    field: 'ip',
    component: 'Input',
  },
  {
    label: '出售限制数量',
    field: 'saleLimit',
    component: 'Input',
  },
  {
    label: '已出售数量',
    field: 'saleCount',
    component: 'Input',
  },
  {
    label: '代理平台',
    field: 'platform',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'bus_platform,name,id',
    },
  },
  {
    label: '代理地区',
    field: 'region',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'bus_region,name,id',
    },
  },
  {
    label: '使用场景',
    field: 'scene',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'bus_scene,name,id',
    },
  },
  {
    label: '所属平台账号',
    field: 'account',
    component: 'Input',
  },
  {
    label: '自动续费',
    field: 'autoRenew',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'auto_renew',
    },
  },
  {
    label: '备注',
    field: 'remarks',
    component: 'Input',
  },
  {
    label: '开通时间',
    field: 'startTime',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: '到期时间',
    field: 'endTime',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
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
