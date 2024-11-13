import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { render } from '/@/utils/common/renderUtils';//列表数据
export const columns: BasicColumn[] = [
   {
    title: '入口IP1',
    align:"center",
    dataIndex: 'entranceIp'
   },
   {
    title: '出口IP1',
    align:"center",
    dataIndex: 'exportIp'
   },
   {
    title: '入口IP2',
    align:"center",
    dataIndex: 'entranceIp2'
   },
   {
    title: '出口IP2',
    align:"center",
    dataIndex: 'exportIp2'
   },
   {
    title: '端口',
    align:"center",
    dataIndex: 'port'
   },
   {
    title: '场景',
    align:"center",
    dataIndex: 'sceneId_dictText'
   },
   {
    title: '绑定代理',
    align:"center",
    dataIndex: 'proxyId_dictText'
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
   {
    title: '状态',
    align:"center",
    dataIndex: 'status_dictText'
   },
  {
    title: '下载带宽(M)',
    align:"center",
    dataIndex: 'bw'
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
	{
      label: "入口IP1",
      field: 'entranceIp',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "出口IP1",
      field: 'exportIp',
      component: 'Input',
      colProps: {span: 6},
 	},
   {
    label: "入口IP2",
    field: 'entranceIp2',
    component: 'Input',
    colProps: {span: 6},
 },
{
    label: "出口IP2",
    field: 'exportIp2',
    component: 'Input',
    colProps: {span: 6},
 },
	{
      label: "专线端口",
      field: 'port',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "下载带宽(M)",
      field: 'bw',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "场景",
      field: 'sceneId',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_scene,name,id"
      },
      colProps: {span: 6},
 	},
	{
      label: "绑定代理",
      field: 'proxyId',
      component: 'JSearchSelect',
      componentProps:{
        dict:"bus_proxy,ip,id"
      },
      colProps: {span: 6},
 	},
	{
      label: "创建人",
      field: 'createBy',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "创建日期",
      field: 'createTime',
      component: 'DatePicker',
      componentProps: {
         showTime:true,
         valueFormat: 'YYYY-MM-DD HH:mm:ss'
       },
      colProps: {span: 6},
 	},
     {
      label: "到期时间",
      field: "expire",
      component: 'RangePicker',
      componentProps: {
          showTime:true
      },
      colProps: {span: 6},
	},
	{
      label: "状态",
      field: 'status',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"is_available"
      },
      colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '入口IP1',
    field: 'entranceIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入入口IP1!'},
          ];
     },
  },
  {
    label: '出口IP1',
    field: 'exportIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入出口IP1!'},
          ];
     },
  },
  {
    label: '入口IP2',
    field: 'entranceIp',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入入口IP2!'},
          ];
     },
  },
  {
    label: '出口IP2',
    field: 'exportIp2',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入出口IP2!'},
          ];
     },
  },
  {
    label: '端口',
    field: 'port',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入端口!'},
      ];
    },
  },
  // {
  //   label: '下载带宽(M)',
  //   field: 'bw',
  //   component: 'InputNumber',
  //   dynamicRules: ({model,schema}) => {
  //         return [
  //                { required: true, message: '请输入带宽(M)!'},
  //         ];
  //    },
  // },
  {
    label: '场景',
    field: 'sceneId',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_scene,name,id"
     },
  },
  {
    label: '绑定代理',
    field: 'proxyId',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_proxy,ip,id"
     },
  },
  {
    label: '到期时间',
    field: 'expire',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入到期时间!'},
          ];
     },
  },
  {
    label: '状态',
    field: 'status',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"is_available"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入状态!'},
          ];
     },
  },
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
  //   dynamicRules: ({model,schema}) => {
  //     return [
  //       { required: true, message: '请输入流控是否启用!'},
  //     ];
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

export const formRestoreSchema: FormSchema[] = [
  {
    label: '专线地址',
    field: 'serverNumber',
    component: 'Input',
    componentProps: {
      placeholder: '请输入专线地址，例如yh03.cloud2345.com',
    },
  }
]

export const formTrafficControlSchema: FormSchema[] = [
  {
    label: '端口',
    field: 'port',
    component: 'InputNumber',
    componentProps: { disabled: true },
  },
  {
    label: '下载带宽(M)',
    field: 'bw',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入带宽(M)!'},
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
    label: '下载突发时长(S)',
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
        { required: true, message: '上传带宽(M)!'},
      ];
    },
  },
  {
    label: '上传突发带宽(M)',
    field: 'upCeil',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入突发带宽(M)!'},
      ];
    },
  },
  {
    label: '上传突发时长(S)',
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
    dynamicRules: ({model,schema}) => {
      return [
        { required: true, message: '请输入流控是否启用!'},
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
  {
    label: '',
    field: 'proxyId',
    component: 'Input',
    show: false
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
