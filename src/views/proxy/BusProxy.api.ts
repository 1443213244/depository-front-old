import {defHttp} from '/@/utils/http/axios';
import { useMessage } from "/@/hooks/web/useMessage";

const { createConfirm } = useMessage();

enum Api {
  list = '/depository/busProxy/list',
  save='/depository/busProxy/add',
  edit='/depository/busProxy/edit',
  unbound = '/depository/busProxy/unbound',
  testOne = '/depository/busProxy/test',
  deleteOne = '/depository/busProxy/delete',
  deleteBatch = '/depository/busProxy/deleteBatch',
  updateConfig = '/depository/busProxy/updateConfig',
  updateConfigBatch = '/depository/busProxy/updateConfigBatch',
  switchDedicated = '/depository/busProxy/switchDedicated',
  importExcel = '/depository/busProxy/importExcel',
  exportXls = '/depository/busProxy/exportXls',
  replace = '/depository/busProxy/changeProxy1',
  replaceQRCode = '/depository/busProxy/replaceQRCode',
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

export const unbound = (params) =>{
  return defHttp.get({url: Api.unbound, params},{joinParamsToUrl: true});
}

/**
 * 测试单个
 */
export const testOne = (params, handleSuccess) => {
  return defHttp.get({ url: Api.testOne, params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
}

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
 * 批量更新配置
 * @param params
 * @param handleSuccess
 */
export const batchUpdateConfig = (params) => {
  return defHttp.put({ url: Api.updateConfigBatch, data: params }, { joinParamsToUrl: true });
};

/**
 * 更换IP
 */
export const replaceIp = (params, handleSuccess) => {
  return defHttp.post({ url: Api.replace, params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

export const switchDedicated = (params) => {
  return defHttp.put({ url: Api.switchDedicated, data: params }, { joinParamsToUrl: true });
};

export const updateConfig = (params) => {
  return defHttp.put({ url: Api.updateConfig, data: params}, { joinParamsToUrl: true });
};

/**
 * 更换二维码
 */
export const replaceQRCode = (params, handleSuccess) => {
  return defHttp.put({ url: Api.replaceQRCode, params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

/**
 * 保存或者更新
 * @param params
 */
export const saveOrUpdate = (params, isUpdate) => {
  let url = isUpdate ? Api.edit : Api.save;
  return defHttp.post({url: url, params});
}
