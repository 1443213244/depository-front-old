import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import {JVxeTypes,JVxeColumn} from '/@/components/jeecg/JVxeTable/types';
// import {getAccount} from '/@/views/platform/BusPlatform.api';
// import { getPlatformList } from '/@/views/platform/BusPlatform.api';
// import { listAccount } from '/@/views/platform/BusPlatform.api';
// const platformOptions = await getPlatformList;
// const accountOptionsData = await listAccount;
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
    title: '平台',
    align:"center",
    dataIndex: 'platform_dictText'
   },
   {
    title: '地区',
    align:"center",
    dataIndex: 'region_dictText'
   },
   {
    title: '所属账号',
    align:"center",
    dataIndex: 'account_dictText'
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
    title: '已出售IP代理数',
    align:"center",
    dataIndex: 'ipCount'
  },
   {
    title: '已使用流量',
    align:"center",
    dataIndex: 'used'
   },
   {
    title: '流量上限',
    align:"center",
    dataIndex: 'traffic'
   },
   {
    title: '使用场景',
    align:"center",
    dataIndex: 'scene_dictText'
   },
   {
    title: '开通方式',
    align:"center",
    dataIndex: 'remarks'
   },
  {
    title: '创建人',
    align:"center",
    dataIndex: 'createBy'
  },
   {
    title: '购买日期',
    align:"center",
    dataIndex: 'createTime',
    customRender:({text}) =>{
      return !text?"":(text.length>10?text.substr(0,10):text)
    },
   },
   {
    title: '到期时间',
    align:"center",
    dataIndex: 'expire',
    customRender:({text}) =>{
      return !text?"":(text.length>10?text.substr(0,10):text)
    },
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
    label: "状态",
    field: "status",
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"instance_status"
    },
    colProps: {span: 6},
  },
  {
    label: "使用场景",
    field: "scene",
    component: 'JDictSelectTag',
    componentProps:{
      dictCode:"bus_scene,name,id"
    },
    colProps: {span: 6},
  },
  {
    label: '地区',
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
      field: "platform",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_platform,name,id"
      },
      colProps: {span: 6},
 	},
  {
    label: "已出售IP代理数",
    field: "ipCount",
    component: 'InputNumber',
    colProps: {span: 6},
  },
	{
      label: "所属账号",
      field: "account",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_account,account,id"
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
      label: "购买日期",
      field: "createTime",
      component: 'RangePicker',
      colProps: {span: 6},
	},
     {
      label: "到期时间",
      field: "expire",
      component: 'RangePicker',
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
    defaultValue: '22',
  },
  {
    label: 'root账号',
    field: 'username',
    component: 'Input',
    defaultValue: 'root',
  },
  {
    label: 'root密码',
    field: 'password',
    component: 'Input',
  },
  {
    label: '平台',
    field: 'platform',
    component: 'JSearchSelect',
    componentProps:{
        dict:"bus_platform,name,id"
     },
  },
  // {
  //   label: '平台',
  //   field: 'platform',
  //   component: 'Select',
  //   componentProps: ({ formModel, formActionType }) => {
  //     return {
  //       options: platformOptions,
  //       placeholder: '省份与城市联动',
  //       onChange: (e: any) => {
  //         console.log(e)
  //         let accountOptions = e == 1 ? accountOptionsData[platformOptions[0].id] : accountOptionsData[platformOptions[1].id];
  //         console.log(accountOptions)
  //         if (e === undefined) {
  //           accountOptions = [];
  //         }
  //         formModel.acccount = undefined; //  reset city value
  //         const { updateSchema } = formActionType;
  //         updateSchema({
  //           field: 'account',
  //           componentProps: {
  //             options: accountOptions,
  //           },
  //         });
  //       },
  //     };
  //   },
  // },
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
    label: '所属账号',
    field: 'account',
    component: 'JSearchSelect',
    componentProps:{
        dict:"bus_account,account,id"
     },
  },
  // {
  //   label: '所属账号',
  //   field: 'account',
  //   component: 'ApiSelect',
  //   componentProps: {
  //     api: getAccount,
  //     params: { id: 'platform' },
  //     labelField: 'account',
  //     valueField: 'id',
  //   },
  // },
  {
    label: '自动续费',
    field: 'autoRenew',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"auto_renew"
     },
  },
  // {
  //   label: '状态',
  //   field: 'status',
  //   component: 'JDictSelectTag',
  //   componentProps:{
  //       dictCode:"instance_status"
  //    },
  // },
  // {
  //   label: '已使用流量',
  //   field: 'used',
  //   component: 'InputNumber',
  // },
  {
    label: '流量上限(以GB为单位)',
    field: 'traffic',
    component: 'JDictSelectTag',
    componentProps:{
      dictCode: 'traffic_limit',
    }
  },
  {
    label: '使用场景',
    field: 'scene',
    component: 'JSelectMultiple',
    componentProps:{
        dictCode:"bus_scene,name,id"
     },
  },
  // {
  //   label: '开通方式',
  //   field: 'remarks',
  //   component: 'Input',
  // },
  {
    label: '购买时长',
    field: 'duration',
    component: 'JDictSelectTag',
    componentProps: {
      dictCode: 'bus_duration,duration,id',
    },
    ifShow: ({ values }) => {
      return values.autoRenew == 1;
    },
  },
  {
    label: '到期时间',
    field: 'expire',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      valueFormat: 'YYYY-MM-DD'
    },
    ifShow: ({ values }) => {
      return values.autoRenew == 0;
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
export const busIpColumns: JVxeColumn[] = [
    {
      title: 'IP地址',
      key: 'ip',
      type: JVxeTypes.input,
      placeholder: '请输入${title}',
      defaultValue:'',
    },
    {
      title: 'IP分类',
      key: 'isMain',
      type: JVxeTypes.select,
      options:[],
      dictCode:"is_main",
      placeholder: '请输入${title}',
      defaultValue:'1',
    },
  {
    title: '最多出售代理数量',
    key: 'saleLimit',
    type: JVxeTypes.input,
    placeholder: '请输入${title}',
    // defaultValue:'2',
  },
  {
    title: '已出售代理数量',
    key: 'saleCount',
    type: JVxeTypes.input,
    placeholder: '请输入${title}',
    defaultValue:'',
    disabled: true,
  },
  {
    title: '代理测试状态',
    key: 'status',
    type: JVxeTypes.select,
    options:[],
    dictCode:"proxy_status",
    placeholder: '请输入${title}',
    defaultValue:'2',
    disabled: true,
  }
  ]


/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
// 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
