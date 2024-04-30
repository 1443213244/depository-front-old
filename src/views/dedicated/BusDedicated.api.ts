import {defHttp} from '/@/utils/http/axios';
import { useMessage } from "/@/hooks/web/useMessage";

const { createConfirm } = useMessage();

enum Api {
  list = '/depository/busDedicated/list',
  save='/depository/busDedicated/add',
  edit='/depository/busDedicated/edit',
  unbind = '/depository/busDedicated/unbind',
  bind = '/depository/busDedicated/bind',
  deleteOne = '/depository/busDedicated/delete',
  deleteBatch = '/depository/busDedicated/deleteBatch',
  importExcel = '/depository/busDedicated/importExcel',
  exportXls = '/depository/busDedicated/exportXls',
  restore = '/depository/busDedicated/restore',
  proxyTrafficControl = '/depository/busDedicated/proxyTrafficControl',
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
 * 解绑代理
 */
 export const unbind = (params,handleSuccess) => {
  return defHttp.get({url: Api.unbind, params}, {joinParamsToUrl: true}).then(() => {
    handleSuccess();
  });
}

/**
 * 恢复专线
 */
export const restore = (params) => {
  return defHttp.get({ url: Api.restore, params }, { joinParamsToUrl: true });
}

/**
 * 绑定代理
 */
 export const bind = (params) => {
  return defHttp.get({url: Api.bind, params}, {joinParamsToUrl: true});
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
/**
 * 用户专线流控设置
 * @param params
 */
export const proxyTrafficControl = (params) => {
  return defHttp.post({url: Api.proxyTrafficControl, params});
}
