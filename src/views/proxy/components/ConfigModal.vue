<template>
  <a-modal v-model:visible="visible" title="配置文件" @ok="handleOk" @cancel="handleCancel" width="800px">
    <div class="box">
      <div class="wg" v-if="protocol === '1597084999450202113'">
        <div class="item">
          <div class="text">
            WG专线二维码
            <qrcode :value="original" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
          </div>
          <div class="text">
            WG直连二维码
            <qrcode :value="originalDirect" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
          </div>
        </div>
        <div class="ios">
          ios客户端
          <br>
          <a href="https://itunes.apple.com/us/app/wireguard/id1441195209?ls=1&mt=8">App Store</a>
        </div>
        <a-divider />
        <div class="andriond">
          Android客户端
          <br>
          <a href="https://play.google.com/store/apps/details?id=com.wireguard.android">点我下载</a>
        </div>
        <a-divider />
        <div class="windows">
          windows客户端
          <br>
          <a href="https://download.wireguard.com/windows-client/wireguard-installer.exe">点我下载</a>
        </div>
        <a-divider />
        <div class="macos">
          mac os
          <br>
          <a href="https://itunes.apple.com/us/app/wireguard/id1451685025?ls=1&mt=12">Apple Store</a>
        </div>
        <a-divider />
        <div class="configBox">
          <div class="config">
            <div>直播配置文件</div>
            <div id="item" @click="downloadFile"><a>点我下载</a>
            </div>
          </div>
          <a-divider />
          <div class="info">
            <p>
              配置文件功能等同与二维码
              主要供PC端和无人直播使用
              <span style="color:red">无论哪种方式，只能在一个
                终端上开启，否则线路异常</span>
            </p>
          </div>
        </div>
      </div>
      <div class="gost" v-if="protocol !== '1597084999450202113'">
        ios客户端
        <a href="https://apps.apple.com/app/id932747118">点我下载</a>
        <div class="item">
          <div class="text">
            ios专线二维码
            <qrcode :value="ios_qrcode" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
          </div>
          <div class="text">
            ios直连二维码
            <qrcode :value="ios_direct_qrcode" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
          </div>
        </div>
        android客户端
        <a href="https://cowtransfer.com/s/9742ac34c8de47">点我下载</a>
        <div class="item">
          <div class="text">
            android专线二维码
            <qrcode :value="andriond_qrcode" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
          </div>
          <div class="text">
            android直连二维码
            <qrcode :value="android_direct_qrcode" :size="255" :fg-color="'#F00'" :bg-color="'#0F0'" />
          </div>
        </div>
        <div class="item">
          windows客户端
          <!--          </br>-->
          <a href="https://cowtransfer.com/s/e367d5e5b7df45">点我下载</a>
        </div>
        <code>gost -L :11111 -F {{ original }}</code>
        <hr />
        直连配置
        <div class="text">
          <code>gost -L :11111 -F {{ originalDirect }}</code>
        </div>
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
    const currentRecord = ref<any>();
    const original = ref<String>('');
    const originalDirect = ref<String>('');
    const andriond_qrcode = ref<String>('');
    const android_direct_qrcode = ref<String>('');
    const ios_qrcode = ref<String>('');
    const ios_direct_qrcode = ref<String>('');
    const protocol = ref<String>('');
    const visible = ref<boolean>(false);
    watch(() => props.show, (newVale, oldVale) => {
      visible.value = newVale;
      if (newVale === true) {
        getServer(props.record);
      }
    })

    async function getServer(record) {
      currentRecord.value = record;
      protocol.value = record.protocol;
      let orderId = 'null';
      if (record.orderId !== null) {
        orderId = record.orderId
      }
      let params = { ip: record.ip, publicKey: record.account, passwd: record.password, orderId: orderId };
      let res = await defHttp.get({ url: "/depository/busProxy/getpeerconf1", params });
      original.value = res.dedicatedConfig;
      originalDirect.value = res.directConfig;
      if (record.protocol != '1597084999450202113') {
        let link = res.dedicatedConfig.split('://')
        let directLink = res.directConfig.split('://')
        switch (link[0]) {
          case 'relay+mtls':
            andriond_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + link[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + link[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_qrcode.value = 'relay://' + Base64.encode(link[1]) + '?obfs=none&gost=eyJyb3V0ZSI6Im10bHMifQ'
            break;
          case 'relay+tls':
            andriond_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + link[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + link[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_qrcode.value = 'relay://' + Base64.encode(link[1]) + '?obfs=none&gost=eyJyb3V0ZSI6InRscyJ9'
            break;
          case 'socks5+tls':
            andriond_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + link[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + link[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_qrcode.value = 'ssocks://' + Base64.encode(link[1]) + '?obfs=none&allowInsecure=1'
            break;
          case 'ss':
            andriond_qrcode.value = 'ss://' + Base64.encode(record.account + ':' + record.password) + '@' + link[1].split('@')[1]
            ios_qrcode.value = link[0] + '://' + Base64.encode(link[1])
            break;
          default:
            andriond_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + link[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + link[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_qrcode.value = link[0] + '://' + Base64.encode(link[1])
            break;
        }

        switch (directLink[0]) {
          case 'relay+mtls':
            android_direct_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + directLink[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + directLink[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_direct_qrcode.value = 'relay://' + Base64.encode(directLink[1]) + '?obfs=none&gost=eyJyb3V0ZSI6Im10bHMifQ'
            break;
          case 'relay+tls':
            android_direct_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + directLink[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + directLink[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_direct_qrcode.value = 'relay://' + Base64.encode(directLink[1]) + '?obfs=none&gost=eyJyb3V0ZSI6InRscyJ9'
            break;
          case 'socks5+tls':
            android_direct_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + directLink[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + directLink[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_direct_qrcode.value = 'ssocks://' + Base64.encode(directLink[1]) + '?obfs=none&allowInsecure=1'
            break;
          case 'ss':
            android_direct_qrcode.value = 'ss://' + Base64.encode(record.account + ':' + record.password) + '@' + directLink[1].split('@')[1];
            ios_direct_qrcode.value = directLink[0] + '://' + Base64.encode(directLink[1])
            break;
          default:
            android_direct_qrcode.value = 'ss://' + Base64.encode('rc4-md5:gost') + '\@' + directLink[1].split('@')[1] + '?plugin=gost' + encodeURIComponent(';-F ' + directLink[0] + '://' + record.account + ':' + record.password + '@#SS_HOST:#SS_PORT')
            ios_direct_qrcode.value = directLink[0] + '://' + Base64.encode(directLink[1])
            break;
        }
      }
    }

    function downloadFile() {
      let content = original.value;
      let blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      console.log(currentRecord.value.account)
      saveAs(blob, currentRecord.value.account + '.conf');
    }

    const handleOk = (e: MouseEvent) => {
      visible.value = false;
      emit('ok');
    };

    const handleCancel = (e: MouseEvent) => {
      visible.value = false;
      emit('ok');
    };
    return {
      visible,
      currentRecord,
      protocol,
      original,
      originalDirect,
      andriond_qrcode,
      android_direct_qrcode,
      ios_qrcode,
      ios_direct_qrcode,
      getServer,
      downloadFile,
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
}

.wg {
  width: 200px;
  margin: 0 auto;
}

.item {
  display: flex;
  width: 200px;
  margin: 0 auto;
}

.text {
  flex: 0;
}
</style>

