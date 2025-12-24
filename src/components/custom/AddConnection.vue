<template>
  <div id="components-modal-demo-position">
    <a-button type="primary" @click="addConnection()" class="my-btn">
      <img :src="img('icon-add.png')" />
      <span class="leading-[20px]">Thêm kết nối</span>
    </a-button>
    <a-modal
      v-if="step === 1"
      v-model:open="modal1Visible"
      title="Thêm kết nối"
      centered
      class="my-modal1"
      :width="1146"
      :footer="null"
    >
      <div class="grid grid-cols-[1fr_4fr] gap-[8px] h-[712px]">
        <div
          class="bg-white w-full p-[16px] rounded-[16px] flex flex-col gap-[16px]"
        >
          <div
            @click="handleClick(item)"
            v-for="item in social"
            :key="item.key"
            class="p-[8px] w-full flex items-center gap-[12px] border border-[#E8EDF2] hover:bg-[#E8EDF2] cursor-pointer transition-colors duration-300 rounded-[8px]"
            :class="{ active: currentKey === item.key }"
          >
            <img :src="img(item.icon)" class="rounded-[9.6px]" />
            <span
              class="font-medium leading-[24px] text-[16px] text-[#000A2C]"
              >{{ item.name }}</span
            >
          </div>
        </div>
        <div class="bg-white w-full p-[16px] rounded-[16px] h-[712px] relative">
          <div class="text-[16px] font-medium leading-[24px]">
            Thêm tài khoản {{ currentName }}
          </div>
          <div class="w-full" v-if="currentKey === 'facebook'">
            <img
              :src="img('background-add-account.png')"
              class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            />
            <div
              class="flex flex-col items-center absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            >
              <div class="flex items-center gap-[24px]">
                <img :src="img('S-CRM.png')" alt="" />
                <img :src="img('icon-arrow-reload.png')" alt="" />
                <img
                  :src="img('facebook.png')"
                  class="w-[64px] h-[64px] rounded-[50%]"
                />
              </div>
              <div
                class="text-center mt-[32px] text-[18px] text-[#000A2C] leading-[28px] font-semibold"
              >
                Kết nối S-CRM với trang Facebook
              </div>
              <div
                class="text-center mt-[8px] text-[15px] text-[#7D91A6] leading-[20px] font-medium"
              >
                Kết nối các trang Facebook với S-CRM để quản lý tin nhắn với
                khách hàng
              </div>
              <Button
                style="padding: 0px 54px; margin-top: 44px"
                size="large"
                @click="loginFacebook"
              >
                <div class="flex items-center gap-[8px]">
                  <img
                    :src="img('icon-facebook.png')"
                    class="w-[20px] h-[20px] object-cover rounded-[6px]"
                  />
                  <span
                    class="text-[14px] font-medium leading-[20px] text-[#000A2C]"
                    >Kết nối lại với Facebook</span
                  >
                </div>
              </Button>
            </div>
          </div>
          <div v-else-if="currentKey === 'zalo'" class="mt-[30px]">
            <div
              class="flex items-center gap-[2px] border border-[#E8EDF2] rounded-[16px] bg-[#F9F8FC]"
            >
              <button
                @click="
                  selectedZalo = 'personal';
                  addConnectionZalo();
                "
                :class="selectedZalo === 'personal' ? 'activeZalo' : ''"
                class="m-[6px] w-full p-[6px_12px] rounded-[10px] border border-[#E8EDF2] text-[#000A2C] text-[14px] font-medium leading-[20px] border border-transparent hover:!border-[#4096ff] hover:cursor-pointer active:!border-[#0958d9] transition-all duration-300"
              >
                Zalo cá nhân
              </button>
              <button
                @click="selectedZalo = 'oa'"
                :class="selectedZalo === 'oa' ? 'activeZalo' : ''"
                class="m-[6px] w-full p-[6px_12px] rounded-[10px] text-[#000A2C] text-[14px] font-medium leading-[20px] border border-transparent hover:!border-[#4096ff] hover:cursor-pointer active:!border-[#0958d9] transition-all duration-300"
              >
                Zalo OA
              </button>
            </div>
            <div v-if="selectedZalo === 'personal'">
              <img
                :src="img('background-add-account.png')"
                class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
              />
              <div
                class="w-full h-full flex items-center justify-center mt-[88px]"
              >
                <div>
                  <div
                    class="p-[8px] w-[270px] h-[270px] border border-[#E8EDF2] rounded-[20px] relative overflow-hidden"
                  >
                    <div
                      v-if="loadingQR"
                      class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
                    >
                      <a-spin tip="Loading..." />
                    </div>
                    <div v-else>
                      <div>
                        <img class="w-[252px] h-[252px]" :src="qr" />

                        <div
                          class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-[7px] bg-white rounded-[50%]"
                        >
                          <img :src="img('icon-zalo.png')" />
                        </div>
                        <div
                          v-if="loadingSync"
                          class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-full h-full flex items-center justify-center bg-[rgba(0,0,0,0.4)]"
                        >
                          <a-spin tip="Đang xác thực..." class="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    class="mt-[24px] text-[#000A2C] text-[18px] font-semibold leading-[28px]"
                  >
                    Quét mã QR để kết nối với S-CRM
                  </div>
                  <div
                    class="flex items-center gap-[5px] mt-[12px] text-[#7D91A6] text-[14px] font-medium leading-[20px]"
                  >
                    1. Mở ứng dụng Zalo
                    <img :src="img('icon-zalo2.png')" alt="" /> trên di động
                  </div>
                  <div
                    class="flex items-center gap-[5px] mt-[13px] text-[#7D91A6] text-[14px] font-medium leading-[20px]"
                  >
                    2. Ở mục <img :src="img('icon-setting.png')" alt="" /> Cài
                    đặt, nhấn nút quét QR
                    <img :src="img('icon-QR-code.png')" alt="" />
                  </div>
                  <div
                    class="mt-[13px] text-[#7D91A6] text-[14px] font-medium leading-[20px]"
                  >
                    3. Quét mã QR để đăng nhập
                  </div>
                </div>
              </div>
            </div>
            <div v-else>
              <div
                class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
              >
                <img
                  :src="img('background-add-account.png')"
                  class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
                />
                <div class="flex flex-col items-center text-center">
                  <div class="flex items-center gap-[24px]">
                    <img :src="img('S-CRM.png')" alt="" />
                    <img :src="img('icon-arrow-reload.png')" alt="" />
                    <img :src="img('zaloOA.png')" alt="" />
                  </div>
                  <div
                    class="text-[#000A2C] text-[18px] font-semibold leading-[28px] mt-[32px]"
                  >
                    Kết nối S-CRM với tài khoản Zalo OA
                  </div>
                  <div
                    class="mt-[8px] text-[#7D91A6] text-[14px] leading-[20px] font-medium"
                  >
                    Zalo OA yêu cầu bạn phải mua gói
                    <span class="font-semibold text-[#000A2C]"
                      >OA nâng cao</span
                    >
                    hoặc
                    <span class="font-semibold text-[#000A2C]">OA Premium</span>
                    để có thể kết nối với S-CRM
                  </div>
                  <Button
                    style="padding: 0px 54px; margin-top: 24px"
                    size="large"
                  >
                    <div class="flex items-center gap-[8px]">
                      <img
                        :src="img('icon-zalo.png')"
                        class="w-[20px] h-[20px] object-cover rounded-[6px]"
                      />
                      <span
                        class="text-[14px] font-medium leading-[20px] text-[#000A2C]"
                        >Kết nối tài khoản Zalo OA</span
                      >
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div class="w-full" v-else>
            <img
              :src="img('background-add-account.png')"
              class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            />
            <div
              class="flex flex-col items-center absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            >
              <div class="flex items-center gap-[24px]">
                <img :src="img('S-CRM.png')" alt="" />
                <img :src="img('icon-arrow-reload.png')" alt="" />
                <img
                  :src="img('whatsapp.png')"
                  class="w-[64px] h-[64px] rounded-[50%]"
                />
              </div>
              <div
                class="text-center mt-[32px] text-[18px] text-[#000A2C] leading-[28px] font-semibold"
              >
                Kết nối S-CRM với WhatsApp Business API
              </div>
              <div
                class="text-center mt-[8px] text-[15px] text-[#7D91A6] leading-[20px] font-medium"
              >
                Kết nối các WhatsApp với S-CRM để quản lý tin nhắn với khách
                hàng
              </div>
              <Button style="padding: 0px 54px; margin-top: 44px" size="large">
                <div class="flex items-center gap-[8px]">
                  <img
                    :src="img('icon-whats-app.png')"
                    class="w-[20px] h-[20px] object-cover rounded-[6px]"
                  />
                  <span
                    class="text-[14px] font-medium leading-[20px] text-[#000A2C]"
                    >Kết nối WhatsApp Business</span
                  >
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </a-modal>
    <a-modal
      v-if="step === 2"
      v-model:open="modal2Visible"
      title="Thêm kết nối"
      centered
      :width="1098"
      class="my-modal2"
      @ok="handleOk"
      ok-text="Thêm kết nối"
      cancel-text="Hủy bỏ"
    >
      <div>
        <div
          class="flex items-center gap-[2px] border border-[#E8EDF2] rounded-[16px] bg-[#F9F8FC]"
        >
          <button
            @click="selected = 'fb'"
            :class="selected === 'fb' ? 'activeZalo' : ''"
            class="flex items-center gap-[8px] justify-center m-[6px] w-full p-[8px_12px] rounded-[10px] border border-[#E8EDF2] text-[#000A2C] text-[16px] font-medium leading-[24px] border border-transparent hover:!border-[#4096ff] hover:cursor-pointer active:!border-[#0958d9] transition-all duration-300"
          >
            <img
              :src="img('icon-facebook.png')"
              class="border border-white rounded-[6px] w-[24px] h-[24px] object-cover"
            />
            Kết nối Facebook
          </button>
          <button
            @click="selected = 'zalo'"
            :class="selected === 'zalo' ? 'activeZalo' : ''"
            class="flex items-center gap-[8px] justify-center m-[6px] w-full p-[8px_12px] rounded-[10px] text-[#000A2C] text-[16px] font-medium leading-[24px] border border-transparent hover:!border-[#4096ff] hover:cursor-pointer active:!border-[#0958d9] transition-all duration-300"
          >
            <img
              :src="img('icon-zalo.png')"
              class="border border-white rounded-[6px] w-[24px] h-[24px] object-cover"
            />
            Kết nối Zalo
          </button>
        </div>
        <div
          v-if="selected === 'fb'"
          class="mt-[40px]"
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
          "
        >
          <label
            v-for="fanpage in listfanpages"
            :key="fanpage.id"
            class="flex items-start justify-between p-[8px] border border-[#E8EDF2] rounded-[16px] hover:cursor-pointer"
          >
            <div class="flex items-center gap-[12px]">
              <img
                :src="fanpage.avatar"
                class="w-[50px] h-[50px] rounded-[8px]"
              />
              <div class="flex flex-col gap-[6px]">
                <div
                  class="text-[#000A2C] font-semibold text-[16px] leading-[24px]"
                >
                  {{ fanpage.name }}
                </div>
                <div
                  class="text-[14px] text-[#7D91A6] font-normal leading-[20px]"
                >
                  ID: {{ fanpage.id }}
                </div>
              </div>
            </div>
            <CheckBox v-model:checked="fanpage.checked" />
          </label>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, computed, watch } from "vue";
