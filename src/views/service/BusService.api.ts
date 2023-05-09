import {defHttp} from '/@/utils/http/axios';
import { useMessage } from "/@/hooks/web/useMessage";

const { createConfirm } = useMessage();

enum Api {
  list = '/org.jeecg.modules.depository/busService/list',
  save='/org.jeecg.modules.depository/busService/add',
  edit='/org.jeecg.modules.depository/busService/edit',
  deleteOne = '/org.jeecg.modules.depository/busService/delete',
  finishService = '/org.jeecg.modules.depository/busService/finishService',
  cancelReserve = '/org.jeecg.modules.depository/busService/cancelReserve',
  deleteBatch = '/org.jeecg.modules.depository/busService/deleteBatch',
  importExcel = '/org.jeecg.modules.depository/busService/importExcel',
  exportXls = '/org.jeecg.modules.depository/busService/exportXls',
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

export const finishService = (params,handleSuccess) => {
  return defHttp.post({url: Api.finishService, params}, {joinParamsToUrl: true}).then(() => {
    handleSuccess();
  });
}

export const cancelReserve = (params,handleSuccess) => {
  return defHttp.post({url: Api.cancelReserve, params}, {joinParamsToUrl: true}).then(() => {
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
      return defHttp.delete({url: Api.deleteBatch, data: params}, {joinParamsToUrl: true}).then(() => {
        handleSuccess();
      });
    }
  });
}
/**
 * 保存或者更新
 * @param params
 */
export const saveOrUpdate = (params, isUpdate) => {
  let url = isUpdate ? Api.edit : Api.save;
  return defHttp.post({url: url, params});
}
