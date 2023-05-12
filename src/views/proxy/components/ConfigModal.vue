<template>
  <a-modal v-model:visible="visible" title="Basic Modal" @ok="handleOk" @cancel="handleCancel" width="800px">
    <div class="box">
      <div class="wg" v-if="protocol === '1599695581498376194'">
        <qrcode :value="link" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
        <div class="ios">
          ios客户端
          <a-divider />
          <a href="https://itunes.apple.com/us/app/wireguard/id1441195209?ls=1&mt=8">App Store</a>
        </div>
        <div class="andriond">
          Android客户端
          <a-divider />
          <a href="https://play.google.com/store/apps/details?id=com.wireguard.android">点我下载</a>
        </div>
        <div class="windows">
          windows客户端
          <a-divider />
          <a href="https://download.wireguard.com/windows-client/wireguard-installer.exe">点我下载</a>
        </div>
        <div class="macos">
          mac os
          <a-divider />
          <a href="https://itunes.apple.com/us/app/wireguard/id1451685025?ls=1&mt=12">Apple Store</a>
          <a-divider />
        </div>
        <div class="box">
          <div class="config">
            <div>直播配置文件</div>
            <!-- <div id="item" @click="down(peer.key)"><a>点我下载</a> -->
          </div>
        </div>
        <div class="info">
          <p>
            配置文件功能等同与二维码
            主要供PC端和无人直播使用
            <span style="color:red">无论哪种方式，只能在一个
              终端上开启，否则线路异常</span>
          </p>
        </div>
      </div>
      <div class="gost" v-if="protocol != '1599695581498376194'">
        <div class="item">
          ios客户端
          <!--          </br>-->
          <a href="https://apps.apple.com/app/id932747118">点我下载</a>
          <qrcode :value="link" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
        </div>
        <br>
        <div class="item">
          android客户端
          <!--          </br>-->
          <a href="https://cowtransfer.com/s/9742ac34c8de47">点我下载</a>
          <qrcode :value="link" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
        </div>
        <br>
        <div class="item">
          windows客户端
          <!--          </br>-->
          <a href="https://cowtransfer.com/s/e367d5e5b7df45">点我下载</a>
        </div>
        <code>gost -L :11111 -F {{ link }}</code>
        <div style="clear: both"></div>
      </div>
    </div>
  </a-modal>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from 'vue';
import { defHttp } from '/@/utils/http/axios';
import Qrcode from '/@/components/Qrcode/src/Qrcode.vue';
import { saveAs } from 'file-saver';
import { Base64 } from 'js-base64';

export default defineComponent({
  props: {
    show: { type: Boolean, default: false },
    record: { type: Object }
  },
  components: {
    Qrcode
  },
  setup(props, { emit }) {
    const link = ref<String>('');
    const protocol = ref<String>('');
    const visible = ref<boolean>(false);
    watch(() => props.show, (newVale, oldVale) => {
      visible.value = newVale;
      if (newVale === true) {
        getServer(props.record);
      }
    })

    async function getServer(record) {
      protocol.value = record.protocol;
      let params = { ip: record.ip, publicKey: record.account, passwd: record.password };
      let res = await defHttp.get({ url: "/depository/busProxy/getpeerconf1", params });
      link.value = res;
      console.log(protocol);
    }

    const handleOk = (e: MouseEvent) => {
      visible.value = false;
      emit('ok');
    };

    const handleCancel = (e: MouseEvent) => {
      console.log(e);
      visible.value = false;
    };
    return {
      visible,
      protocol,
      link,
      getServer,
      handleOk,
      handleCancel
    };
  },
});
</script>
<style scoped>
.box {
  width: 600px;
  margin: 0 auto;
};
.item {width: 200px; margin: 0 auto;}
</style>