import { Button } from "ant-design-vue";
import { useStore } from "vuex";

const store = useStore();

const qr = ref("");
const checkStatusInterval = ref<any>(null);

const addConnection = () => {
  currentKey.value = "facebook";
  currentName.value = "Facebook";
  modal1Visible.value = true;
  step.value = 1;
};

const loadingQR = ref(false);

const loadingSync = ref(false);

const addConnectionZalo = async () => {
  qr.value = "";
  loadingQR.value = true;
  clearInterval(checkStatusInterval.value);
  (window as any).api({
    url: "/scrm/zalo/login-qr",
    method: "POST",
    auth: localStorage.getItem("access_token"),
  });

  const getQr = await (window as any).api({
    url: "/scrm/zalo/qr-image",
    method: "GET",
    auth: localStorage.getItem("access_token"),
  });
  if (getQr.success) {
    loadingQR.value = false;
    qr.value = getQr.image;
    checkStatusInterval.value = setInterval(async () => {
      const check = await (window as any).api({
        url: "/scrm/zalo/qr-status",
        method: "GET",
        auth: localStorage.getItem("access_token"),
      });

      console.log("CHECK STATUS:", check);

      if (check.status === "scanned") {
        loadingSync.value = true;
      }
      if (check.status === "completed") {
        clearInterval(checkStatusInterval.value);
        store.commit("setSyncFb", check.scanned_info);
        loadingSync.value = false;
        modal1Visible.value = false;
      }
    }, 1000);
  }
};

