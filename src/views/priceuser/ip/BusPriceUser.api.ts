import {defHttp} from '/src/utils/http/axios';
import { useMessage } from "/src/hooks/web/useMessage";

const { createConfirm } = useMessage();

enum Api {
  list = '/org.jeecg.modules.depository/busPriceUser/list',
  save='/org.jeecg.modules.depository/busPriceUser/add',
  edit='/org.jeecg.modules.depository/busPriceUser/edit',
  deleteOne = '/org.jeecg.modules.depository/busPriceUser/delete',
  deleteBatch = '/org.jeecg.modules.depository/busPriceUser/deleteBatch',
  authBatch = '/org.jeecg.modules.depository/busPriceUser/authBatch',
  discountBatch = '/org.jeecg.modules.depository/busPriceUser/discountBatch',
  importExcel = '/org.jeecg.modules.depository/busPriceUser/importExcel',
  exportXls = '/org.jeecg.modules.depository/busPriceUser/exportXls',
}
/**
 * 导出api
 * @param params
 */
export const getExportUrl = Api.exportXls;
/**
 * 导入api
 */
export const getImportUrl = Api.importExcel;
/**
 * 列表接口
 * @param params
 */
export const list = (params) =>
  defHttp.get({url: Api.list, params});

/**
 * 删除单个
 */
export const deleteOne = (params,handleSuccess) => {
  return defHttp.delete({url: Api.deleteOne, params}, {joinParamsToUrl: true}).then(() => {
    handleSuccess();
  });
}
/**
 * 批量删除
 * @param params
 */
export const batchDelete = (params, handleSuccess) => {
  createConfirm({
    iconType: 'warning',
    title: '确认删除',
    content: '是否删除选中数据',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({url: Api.authBatch, data: params}, {joinParamsToUrl: true}).then(() => {
        handleSuccess();
      });
    }
  });
}

/**
 * 批量授权
 * @param params
 */
export const batchAuth = (params, handleSuccess) => {
  createConfirm({
    iconType: 'warning',
    title: '确认授权',
    content: '是否授权选中数据',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.put({url: Api.authBatch, data: params}, {joinParamsToUrl: true}).then(() => {
        handleSuccess();
      });
    }
  });
}


/**
 * 批量设置折扣
 * @param params
 */
export const discountBatch = (params) => {
  return defHttp.put({ url: Api.discountBatch, params });
}

/**
 * 保存或者更新
 * @param params
 */
export const saveOrUpdate = (params, isUpdate) => {
  let url = isUpdate ? Api.edit : Api.save;
  return defHttp.post({url: url, params});
}
