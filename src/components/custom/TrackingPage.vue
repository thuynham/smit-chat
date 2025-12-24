<template>
  <div>
    <a-button class="my-btn2" @click="openModal">
      <img :src="img('icon-trackpage.png')" />
      <span class="leading-[20px]">Gộp trang</span>
    </a-button>

    <a-modal
      v-model:open="isOpen"
      title="Chế độ gộp trang"
      centered
      class="my-modal3"
      :width="1146"
      @ok="handleOk"
    >
      <template #footer>
        <a-button>Bỏ chọn tất cả</a-button>
        <a-button type="primary">Vào chế độ gộp trang</a-button>
      </template>

      <div class="mt-[24px]">
        <div
          class="bg-[#e8f1fd] flex items-center justify-between gap-[8px] m-[0px_36px]"
        >
          <div
            ref="scrollContainerRef"
            class="flex items-center gap-[8px] w-[1200px] hide-scroll-x"
          >
            <TransitionGroup name="list">
              <div
                v-for="(group, index) in groups"
                :key="index"
                @click="activeGroupId = group.id"
                @mouseenter="group.showDeleteIcon = true"
                @mouseleave="group.showDeleteIcon = false"
                :class="[
                  'hover:bg-[#cedef4] min-w-[200px] h-[48px] flex items-center justify-between p-[10px_16px] rounded-[16px_16px_0px_0px] text-[16px] font-medium leading-[24px] cursor-pointer transition-all',
                  activeGroupId === group.id
                    ? '!bg-white text-[#000A2C]'
                    : ' text-[#7D91A6]',
                ]"
              >
                <span>{{ group.group_name }}</span>
                <div
                  v-if="!group.showDeleteIcon"
                  class="transition-all duration-300 flex w-[20px] h-[20px] items-center justify-center rounded-[50%] text-[#0069FE] text-[12px] font-medium bg-[#E2F3FF] border border-[#CBE9FE]"
                >
                  1
                </div>
                <ConfirmDelete
                  v-show="group.showDeleteIcon"
                  @handleConfirm="handleDeleteGroup(group.id)"
                />
              </div>
            </TransitionGroup>
          </div>
          <img
            :src="img('icon-add-2.png')"
            @click="addGroups"
            class="w-[20px] h-[20px] object-cover cursor-pointer hover:opacity-80"
          />
        </div>

        <div
          class="w-full h-full bg-white rounded-[16px_16px_0px_0px] p-[24px] overflow-hidden"
        >
          <div class="flex gap-[6px] items-center justify-between">
            <CheckBox
              title="Chọn tất cả các trang"
              :checked="isAllChecked"
              @click="handleCheckedAll(isAllChecked)"
              class="text-[14px] font-medium leading-[20px] text-[#000A2C]"
            />

            <div
              class="surround_input grid grid-cols-[1fr_10fr_1fr] gap-[8px] max-w-[338px] p-[10px_14px] border border-[#C5CED8] rounded-[8px] shadow-[0_1px_2px_0_rgba(10,13,18,0.05)]"
            >
              <img :src="img('icon-search.png')" />
              <input
                type="text"
                placeholder="Tìm kiếm trang..."
                class="text-[14px] font-medium leading-[20px] w-full outline-none"
              />
              <img :src="img('icon-filter.png')" />
            </div>
          </div>

          <div
            ref="fanpageListRef"
            class="mt-[24px] h-[470px] overflow-y-auto"
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 24px;
            "
          >
            <label
              v-for="fanpage in trackingPages"
              :key="fanpage.id"
              class="max-h-[68px] flex items-start justify-between p-[8px] border border-[#E8EDF2] rounded-[16px] hover:cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div class="flex items-center gap-[12px]">
                <img
                  :src="fanpage.avatar"
                  class="w-[50px] h-[50px] rounded-[8px]"
                />
                <div class="flex flex-col gap-[6px]">
                  <div
                    class="ellipsis text-[#000A2C] font-semibold text-[16px] leading-[24px]"
                  >
                    {{ fanpage.name }}
                  </div>
                  <div
                    class="flex items-center gap-[6px] text-[14px] text-[#7D91A6] font-normal leading-[20px]"
                  >
                    <img
                      :src="img(fanpage.icon)"
                      class="w-[20px] h-[20px] object-cover rounded-[4px]"
                    />
                    ID: {{ fanpage.id }}
                  </div>
                </div>
              </div>
              <CheckBox :checked="fanpage.checked" />
            </label>
          </div>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, watch } from "vue";
