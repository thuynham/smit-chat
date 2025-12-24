<template>
  <div class="relative h-full">
    <div
      v-if="loading"
      class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
    >
      <a-spin size="large" />
    </div>

    <!--Chưa có kết nối nào-->
    <div
      v-else-if="syncFanpages.length === 0"
      class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col items-center gap-[8px]"
    >
      <img :src="img('empty-state.png')" alt="text-center" />
      <div class="text-[#000A2C] text-[24px] font-semibold leading-[32px]">
        Chưa có kết nối nào
      </div>
      <div class="text-[16px] font-medium leading-[24px] text-[#7D91A6]">
        Hãy kết nối Facebook hoặc Zalo để bắt đầu trò chuyện với khách hàng.
      </div>
    </div>
    <div
      v-else
      class="p-[40px_20px]"
      style="
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 24px;
      "
    >
      <div
        @click="goToChat(fanpage)"
        @mouseenter="hoveredFanpageId = fanpage.id"
        @mouseleave="hoveredFanpageId = null"
        v-for="(fanpage, index) in syncFanpages"
        :key="index"
        class="relative bg-[white] rounded-[16px] p-[12px] hover:cursor-pointer"
      >
        <div
          v-show="hoveredFanpageId === fanpage.id"
          class="absolute top-[12px] right-[12px] flex items-center gap-[12px]"
          @click.stop
        >
          <img :src="img('icon-chat.svg')" />
          <ConfirmDelete
            :title="title"
            @handleConfirm="handleConfirmDelete(fanpage.id)"
          />
        </div>

        <div class="flex items-start justify-between">
          <div class="flex items-center gap-[12px]">
            <div class="w-[56px] h-[56px] rounded-[8px] overflow-hidden">
              <img :src="fanpage.avatar" class="w-full h-full object-cover" />
            </div>
            <div class="flex flex-col gap-[6px]">
              <div
                class="text-[#000A2C] font-semibold text-[16px] leading-[24px]"
              >
                {{ fanpage.name }}
              </div>
              <div
                class="text-[14px] text-[#7D91A6] font-normal leading-[20px] flex items-center gap-[7px]"
              >
                <img
                  :src="img(fanpage.icon)"
                  class="w-[20px] h-[20px] object-cover rounded-[4px]"
                />
                {{
                  fanpage.icon == "icon-facebook.png"
                    ? `ID: ${fanpage.id}`
                    : `ID: ${fanpage.id}`
                }}
              </div>
            </div>
          </div>
          <!-- <div
            v-if="index === 0"
            class="bg-[#F04438] rounded-[50%] w-[24px] h-[24px] flex items-center justify-center text-[#F9F8FC] text-[12px] font-normal leading-[18px]"
          >
            10
          </div> -->
        </div>
        <div
          class="mt-[16px] flex items-center justify-between text-[14px] font-medium leading-[20px]"
        >
          <div class="text-[#718096]">Trạng thái</div>
          <div
            :class="
              fanpage.status === 'Đang kết nối'
                ? 'text-[#2EAD50]'
                : 'text-[#F04438]'
            "
            style="font-family: Inter 28pt"
          >
            {{ fanpage.status }}
          </div>
        </div>
        <div
          class="mt-[16px] flex items-center justify-between text-[14px] font-medium leading-[20px]"
        >
          <div class="text-[#718096]">Người đồng bộ</div>
          <div
            class="flex gap-[4px] items-center text-[#000A2C] bg-[#F4F8FC] p-[2px_8px] rounded-[999px]"
            style="font-family: Inter 28pt"
            v-for="user in fanpage.fb_account"
            :key="user"
          >
            <img
              :src="user.user_avatar"
              class="w-[20px] h-[20px] rounded-[50%]"
            />
            {{ user.user_name }}
          </div>
        </div>
        <div class="flex items-center justify-between mt-[40px]">
          <div class="text-[#718096]">Nhân viên có quyền:</div>
          <div class="flex items-center">
            <div
              v-for="staff in fanpage.listStaff"
              :key="staff.id"
              class="border border-white rounded-[50%] ml-[-10px] hover:cursor-pointer"
            >
              <img
                src="https://fagopet.vn/storage/ql/lg/qllg9tx53nyffkh7jqkl9rm4312g_gia-meo-anh-long-dai-trang-3.webp"
                class="w-[28px] h-[28px] object-cover rounded-[50%]"
              />
            </div>
            <div
              class="hover:cursor-pointer border border-white rounded-[50%] ml-[-10px] bg-[#E8EDF2] rounded-[50%] w-[28px] h-[28px] flex items-center justify-center"
            >
              <img
                :src="img('icon-add.png')"
                class="w-[16px] h-[16px] brightness-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, handleError } from "vue";
import { Button, Dropdown, Spin } from "ant-design-vue";
import ConfirmDelete from "../components/shared/ConfirmDelete.vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
const store = useStore();
const router = useRouter();

const emit = defineEmits(["selected-Fanpage"]);

const emitFanpage = (fanpage: any) => {
  emit("selected-Fanpage", {
    name: fanpage.name,
    avatar: fanpage.avatar,
  });
};

const goToChat = (fanpage: any) => {
  emitFanpage(fanpage);
  router.push(`/connect/chat`);
};

const title = ref("liên kết");
const user = computed(() => store.state.user);

const img = (name: string) => {
  return new URL(`../assets/images/${name}`, import.meta.url).href;
};

const hoveredFanpageId = ref<string | number | null>(null);

const syncFanpages = computed(() => {
  const fans = store.state.syncFb;
  if (!fans) return [];
  return fans.map((f: any) => ({
    id: f.source_id,
    name: f.display_name,
    icon: f.source === "zalo" ? "icon-zalo.png" : "icon-facebook.png",
    status: f.is_active ? "Đang kết nối" : "Mất kết nối",
    listStaff: (f.user_ids || []).map((uid: any) => ({
      id: uid,
    })),
    avatar: f.avatar_url,
    fb_account: (f.fb_accounts || []).map((fb: any) => ({
      user_name: fb.user_name || "NULL",
      user_avatar: fb.user_avatar || "NULL",
    })),
  }));
});

const listConversation = async () => {
  let res = await (window as any).api({
    url: "/scrm/chat/conversations",
    method: "GET",
    data: {
      social_id: syncFanpages.value.map((f: any) => f.social_id),
      type: "message",
      tag: [],
      page: 1,
      search: "",
      source: syncFanpages.value.map((f: any) => f.source),
      limit: 200,
    },
    // auth: localStorage.getItem("access_token"),
  });
  console.log(res);
};

const loading = ref(true);

onMounted(async () => {
  try {
    const res = await (window as any).api({
      url: "/scrm/chat/list-social",
      method: "GET",
      params: {
        source_id: user.value?.id,
      },
      auth: localStorage.getItem("access_token"),
    });
    if (res.success) {
      store.commit("setSyncFb", res.data);
    }
  } finally {
    loading.value = false;
  }
});

const showModalConfirm = ref(false);
const handleConfirmDelete = (id: string | number) => {
  showModalConfirm.value = false;
};
</script>