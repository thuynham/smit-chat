<template>
  <div class="grid grid-cols-[2fr_14fr_34fr_11fr] w-full h-full bg-white">
    <div
      class="border-r border-[#E8EDF2] flex flex-col items-center gap-[13px] p-[16px_0px]"
    >
      <div
        v-for="item in 8"
        :key="item"
        class="p-[10px] flex items-center justify-center"
      >
        <img :src="img('icon-building.png')" alt="" />
      </div>
    </div>
    <div class="border-r border-[#E8EDF2]">
      <div class="m-[16px_12px] flex items-center gap-[8px]">
        <a-button class="my-btn3 min-w-[40px] min-h-[40px]">
          <img :src="img('icon-user-edit.png')" />
        </a-button>
        <div
          class="min-h-[42px] flex items-center gap-[6px] text-black font-semibold border border-[#C5CED8] bg-white p-[8px_12px] rounded-[8px] w-fit"
        >
          <img :src="img('icon-search.png')" class="hover:cursor-pointer" />
          <input
            class="outline-none bg-transparent w-[100%] h-[100%]"
            type="text"
            placeholder="Tìm kiếm"
          />
        </div>
        <div class="gap-[6px] flex items-center flex-wrap">
          <div
            v-for="item in 9"
            :key="item"
            class="hover:cursor-pointer w-[16px] h-[16px] bg-[#B2B2B2] rounded-[4px]"
          ></div>
          <div
            class="hover:cursor-pointer w-[16px] h-[16px] border border-[#C5CED8] rounded-[4px] flex items-center justify-center"
          >
            <img :src="img('icon-arrow-down.png')" />
          </div>
        </div>
      </div>
    </div>
    <div class="border-r border-[#E8EDF2]"></div>
    <div class="bg-[#E8EDF2]"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";

const img = (name: string) => {
  return new URL(`../assets/images/${name}`, import.meta.url).href;
};

const listConversation = async (accessToken: string) => {
  let res = await (window as any).api({
    url: "/scrm/chat/conversations",
    method: "GET",
    auth: localStorage.getItem("access_token"),
  });
  console.log(res);
};

onMounted(() => {
  listConversation(localStorage.getItem("access_token"));
});
</script>