import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
  {
    title: '终端用户名',
    align:"center",
    dataIndex: 'finalUsername'
  },
  {
    title: '专线端口',
    align:"center",
    dataIndex: 'dedicatePort'
  },
  {
    title: 'IP地址',
    align:"center",
    dataIndex: 'ip'
  },
  {
    title: '场景',
    align:"center",
    dataIndex: 'scene_dictText'
  },
  {
    title: '端口',
    align:"center",
    dataIndex: 'port'
  },
  {
    title: '专线入口1',
    align:"center",
    dataIndex: 'entranceIp'
  },
  {
    title: '专线入口2',
    align:"center",
    dataIndex: 'entranceIp2'
  },
   {
    title: '协议',
    align:"center",
    dataIndex: 'protocol_dictText'
   },
  {
    title: '直连协议',
    align:"center",
    dataIndex: 'directProtocol'
  },
  {
    title: '连接状态',
    align:"center",
    dataIndex: 'connectStatus_dictText'
  },
  {
    title: '账号',
    align:"center",
    dataIndex: 'account'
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
    title: '主机',
    align:"center",
    dataIndex: 'host'
   },
   {
    title: '状态',
    align:"center",
    dataIndex: 'isAvailable_dictText'
   },
   {
    title: '订单ID',
    align:"center",
    dataIndex: 'orderId'
   },
   {
    title: '创建人',
    align:"center",
    dataIndex: 'createBy'
   },
   {
    title: '创建日期',
    align:"center",
    dataIndex: 'createTime'
   },
   {
    title: '到期时间',
    align:"center",
    dataIndex: 'expire'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
  {
    label: "终端用户名",
    field: 'finalUsername',
    component: 'Input',
    colProps: {span: 6},
  },
  {
    label: "专线端口",
    field: 'dedicatePort',
    component: 'Input',
    colProps: {span: 6},
  },
  {
    label: "IP地址",
    field: 'ip',
    component: 'JSearchSelect',
    componentProps:{
      dict:"bus_ip,ip,ip"
    },
    colProps: {span: 6},
  },
  {
    label: "场景",
    field: 'scene',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_scene,name,id"
    },
    colProps: {span: 6},
  },
  {
    label: "订单ID",
    field: 'orderId',
    component: 'Input',
    colProps: {span: 6},
  },
	{
      label: "协议",
      field: 'protocol',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_protocol,name,id"
      },
      colProps: {span: 6},
 	},
  {
    label: '直连协议',
    field: 'directProtocol',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_protocol,name,name"
    },
    colProps: { span: 6 },
  },
	{
      label: "端口",
      field: 'port',
      component: 'Input',
      colProps: {span: 6},
 	},
  {
    label: "专线入口",
    field: 'entranceIp',
    component: 'Input',
    colProps: {span: 6},
  },
	{
    label: "地区",
    field: 'region',
    component: 'JTreeSelect',
    componentProps:{
      dict:"bus_region,name,id",
      pidValue:"0",
    },
      colProps: {span: 6},
 	},
	{
      label: "平台",
      field: 'platform',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_platform,name,id"
      },
      colProps: {span: 6},
 	},
	{
      label: "主机",
      field: 'host',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "状态",
      field: 'isAvailable',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"is_available"
      },
      colProps: {span: 6},
 	},
	{
      label: "创建人",
      field: 'createBy',
      component: 'Input',
      colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '终端用户名',
    field: 'finalUsername',
    component: 'Input',
  },
  {
    label: "专线端口",
    field: 'dedicatePort',
    component: 'Input',
  },
  {
    label: 'IP地址',
    field: 'ip',
    component: 'Input',
  },
  {
    label: "场景",
    field: 'scene',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_scene,name,id"
    },
  },
  {
    label: '协议',
    field: 'protocol',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_protocol,name,id"
     },
  },
  {
    label: '直连协议',
    field: 'directProtocol',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_protocol,name,name"
    },
  },
  {
    label: '账号',
    field: 'account',
    component: 'Input',
  },
  {
    label: '密码',
    field: 'password',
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
    label: '主机',
    field: 'host',
    component: 'Input',
  },
  {
    label: '状态',
    field: 'isAvailable',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"is_available"
     },
  },
  {
    label: '订单ID',
    field: 'orderId',
    component: 'Input',
  },
  {
    label: '到期时间',
    field: 'expire',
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

export const formUpdateProtocolSchema: FormSchema[] = [
  // TODO 主键隐藏字段，目前写死为ID
  {
    label: '',
    field: 'ids',
    component: 'Input',
    show: false
  },
  {
    label: '直连协议',
    field: 'hop2Protocol',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'bus_protocol,name,name',
    },
  },
  {
    label: '',
    field: 'type',
    component: 'Input',
    show: false
  },

]

export const formReplaceIpSchema: FormSchema[] = [
  // TODO 主键隐藏字段，目前写死为ID
  {
    label: '',
    field: 'id',
    component: 'Input',
    show: false
  },
  {
    label: '地区',
    field: 'region',
    component: 'JTreeSelect',
    componentProps:{
      dict: 'bus_region,name,id',
      pidValue: '0',
    },
  },
  {
    label: '平台',
    field: 'platform',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'bus_platform,name,id',
    },
  },

]

export const formSwitchDedicatedSchema: FormSchema[] = [
  // TODO 主键隐藏字段，目前写死为ID
  {
    label: '',
    field: 'id',
    component: 'Input',
    show: false
  },
  {
    label: '订单号',
    field: 'orderId',
    component: 'Input',
    show: false
  },
    {
        label: '专线入口',
        field: 'entranceIp',
        component: 'JDictSelectTag',
        componentProps:{
            dictCode: 'bus_scene_dedicated,name,entrance_ip',
        },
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
