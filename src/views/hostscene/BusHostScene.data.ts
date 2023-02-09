import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
//列表数据
export const columns: BasicColumn[] = [
  {
    title: 'ID',
    align:"center",
    dataIndex: 'id'
  },
   {
    title: '主机ID',
    align:"center",
    dataIndex: 'hostId'
   },
   {
    title: '场景ID',
    align:"center",
    dataIndex: 'sceneId'
   },
  {
    title: '创建时间',
    align:"center",
    dataIndex: 'createBy'
  },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "主机ID",
      field: 'hostId',
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "场景ID",
      field: 'sceneId',
      component: 'Input',
      colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '主机ID',
    field: 'hostId',
    component: 'Input',
  },
  {
    label: '场景ID',
    field: 'sceneId',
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
