import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '专线入口IP',
    align:"center",
    dataIndex: 'entranceIp'
   },
   {
    title: '专线出口IP',
    align:"center",
    dataIndex: 'exportIp'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
   {
    title: '实际使用量',
    align:"center",
    dataIndex: 'userCount'
   },
   {
    title: '使用量限制',
    align:"center",
    dataIndex: 'userLimit'
   },
  {
    title: '顺序',
    align:"center",
    dataIndex: 'priority'
  },
  {
    title: '带宽',
    align:"center",
    dataIndex: 'rate'
  },
  {
    title: '突发带宽',
    align:"center",
    dataIndex: 'ceil'
  },
  {
    title: '突发时长',
    align:"center",
    dataIndex: 'duration'
  },
  {
    title: '流控是否启用',
    align:"center",
    dataIndex: 'trafficControlEnabled',
    customRender:({text}) => {
      return  render.renderSwitch(text, [{text:'是',value:'Y'},{text:'否',value:'N'}])
    },
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '专线入口IP',
    field: 'entranceIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线入口IP!'},
          ];
     },
  },
  {
    label: '专线出口IP',
    field: 'exportIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线出口IP!'},
          ];
     },
  },
  {
    label: '场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_scene,name,id"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入场景!'},
          ];
     },
  },
  {
    label: '实际使用量',
    field: 'userCount',
    component: 'InputNumber',
  },
  {
    label: '使用量限制',
    field: 'userLimit',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入使用量限制!'},
          ];
     },
  },
  {
    label: '顺序',
    field: 'priority',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入顺序!'},
      ];
    },
  },
  // {
  //   label: '带宽',
  //   field: 'rate',
  //   component: 'InputNumber',
  //   dynamicRules: ({model,schema}) => {
  //     return [
  //       { required: true, message: '请输入带宽!'},
  //     ];
  //   },
  // },
  // {
  //   label: '突发带宽',
  //   field: 'ceil',
  //   component: 'InputNumber',
  //   dynamicRules: ({model,schema}) => {
  //     return [
  //       { required: true, message: '请输入突发带宽!'},
  //     ];
  //   },
  // },
  // {
  //   label: '突发时长',
  //   field: 'duration',
  //   component: 'InputNumber',
  //   dynamicRules: ({model,schema}) => {
  //     return [
  //       { required: true, message: '请输入突发时长!'},
  //     ];
  //   },
  // },
  // {
  //   label: '流控是否启用',
  //   field: 'trafficControlEnabled',
  //   component: 'JSwitch',
  //   componentProps:{
  //   },
  // },
	// TODO 主键隐藏字段，目前写死为ID
	{
	  label: '',
	  field: 'id',
	  component: 'Input',
	  show: false
	},
];

//表单数据
export const formTrafficControlSchema: FormSchema[] = [
  {
    label: '专线入口IP',
    field: 'entranceIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入专线入口IP!'},
      ];
    },
    componentProps:{
      disabled: true,
    },
  },
  {
    label: '带宽',
    field: 'rate',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入带宽!'},
      ];
    },
  },
  {
    label: '突发带宽',
    field: 'ceil',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入突发带宽!'},
      ];
    },
  },
  {
    label: '突发时长',
    field: 'duration',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入突发时长!'},
      ];
    },
  },
  {
    label: '流控启用',
    field: 'trafficControlEnabled',
    component: 'JSwitch',
    componentProps:{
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