const handleOk = async () => {
  const fp = listfanpages.value.filter((item) => item.checked === true);
  if (fp.length === 0) {
    alert("Vui lòng chọn fanpage để thêm kết nối");
  } else {
    const res = await (window as any).api({
      url: "/scrm/chat/sync-facebook",
      method: "POST",
      data: {
        pageIds: fp.map((item: any) => String(item.id)),
        token: localStorage.getItem("fb_token"),
        client_id: "777689580698725",
      },
      auth: localStorage.getItem("access_token"),
    });

    if (res.success) {
      // API sync-facebook trả về success nhưng không có data pages
      // Cần gọi API list-social để lấy danh sách đã kết nối
      const resList = await (window as any).api({
        url: "/scrm/chat/list-social",
        method: "GET",
        auth: localStorage.getItem("access_token"),
      });
      if (resList.success) {
        store.commit("setSyncFb", resList.data);
        store.commit("setGroupPage", resList.groups);
        console.log(resList.data);
      }
    }

    modal2Visible.value = false;
    modal1Visible.value = false;
    console.log(res);
  }
};

const handleClick = (item: any) => {
  currentKey.value = item.key;
  currentName.value = item.name;
  if (item.key === "zalo" && selectedZalo.value === "personal") {
    addConnectionZalo();
  } else {
    if (checkStatusInterval.value) {
      clearInterval(checkStatusInterval.value);
    }
  }
};