import CheckBox from "../shared/CheckBox.vue";
import ConfirmDelete from "../shared/ConfirmDelete.vue";
import { useStore } from "vuex";

const store = useStore();
const isOpen = ref(true);
const scrollContainerRef = ref<HTMLElement | null>(null);

const isAllChecked = ref(false);
const loading = ref(false);

const openModal = async () => {
  isOpen.value = true;
};

const activeGroupId = ref(1);

const trackingPages = ref([]);

// const trackingPages = computed(() => {
//   const fans = store.state.syncFb;
//   if (!fans) return [];

//   return fans.map((f: any) => ({
//     id: f.source_id,
//     name: f.display_name,
//     icon: f.source === "zalo" ? "icon-zalo.png" : "icon-facebook.png",
//     avatar: f.avatar_url,
//     checked: false,
//     showDeleteIcon: false,
//   }));
// });

watch(
  () => store.state.syncFb, // phần watch sẽ theo dõi, Ở đây theo dõi giá trị trả về của hàm này
  (fans) => {
    // giá trị mới của store.state.syncFb khi có thay đổi
    if (!fans) return;
    fans.forEach((fan: any) => {
      const exited = trackingPages.value.find(
        // ktra xem fanpage đã tồn tại trong trackingPages chưa
        (f: any) => f.id === fan.source_id
      );
      if (!exited) {
        trackingPages.value.push({
          id: fan.source_id,
          name: fan.display_name,
          icon: fan.source === "zalo" ? "icon-zalo.png" : "icon-facebook.png",
          avatar: fan.avatar_url,
          checked: false,
          showDeleteIcon: false,
        });
      }
    });
  },
  { immediate: true, deep: true }
);

const img = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const groups = ref([
  {
    id: 1,
    group_name: "Group 1",
    showDeleteIcon: false,
    social_ids: [],
  },
]);

const addGroups = async () => {
  const res = await (window as any).api({
    url: "/scrm/chat/group-social",
    method: "POST",
    data: {
      group_name: "Group 1",
      social_ids: [],
    },
    accessToken: localStorage.getItem("access_token"),
  });
  if (res.success) {
    console.log(res);
  }
};

const handleCheckedAll = (isAllChecked: boolean) => {
  if (isAllChecked) {
    trackingPages.value.forEach((fanpage) => {
      fanpage.checked = false;
    });
  } else {
    trackingPages.value.forEach((fanpage) => {
      fanpage.checked = true;
    });
  }
};
</script>

<style lang="scss">
.hide-scroll-x {
  overflow-x: auto; /* vẫn cho scroll */
  scrollbar-width: none; /* Firefox */
}

.hide-scroll-x::-webkit-scrollbar {
  display: none; /* Chrome, Edge, Safari */
}

.ellipsis {
  width: 180px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.my-modal3 {
  font-family: "Inter Tight";

  .ant-modal-content {
    background: #e8f1fd;
    max-height: 90vh;
    border-radius: 20px;
    overflow: hidden;
    padding: 0;
  }

  .ant-modal-header {
    background: #e8f1fd;
    border-bottom: none;
  }

  .ant-modal-title {
    font-size: 18px;
    font-weight: 600;
    padding: 22px 24px;
    color: #000a2c;
  }

  .ant-modal-body {
    height: 632px;
    background: #e8f1fd;
    padding: 0;
  }

  .ant-modal-footer {
    padding: 16px 24px;
    background: white;
    border-top: 1px solid #e8edf2;
    margin: 0;
  }
}

.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
.list-move {
  transition: transform 0.4s ease;
}
</style>