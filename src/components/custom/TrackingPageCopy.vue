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
        <a-button @click="handleDeselectAll">Bỏ chọn tất cả</a-button>
        <a-button type="primary" @click="handleOk"
          >Vào chế độ gộp trang</a-button
        >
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
                @mouseenter="group.showDeleteIcon = true"
                @mouseleave="group.showDeleteIcon = false"
                v-for="group in groups"
                :key="group.id"
                @click="activeGroupId = group.id"
                :class="[
                  'hover:bg-[#cedef4] min-w-[200px] h-[48px] flex items-center justify-between p-[10px_16px] rounded-[16px_16px_0px_0px] text-[16px] font-medium leading-[24px] cursor-pointer transition-all',
                  activeGroupId === group.id
                    ? '!bg-white text-[#000A2C]'
                    : ' text-[#7D91A6]',
                ]"
              >
                <span>{{
                  group.id === 1 ? "Mặc định" : "Group " + group.id
                }}</span>
                <div
                  v-if="!group.showDeleteIcon"
                  class="transition-all duration-300 flex w-[20px] h-[20px] items-center justify-center rounded-[50%] text-[#0069FE] text-[12px] font-medium bg-[#E2F3FF] border border-[#CBE9FE]"
                >
                  {{ group.pages.filter((p) => p.checked).length }}
                </div>
                <!-- <ConfirmDelete v-show="group.showDeleteIcon" /> -->
                <ConfirmDelete
                  v-show="group.showDeleteIcon"
                  @handleConfirm="handleDeleteGroup(group.id)"
                />
              </div>
            </TransitionGroup>
          </div>
          <img
            @click="addNewGroup"
            :src="img('icon-add-2.png')"
            class="w-[20px] h-[20px] object-cover cursor-pointer hover:opacity-80"
          />
        </div>

        <div
          class="w-full h-full bg-white rounded-[16px_16px_0px_0px] p-[24px] overflow-hidden"
        >
          <div class="flex gap-[6px] items-center justify-between">
            <CheckBox
              title="Chọn tất cả các trang"
              :checked="currentGroup?.checkedAll"
              :indeterminate="currentGroup?.indeterminate"
              @change="handleCheckedAll"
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
              v-for="fanpage in currentGroup?.pages"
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
              <CheckBox v-model:checked="fanpage.checked" />
            </label>
          </div>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from "vue";
import CheckBox from "../shared/CheckBox.vue";
import ConfirmDelete from "../shared/ConfirmDelete.vue";
import { useStore } from "vuex";

const store = useStore();
const isOpen = ref(true);
const scrollContainerRef = ref<HTMLElement | null>(null);

const isOpenModalCf = ref<boolean>(false);

const showDeleteIcon = ref(false);
const activeGroupId = ref(1);

const fanpageListRef = ref<HTMLElement | null>(null);

const openModal = async () => {
  if (groups.value.length > 0) {
    activeGroupId.value = Math.min(...groups.value.map((g: any) => g.id));
  } else {
    activeGroupId.value = 0;
  }
  isOpen.value = true;

  await nextTick();

  // Scroll fanpage list to top
  if (fanpageListRef.value) {
    fanpageListRef.value.scrollTop = 0;
  }

  // Scroll group list to start (minId group)
  if (scrollContainerRef.value) {
    scrollContainerRef.value.scrollTo({
      left: 0,
      behavior: "smooth",
    });
  }
};

const img = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const savedData = localStorage.getItem("merged_groups_data");
const defaultGroups = [
  {
    id: 1,
    pages: [],
    checkedAll: false,
    indeterminate: false,
  },
];

const groups = ref(savedData ? JSON.parse(savedData) : defaultGroups);
watch(
  groups,
  (val) => {
    if (!val.find((g) => g.id === activeGroupId.value)) {
      if (val.length > 0) {
        activeGroupId.value = Math.min(...val.map((g) => g.id));
      } else {
        activeGroupId.value = 0;
      }
    }
  },
  { immediate: true, deep: true }
);

const pagesOriginal = computed(() => {
  // pages gốc lấy từ store
  const fans = store.state.syncFb;
  if (!fans) return [];
  return fans.map((f: any) => ({
    id: f.source_id,
    icon: f.source === "zalo" ? "icon-zalo.png" : "icon-facebook.png",
    name: f.display_name,
    avatar: f.avatar_url,
    checked: false,
    showDeleteIcon: false,
  }));
});

const addNewGroup = async () => {
  const maxId =
    groups.value.length > 0 ? Math.max(...groups.value.map((g) => g.id)) : 0;

  const newId = maxId + 1;

  groups.value.push({
    id: newId,
    pages: JSON.parse(JSON.stringify(pagesOriginal.value)),
    checkedAll: false,
    indeterminate: false,
  });
  activeGroupId.value = newId; // tự động nhảy sang tab vừa tạo

  await nextTick();
  if (scrollContainerRef.value) {
    scrollContainerRef.value.scrollTo({
      left: scrollContainerRef.value.scrollWidth,
      behavior: "smooth",
    });
  }
};

const currentGroup = computed(() => {
  return groups.value.find((g) => g.id === activeGroupId.value);
});

watch(
  pagesOriginal,
  (val) => {
    // Chỉ cập nhật nếu store có dữ liệu VÀ (chưa load được dữ liệu nào OR dữ liệu load lên bị rỗng)
    if (val.length > 0) {
      if (groups.value.length === 0) {
        groups.value = JSON.parse(JSON.stringify(defaultGroups));
        groups.value[0].pages = JSON.parse(JSON.stringify(val));
      } else if (groups.value[0].pages.length === 0) {
        groups.value[0].pages = JSON.parse(JSON.stringify(val));
      }
    }
  },
  { immediate: true }
);

watch(
  groups,
  (newGroups) => {
    newGroups.forEach((group) => {
      const total = group.pages.length;
      const checkedCount = group.pages.filter((p) => p.checked).length;

      group.checkedAll = checkedCount === total && total > 0;
      group.indeterminate = checkedCount > 0 && checkedCount < total;
    });
  },
  { deep: true }
);

const handleCheckedAll = (e: any) => {
  const checked = e.target.checked;
  if (currentGroup.value) {
    currentGroup.value.pages.forEach((page) => {
      page.checked = checked;
    });
  }
};

const handleDeselectAll = () => {
  if (currentGroup.value) {
    currentGroup.value.pages.forEach((page) => {
      page.checked = false;
    });
  }
};

const handleDeleteGroup = (id: number) => {
  const index = groups.value.findIndex((g) => g.id === id);
  if (index !== -1) {
    if (activeGroupId.value === id) {
      const prevGroup = groups.value[index - 1] || groups.value[index + 1];
      activeGroupId.value = prevGroup ? prevGroup.id : 1;
    }
    groups.value.splice(index, 1);
  }
};

const handleOk = () => {
  console.log("Dữ liệu gộp trang:", groups.value);
  isOpen.value = false;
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