const img = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const selected = ref("fb");
const step = ref(1);
const selectedZalo = ref("personal");
const currentKey = ref("facebook");
const currentName = ref("Facebook");

const modal1Visible = ref<boolean>(false);
const modal2Visible = ref<boolean>(false);

watch(modal1Visible, (newVal) => {
  if (!newVal) {
    if (checkStatusInterval.value) {
      clearInterval(checkStatusInterval.value);
    }
  }
});

watch(selectedZalo, (newVal) => {
  if (newVal !== "personal") {
    if (checkStatusInterval.value) {
      clearInterval(checkStatusInterval.value);
    }
  }
});

const social = [
  {
    key: "facebook",
    name: "Facebook",
    icon: "icon-facebook.png",
  },
  {
    key: "zalo",
    name: "Zalo",
    icon: "icon-zalo.png",
  },
  {
    key: "whatsapp",
    name: "WhatsApp",
    icon: "icon-whats-app.png",
  },
];

const loginFacebook = (type: string) => {
  window.FB.login(
    (response: any) => {
      if (response.authResponse && response.status === "connected") {
        sentAccessToken(response.authResponse.accessToken);
      }
    },
    {
      config_id: "1812920629467671",
      response_type: "token",
      override_default_response_type: true,
    }
  );
};

const sentAccessToken = async (accessToken: string) => {
  accessToken =
    "EAALDTfczZCGUBQN1h8AzPv6a54G6dlgdfOHeJCYGk1vGZBh56KUiEA02ngVBu2O8gPYPxM0iEhszG4HIWI7bXZARwYaFyCeY64x8Iu0lWKYT8kEGeWzOTl47boJZCKoa6iPu1vL1FLfEyB5Dk237f60vnrx74czcKUEWwza4jJUuDXwqTU4wyZBFd7nm3h8gH8FGJXOGlvHE07UUZBPBuioZAfkexAO8wcfo6erCTLCYLDU2pwMveTn52zfeaZBPp7dw8ahJlCO2wJX2mIYZD";
  let res = await (window as any).api({
    url: "/scrm/chat/list-page",
    method: "GET",
    params: {
      token: accessToken,
    },
    auth: localStorage.getItem("access_token"),
  });
  if (res.success) {
    step.value = 2;
    localStorage.setItem("fb_token", accessToken);

    // Lấy danh sách fanpage đã đồng bộ từ store
    const syncedList = store.state.syncFb || [];
    const syncedIds = syncedList.map((item: any) => String(item.source_id));

    // Map checked = true nếu id đã tồn tại trong danh sách đồng bộ
    const processedData = res.data.map((page: any) => ({
      //lọc qua từng phần tử trong res.data
      ...page,
      checked: syncedIds.includes(String(page.id)),
    }));

    store.commit("setListFanpages", processedData);
    console.log(processedData);
    modal1Visible.value = false;
    modal2Visible.value = true;
  }
};

