

<template>
  <div id="app">
    <div v-if="route.path !== '/otp'" class="flex h-full">
      <Sidebar />
      <div class="flex-1 flex flex-col h-full overflow-hidden">
        <div class="relative shrink-0">
          <img class="w-full h-[80px]" :src="img('bg-header.png')" alt="" />

          <div
            v-show="route.path === '/connect'"
            class="text-[24px] font-bold leading-[32px] text-[#000A2C] absolute top-[50%] left-[40px] translate-y-[-50%]"
          >
            Kết nối nền tảng
          </div>
          <div
            v-show="route.path !== '/connect'"
            class="text-[24px] font-bold leading-[32px] text-[#000A2C] absolute top-[50%] p-[0px_40px] translate-y-[-50%] flex items-center justify-between w-full"
          >
            <div
              class="flex items-center gap-[16px] hover:cursor-pointer"
              @click="$router.push('/connect')"
            >
              <img :src="img('icon-arrow-left-01.png')" alt="" />
              Quản lý tin nhắn
            </div>
            <div
              v-if="selectedFanpage.name"
              class="flex items-center gap-[12px]"
            >
              <img
                :src="selectedFanpage.avatar"
                class="w-[36px] h-[36px] rounded-full object-cover border border-[#E8EDF2]"
              />
              <div class="text-[18px] font-semibold">
                {{ selectedFanpage.name }}
              </div>
            </div>
          </div>
        </div>
        <div
          v-show="route.path === '/connect'"
          class="flex items-center justify-between flex-wrap p-[16px_24px] bg-white border border-[#E8EDF2] shrink-0"
        >
          <div
            class="flex items-center gap-[6px] text-black font-semibold border border-[#C5CED8] bg-white p-[10px_14px] rounded-[8px] w-fit"
          >
            <img :src="img('icon-search.png')" class="hover:cursor-pointer" />
            <input
              class="outline-none bg-transparent w-[100%]"
              type="text"
              placeholder="Tìm kiếm"
            />
          </div>
          <div class="flex items-center gap-[20px]">
            <button
              class="p-[10px] border border-[#C5CED8] rounded-[8px] hover:cursor-pointer hover:bg-[#C5CED8]/60 transition-colors duration-300"
            >
              <img
                :src="img('icon-refresh.png')"
                class="w-[20px] h-[20px] object-cover"
              />
            </button>
            <TrackingPage />
            <AddConnection />
          </div>
        </div>
        <div
          class="transition-all duration-300 flex-1 w-full overflow-y-auto overflow-x-hidden relative"
        >
          <router-view @selected-Fanpage="handleSelectedFanpage" />
        </div>
      </div>
    </div>
    <div v-else class="w-full h-full overflow-hidden">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from "./components/custom/Sidebar.vue";
import Popup from "./components/shared/Popup.vue";
import { Button } from "ant-design-vue";
import { Modal } from "ant-design-vue";
import { onMounted, ref } from "vue";
import AddConnection from "./components/custom/AddConnection.vue";
import { useRoute } from "vue-router";

import TrackingPage from "./components/custom/TrackingPage.vue";

const route = useRoute();

const img = (name: string) => {
  return new URL(`./assets/images/${name}`, import.meta.url).href;
};

const selectedFanpage = ref({
  name: "",
  avatar: "",
});

const handleSelectedFanpage = (data: any) => {
  selectedFanpage.value = data;
};

// const getAutj = async function () {
//   const res = await window.api({
//     url: "/scrm/public/authentication",
//     method: "GET",
//   });
//   // const res = {
//   //   isLogin: true,
//   //   user: {
//   //     role: "admin",
//   //     name: "Phuong Bach",
//   //     email: "phuongbach@gmail.com",
//   //     phone: "+84909090909",
//   //     avatar: "https://via.placeholder.com/150",
//   //     is_can_access_site: true,
//   //     is_two_factor_enabled: true,
//   //   },
//   // };
// };

onMounted(() => {
  // getAutj();
});
</script>


<style scoped>
#app {
  width: 100vw;
  height: 100vh;
  background-color: #e8f1fd;
  font-family: "Inter Tight";
}
</style>