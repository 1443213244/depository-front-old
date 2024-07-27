import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: 'MAC地址',
    align:"center",
    dataIndex: 'mac'
   },
   {
    title: '远程端口',
    align:"center",
    dataIndex: 'port'
   },
   {
    title: '远程IP',
    align:"center",
    dataIndex: 'ip'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'scene_dictText'
   },
   {
    title: 'udp',
    align:"center",
    dataIndex: 'udp_dictText'
   },
   {
    title: '绑定代理',
    align:"center",
    dataIndex: 'ports'
   },
   {
    title: '设备状态',
    align:"center",
    dataIndex: 'onlineStatus_dictText'
   },
   {
    title: '最后在线时间',
    align:"center",
    dataIndex: 'onlineTime'
   },
   {
    title: '固件版本',
    align:"center",
    dataIndex: 'firmwareVersion'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "MAC地址",
      field: 'mac',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "远程端口",
      field: 'port',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "远程IP",
      field: 'ip',
      component: 'Input',
      colProps: {span: 6},
 	},
  {
    label: "场景",
    field: 'scene',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"scene"
    },
    colProps: {span: 6},
 },
 {
  label: "udp",
  field: 'udp',
  component: 'JDictSelectTag',
  componentProps:{
    dictCode:"is_open"
  },
  colProps: {span: 6},
},
{
  label: "绑定代理",
  field: 'ports',
  component: 'Input',
  colProps: {span: 6},
},
	{
      label: "设备状态",
      field: 'onlineStatus',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"is_online"
      },
      colProps: {span: 6},
 	},
	{
      label: "最后在线时间",
      field: 'onlineTime',
      component: 'DatePicker',
      componentProps: {
         showTime:true,
         valueFormat: 'YYYY-MM-DD HH:mm:ss'
       },
      colProps: {span: 6},
 	},
   {
    label: "固件版本",
    field: 'firmwareVersion',
    component: 'Input',
    colProps: {span: 6},
 },
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: 'MAC地址',
    field: 'mac',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入MAC地址!'},
          ];
     },
  },
  {
    label: '远程端口',
    field: 'port',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入远程端口!'},
          ];
     },
  },
  {
    label: '远程IP',
    field: 'ip',
    defaultValue: "148.135.103.114",
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入远程IP!'},
          ];
     },
  },
  {
    label: '场景',
    field: 'scene',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"scene"
     },
  },
  {
    label: 'udp',
    field: 'udp',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"is_open"
     },
  },

  {
    label: '绑定代理',
    field: 'ports',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入代理端口,多个代理已逗号隔开!'},
          ];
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