import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '区域名称',
    align: 'center',
    dataIndex: 'name'
   },
   {
    title: '父级节点',
    align: 'center',
    dataIndex: 'pid_dictText'
   },
   {
    title: '是否有子节点',
    align: 'center',
    dataIndex: 'hasChild'
   },
   {
    title: '编码',
    align: 'center',
    dataIndex: 'code'
   },
   {
    title: '是否有直播资源',
    align: 'center',
    dataIndex: 'isLive'
   },
  {
    title: '是否有养号资源',
    align: 'center',
    dataIndex: 'isFoster'
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '区域名称',
    field: 'name',
    component: 'Input',
  },
  {
    label: '父级节点',
    field: 'pid',
    component: 'JTreeSelect',
    componentProps: {
      dict: "bus_region,name,id",
      pidField: "pid",
      pidValue: "0",
      hasChildField: "has_child",
    },
  },
  {
    label: '是否有子节点',
    field: 'hasChild',
    component: 'Input',
  },
  {
    label: '编码',
    field: 'code',
    component: 'Input',
  },
  {
    label: '是否有直播资源',
    field: 'isLive',
    component: 'Input',
  },
  {
    label: '是否有养号资源',
    field: 'isFoster',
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