const listfanpages = computed(() => {
  const fanpage = store.state.listfanpages;
  if (!fanpage) return [];
  return fanpage.map((item: any) => ({
    id: item.id,
    name: item.name,
    checked: item.checked || false,
    avatar: item.avatar_url,
  }));
});

const importFacebookSDK = () => {
  window.fbAsyncInit = function () {
    FB.init({
      appId: "777689580698725",
      cookie: true,
      xfbml: true,
      version: "v17.0",
    });

    FB.AppEvents.logPageView();
  };

  let id = "facebook-jssdk";
  if (document.getElementById(id)) return;

  let node = document.getElementsByTagName("script")[0];
  let script = document.createElement("script");
  script.id = id;
  script.src = "https://connect.facebook.net/en_US/sdk.js";
  node.parentNode.insertBefore(script, node);
};

onMounted(() => {
  importFacebookSDK();
});
</script>

<style lang="scss">
.active {
  background-color: #e8edf2;
}
.activeZalo {
  background-color: #0069fe;
  color: white;
}
.my-modal1 {
  font-family: "Inter Tight";
  /* chỉnh khung modal */
  .ant-modal-content {
    max-height: 90vh;
    border-radius: 20px;
    overflow: hidden;
    background-color: #e8f1fd;
    padding: 0;
  }

  /* chỉnh header */
  .ant-modal-header {
    background: white;
    border-bottom: 1px solid #e8edf2;
  }

  /* chỉnh title */
  .ant-modal-title {
    font-family: "Inter Tight";
    font-size: 18px;
    font-weight: 600;
    color: #000a2c;
    line-height: 28px;
    font-size: 18px;
    font-weight: 600;
    padding: 22px 24px;

    color: #1f1f1f;
  }

  /* chỉnh phần body */
  .ant-modal-body {
    margin: 8px;
  }
}

.my-modal2 {
  font-family: "Inter Tight";
  /* chỉnh khung modal */
  .ant-modal-content {
    max-height: 90vh;
    border-radius: 20px;
    overflow: hidden;
    background-color: #ffffff;
    padding: 0;
  }

  /* chỉnh header */
  .ant-modal-header {
    background: white;
    border-bottom: 1px solid #e8edf2;
  }

  /* chỉnh title */
  .ant-modal-title {
    font-family: "Inter Tight";
    font-size: 18px;
    font-weight: 600;
    color: #000a2c;
    line-height: 28px;
    font-size: 18px;
    font-weight: 600;
    padding: 22px 24px;

    color: #1f1f1f;
  }

  /* chỉnh phần body */
  .ant-modal-body {
    padding: 24px;
    height: 632px;
  }
  .ant-modal-footer {
    padding: 16px 24px;
    border: 1px solid #e8edf2;
  }
  .ant-btn-primary {
    background-color: #0069fe;
    height: 40px;
    line-height: 20px;
    font-size: 14px;
    font-weight: 500;
  }
  .ant-btn-default {
    height: 40px;
    line-height: 20px;
    font-size: 14px;
    font-weight: 500;
    border: 1px solid #e8edf2;
  }
}
</style>
