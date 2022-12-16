import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '账单类型',
    align:"center",
    dataIndex: 'billType_dictText'
   },
   {
    title: '产品定价',
    align:"center",
    dataIndex: 'amount'
   },
   {
    title: '优惠金额',
    align:"center",
    dataIndex: 'discount'
   },
   {
    title: '实付金额',
    align:"center",
    dataIndex: 'paid'
   },
   {
    title: '订单号',
    align:"center",
    dataIndex: 'orderId_dictText'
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
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "账单类型",
      field: 'billType',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bill_type"
      },
      colProps: {span: 6},
 	},
	{
      label: "产品定价",
      field: 'amount',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "优惠金额",
      field: 'discount',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "实付金额",
      field: 'paid',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "订单号",
      field: 'orderId',
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"bus_order,id,id"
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
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '账单类型',
    field: 'billType',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bill_type"
     },
  },
  {
    label: '产品定价',
    field: 'amount',
    component: 'InputNumber',
  },
  {
    label: '优惠金额',
    field: 'discount',
    component: 'InputNumber',
  },
  {
    label: '实付金额',
    field: 'paid',
    component: 'InputNumber',
  },
  {
    label: '订单号',
    field: 'orderId',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"bus_order,id,id"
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
