import {defHttp} from '/@/utils/http/axios';
import { useMessage } from "/@/hooks/web/useMessage";

const { createConfirm } = useMessage();

enum Api {
  list = '/depository/busPlatform/list',
  save='/depository/busPlatform/add',
  edit='/depository/busPlatform/edit',
  deleteOne = '/depository/busPlatform/delete',
  deleteBatch = '/depository/busPlatform/deleteBatch',
  importExcel = '/depository/busPlatform/importExcel',
  exportXls = '/depository/busPlatform/exportXls',
  busAccountList = '/depository/busPlatform/queryBusAccountByMainId',
  // busPlatformList = '/depository/busPlatform/queryPlatform',
  // listAccount = '/depository/busPlatform/queryPlatform',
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
 * 查询子表数据
 * @param params
 */
export const busAccountList = Api.busAccountList;

// export const getPlatformList = Api.busPlatformList;
//
// export const listAccount = Api.listAccount;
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

export const getAccount = (params) =>{
  return defHttp.get({url: Api.busAccountList, params});
}
