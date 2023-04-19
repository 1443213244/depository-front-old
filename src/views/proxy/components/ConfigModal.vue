<template>
  <a-modal v-model="visible" width="1080px" title="下载客户端配置文件" @ok="handleOk" @cancel="handleCancel"
    :confirm-loading="confirmLoading">
    <div class="mobel">
      <div class="wg" v-if="protocol === '1599695581498376194'">
        <div class="ios">
          ios客户端
          <a href="https://itunes.apple.com/us/app/wireguard/id1441195209?ls=1&mt=8">App Store</a>
        </div>
        <div class="andriond">
          Android客户端
          <a href="https://play.google.com/store/apps/details?id=com.wireguard.android">点我下载</a>
        </div>
        <div id="wg_qrcode"></div>
        <div class="windows">
          windows客户端
          <a href="https://download.wireguard.com/windows-client/wireguard-installer.exe">点我下载</a>
        </div>
        <div class="macos">
          mac os
          <a href="https://itunes.apple.com/us/app/wireguard/id1451685025?ls=1&mt=12">Apple Store</a>
        </div>
        <div class="box">
          <div class="config">
            <div>直播配置文件</div>
            <div id="item" @click="down(peer.key)"><a>点我下载</a>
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
        <div style="clear: both"></div>
      </div>
    </div>
    <div>
      <div class="gost" v-if="protocol != '1599695581498376194'">
        <div class="item">
          ios客户端
          <!--          </br>-->
          <a href="https://apps.apple.com/app/id932747118">点我下载</a>
          <div id="ios_qrcode">ios</div>
        </div>
        <br>
        <div class="item">
          android客户端
          <!--          </br>-->
          <a href="https://cowtransfer.com/s/9742ac34c8de47">点我下载</a>
          <div id="android_qrcode">android</div>
        </div>
        <br>
        <div class="item">
          windows客户端
<!--          </br>-->
          <a href="https://cowtransfer.com/s/e367d5e5b7df45">点我下载</a>
        </div>
          <code>gost -L :11111 -F {{ this.gostLink }}</code>
        <div style="clear: both"></div>
      </div>
    </div>
  </a-modal>
</template>

<script>
import { defHttp } from '/@/utils/http/axios';
import QRCode from 'qrcodejs2'
import { Base64 } from 'js-base64'

export default {
  name: 'ConfigModal',
  data() {
    return {
      ModalText: 'Content of the modal',
      visible: false,
      confirmLoading: false,
      protocol: '1514494936288194561',
      gostLink: '',
      peer: {
        ip: '',
        relay: '',
        port: 0,
        key: '',
        password: '',
        region:'',
        scene:'',
      },
      ips: [],
    }
  },
  methods: {
    showModal(record) {
      console.log(record)
      this.peer.ip = record.ip
      this.peer.port = record.port
      this.peer.relay = record.relayCode
      this.peer.key = record.account
      this.peer.password = record.password
      this.peer.region = record.regionCode_dictText
      this.peer.scene = record.bandwidthType_dictText
      this.protocol = record.protocol
      if (this.protocol === '1599695581498376194') {
        this.qrcode(this.peer.key);
      } else {
        this.android_qrcode(this.peer.key);
        this.ios_qrcode(this.peer.key);
      }

      this.visible = true
    },
    qrcode(key) {
      defHttp.get({url:'/servic/getpeerconf?ip=' + this.peer.ip + '&port=' + this.peer.port + '&relay=' + this.peer.relay + '&publiceKey=' + key+ '&password=' + this.peer.password}).then((res) => {
        document.getElementById('wg_qrcode').innerHTML = ''
        console.log("二维码:"+key)
        const qrcode = new QRCode('wg_qrcode', {
          text: res,
          colorDark: '#000',
          colorLight: '#fff',
        });
      })
    },
    android_qrcode(key) {
      defHttp.get({url : '/servic/getpeerconf?ip=' + this.peer.ip + '&port=' + this.peer.port + '&relay=' + this.peer.relay + '&publiceKey=' + key+ '&password=' + this.peer.password}).then((res) => {
        let link = res.split('://')
        if(link[0] != 'ss'){
          link = 'ss://'+Base64.encode('rc4-md5:gost')+'\@'+link[1].split('@')[1]+'?plugin=gost'+encodeURIComponent(';-F '+link[0]+'://'+this.peer.key+':'+this.peer.password+'@#SS_HOST:#SS_PORT')
        }else{
          link = 'ss://'+Base64.encode(this.peer.key+':'+this.peer.password)+'@'+link[1].split('@')[1]
        }

        document.getElementById('android_qrcode').innerHTML = ''
        this.gostLink = res
        const qrcode = new QRCode('android_qrcode', {
          text: link,
          colorDark: '#000',
          colorLight: '#fff',
        });
      })
    },
    ios_qrcode(key) {
      defHttp.get({url: '/servic/getpeerconf?ip=' + this.peer.ip + '&port=' + this.peer.port + '&relay=' + this.peer.relay + '&publiceKey=' + key+ '&password=' + this.peer.password}).then((res) => {
        let link = res.split('://')
        if (link[0] === 'socks5') {
           link = link[0] + '://'+ Base64.encode(link[1])
        } else {
           link ='relay://'+ Base64.encode(link[1])+'?obfs=none&gost=eyJyb3V0ZSI6Im10bHMifQ'
        }
        document.getElementById('ios_qrcode').innerHTML = ''
        const qrcode = new QRCode('ios_qrcode', {
          text: link,
          colorDark: '#000',
          colorLight: '#fff',
        });
      })
    },
    handleOk(e) {
      this.confirmLoading = true
      setTimeout(() => {
        this.visible = false
        this.confirmLoading = false
      }, 1000)
      // this.$router.go(0)
    },
    handleCancel() {
      this.visible = false
      // this.$router.go(0)
    },
  },
}
</script>

<style scoped>
.btn {
  margin-right: 17px;
}

.mobel {
  width: 256px;
}

.ios {
  width: 128px;
  float: left;
}

.andriond {
  width: 128px;
  float: right;
}

.windows {
  width: 128px;
  float: left;
}

.macos {
  width: 128px;
  float: right;
}

.box {
  margin-top: 50px;
  width: 256px;
}

.config {
  width: 128px;
  float: left;
}

.info {
  width: 128px;
  float: right;
}

.item {
  margin-top: 10px;
}

</style>
