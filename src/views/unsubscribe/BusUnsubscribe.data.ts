import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '代理IP',
    align:"center",
    dataIndex: 'proxy'
   },
   {
    title: '账号',
    align:"center",
    dataIndex: 'account'
   },
   {
    title: '专线端口',
    align:"center",
    dataIndex: 'dedicated'
   },
   {
    title: '代理消费金额',
    align:"center",
    dataIndex: 'proxyAmount'
   },
   {
    title: '专线消费金额',
    align:"center",
    dataIndex: 'dedicatedAmount'
   },
   {
    title: '总消费金额',
    align:"center",
    dataIndex: 'amount'
   },
   {
    title: '订单实付金额',
    align:"center",
    dataIndex: 'paid'
   },
   {
    title: '退款金额',
    align:"center",
    dataIndex: 'refund'
   },
   {
    title: '状态',
    align:"center",
    dataIndex: 'status_dictText'
   },
   {
    title: '订单号',
    align:"center",
    dataIndex: 'orderId'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "代理IP",
      field: 'proxy',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "账号",
      field: 'account',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "专线端口",
      field: 'dedicated',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "代理消费金额",
      field: 'proxyAmount',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "专线消费金额",
      field: 'dedicatedAmount',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "总消费金额",
      field: 'amount',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "订单实付金额",
      field: 'paid',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "退款金额",
      field: 'refund',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "状态",
      field: 'status',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"unsubscribe_status"
      },
      colProps: {span: 6},
 	},
	{
      label: "订单号",
      field: 'orderId',
      component: 'Input',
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
    label: '代理IP',
    field: 'proxy',
    component: 'Input',
  },
  {
    label: '账号',
    field: 'account',
    component: 'Input',
  },
  {
    label: '专线端口',
    field: 'dedicated',
    component: 'Input',
  },
  {
    label: '代理消费金额',
    field: 'proxyAmount',
    component: 'InputNumber',
  },
  {
    label: '专线消费金额',
    field: 'dedicatedAmount',
    component: 'InputNumber',
  },
  {
    label: '总消费金额',
    field: 'amount',
    component: 'InputNumber',
  },
  {
    label: '订单实付金额',
    field: 'paid',
    component: 'InputNumber',
  },
  {
    label: '退款金额',
    field: 'refund',
    component: 'InputNumber',
  },
  {
    label: '状态',
    field: 'status',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"unsubscribe_status"
     },
  },
  {
    label: '订单号',
    field: 'orderId',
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



/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}