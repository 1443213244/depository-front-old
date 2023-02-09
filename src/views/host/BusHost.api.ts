import {defHttp} from '/@/utils/http/axios';
import { useMessage } from "/@/hooks/web/useMessage";
import { handleError } from 'vue';

const { createConfirm } = useMessage();

enum Api {
  list = '/depository/busHost/list',
  save='/depository/busHost/add',
  edit='/depository/busHost/edit',
  deleteOne = '/depository/busHost/delete',
  deleteBatch = '/depository/busHost/deleteBatch',
  importExcel = '/depository/busHost/importExcel',
  exportXls = '/depository/busHost/exportXls',
  busIpList = '/depository/busHost/queryBusIpByMainId',
  openHost = '/depository/busHost/openHost',
  destroy = '/depository/busHost/destroy',
  manualDestroy = '/depository/busHost/manualDestroy',
  spugLogin = '/depository/busHost/spugLogin',
  soldOutOne = '/depository/busHost/soldOut',
  handleProxyTest = '/depository/busHost/testProxy',
  generateTestProxy = '/depository/busHost/generateTestProxy',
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
export const busIpList = Api.busIpList;
/**
 * 列表接口
 * @param params
 */
export const list = (params) =>
  defHttp.get({url: Api.list, params});


/**
 * 自动销毁单个
 */
export const destroy = (params, handleSuccess) => {
  return defHttp.get({ url: Api.destroy, params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

/**
 * 手动销毁单个
 */
export const manualDestroy = (params, handleSuccess) => {
  return defHttp.get({ url: Api.manualDestroy, params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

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

export const openHost = (params)=>{
  defHttp.post({url:Api.openHost, params})
}

export const generateTestProxy = (params, handleSuccess) => {
  return defHttp.post({ url: Api.generateTestProxy, params }).then(() => {
    handleSuccess();
  });
}

export const spuglogin = (params)=>{
  defHttp.post({url:Api.spugLogin, params})
}

/**
 * 主机下架
 */
export const soldOutOne = (params, handleSuccess) => {
  return defHttp.post({ url: Api.soldOutOne, params }).then(() => {
    handleSuccess();
  });
};

export const handleProxy = (params, handleSuccess) => {
  return defHttp.post({ url: Api.handleProxyTest, params }).then(() => {
    handleSuccess();
  });
};
