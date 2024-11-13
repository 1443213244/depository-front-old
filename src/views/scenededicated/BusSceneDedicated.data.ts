import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
  {
    title: '专线名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '专线入口IP1',
    align:"center",
    dataIndex: 'entranceIp'
   },
   {
    title: '专线出口IP1',
    align:"center",
    dataIndex: 'exportIp'
   },
   {
    title: '专线入口IP2',
    align:"center",
    dataIndex: 'entranceIp2'
   },
   {
    title: '专线出口IP2',
    align:"center",
    dataIndex: 'exportIp2'
   },
   {
    title: '三方出口IP',
    align:"center",
    dataIndex: 'outerIp'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
  {
    title: '专线分类',
    align:"center",
    dataIndex: 'dedicatedType_dictText'
  },
  {
    title: '可用地区',
    align:"center",
    dataIndex: 'availableRegions_dictText'
  },
  {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
  },
  {
    title: '专线vps账号',
    align:"center",
    dataIndex: 'username'
  },
  {
    title: '专线vps账号',
    align:"center",
    dataIndex: 'password'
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
    title: '下载带宽(M)',
    align:"center",
    dataIndex: 'downRate'
  },
  {
    title: '下载突发带宽(M)',
    align:"center",
    dataIndex: 'downCeil'
  },
  {
    title: '下载突发时长(S)',
    align:"center",
    dataIndex: 'downDuration'
  },
  {
    title: '上传带宽(M)',
    align:"center",
    dataIndex: 'upRate'
  },
  {
    title: '上传突发带宽(M)',
    align:"center",
    dataIndex: 'upCeil'
  },
  {
    title: '上传突发时长(S)',
    align:"center",
    dataIndex: 'upDuration'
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
    label: '专线名称',
    field: 'name',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线名称!'},
          ];
     },
  },
  {
    label: '专线入口IP1',
    field: 'entranceIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线入口IP!'},
          ];
     },
  },
  {
    label: '专线出口IP1',
    field: 'exportIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线出口IP!'},
          ];
     },
  },
  {
    label: '专线入口IP2',
    field: 'entranceIp2',
    component: 'Input',
  },
  {
    label: '专线出口IP2',
    field: 'exportIp2',
    component: 'Input',
  },
  {
    label: '三方出口IP',
    field: 'outerIp',
    component: 'Input',
  },
  {
    label: '专线分类',
    field: 'dedicatedType',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"dedicated_type"
    },
  },
  {
    label: '可用地区',
    field: 'availableRegions',
    component: 'JSelectMultiple',
    componentProps:{
      dictCode:"bus_region,name,id"
    },
  },
  {
    label: "专线vps账号",
    field: "username",
    component: 'Input',
  },
  {
    label: "专线vps密码",
    field: "password",
    component: 'Input',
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
    label: '专线名称',
    field: 'name',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入专线名称!'},
          ];
     },
  },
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
    label: '下载带宽(M)',
    field: 'downRate',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入下载带宽(M)!'},
      ];
    },
  },
  {
    label: '下载突发带宽(M)',
    field: 'downCeil',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入下载突发带宽(M)!'},
      ];
    },
  },
  {
    label: '下载突发时长',
    field: 'downDuration',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入下载突发时长!'},
      ];
    },
  },
  {
    label: '上传带宽(M)',
    field: 'upRate',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入上传带宽(M)!'},
      ];
    },
  },
  {
    label: '上传突发带宽',
    field: 'upCeil',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入上传突发带宽(M)!'},
      ];
    },
  },
  {
    label: '上传突发时长',
    field: 'upDuration',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入上传突发时长!'},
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
