<template>
  <div
    :class="[
      'h-full flex flex-col overflow-y-auto overflow-x-hidden pt-[24px] bg-white border border-[#E8EDF2] transition-all duration-300 ease-in-out',
      zoomOut ? 'w-[84px] overflow-y-hidden' : 'w-[300px]',
    ]"
  >
    <div
      :class="[
        'flex items-center justify-between p-[0px_24px] transition-all duration-300 ease-in-out',
        zoomOut ? 'flex-col gap-[32px]' : '',
      ]"
    >
      <div
        :class="[
          'flex items-center transition-all duration-300 ease-in-out',
          zoomOut ? 'gap-0' : 'gap-[8px]',
        ]"
      >
        <div
          class="w-[40px] h-[40px] rounded-[8px] bg-[#0069FE] flex-shrink-0"
        ></div>
        <div
          :class="[
            'text-[#000A2C] text-[32px] font-bold italic leading-[40px] whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out',
            zoomOut ? 'max-w-0 opacity-0' : 'max-w-[200px] opacity-100',
          ]"
          style="font-family: 'Inter'"
        >
          S-CRM
        </div>
      </div>
      <img
        :src="img('icon-arrow-left.png')"
        class="hover:cursor-pointer transition-transform duration-300 ease-in-out"
        @click="zoomOut = !zoomOut"
        :class="zoomOut ? 'rotate-180' : ''"
      />
    </div>
    <div
      :class="[
        'transition-all duration-300 ease-in-out',
        zoomOut ? 'mt-[24px]' : 'mt-[40px]',
      ]"
      style="font-family: 'Inter Tight'"
    >
      <div v-for="(menu, index) in menuList" :key="index">
        <div
          :class="[
            'text-[#002071] font-bold leading-[20px] flex items-center overflow-hidden transition-all duration-300 ease-in-out',
            zoomOut ? 'h-0 opacity-0 p-0' : 'h-[40px] opacity-100 p-[0px_24px]',
          ]"
        >
          <span class="whitespace-nowrap">{{ menu.title }}</span>
        </div>
        <div
          class="m-[0px_20px] pb-[12px] flex flex-col gap-[4px] transition-all duration-300 ease-in-out"
          :class="
            index === menuList.length - 1 ? '' : 'border-b border-[#E8EDF2]'
          "
          :style="zoomOut ? 'margin-top: 12px' : ''"
        >
          <div
            @click="currentItem = item.name"
            v-for="(item, i) in menu.items"
            :key="i"
            class="flex items-center justify-between p-[10px_12px] rounded-[6px] text-[#495366] item-hover group"
            :class="currentItem === item.name ? 'active' : ''"
          >
            <div
              :class="[
                'flex items-center font-semibold transition-all duration-300 ease-in-out',
                zoomOut ? 'gap-0' : 'gap-[8px]',
              ]"
            >
              <div
                :style="`mask-image: url(${img(item.icon)})`"
                class="icon-hover flex-shrink-0"
              ></div>
              <span
                :class="[
                  'whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out',
                  zoomOut ? 'max-w-0 opacity-0' : 'max-w-[200px] opacity-100',
                ]"
                >{{ item.name }}</span
              >
            </div>

            <div
              v-if="item.name === 'Subscriber'"
              :class="[
                'flex items-center justify-center rounded-[50%] bg-[#E2F3FF] text-[#0069FE] text-[12px] font-medium border border-[#CBE9FE] overflow-hidden transition-all duration-300 ease-in-out',
                zoomOut
                  ? 'max-w-0 max-h-0 p-0 opacity-0 border-0'
                  : 'max-w-[30px] max-h-[30px] p-[3px_6px] opacity-100',
              ]"
            >
              10
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      :class="[
        'border-t border-[#E8EDF2] mt-auto transition-all duration-300 ease-in-out',
        zoomOut ? 'p-[24px_18px]' : 'p-[24px] mt-[12px]',
      ]"
      style="font-family: 'Inter Tight'"
    >
      <div class="flex items-center justify-between">
        <div
          :class="[
            'flex items-center transition-all duration-300 ease-in-out',
            zoomOut ? 'gap-0' : 'gap-[8px]',
          ]"
        >
          <div class="relative w-[44px] h-[44px] flex-shrink-0">
            <img :src="img('icon-avatar.png')" />
            <div
              class="absolute bottom-0 right-0 w-[12px] h-[12px] bg-white rounded-[50%] flex items-center justify-center"
            >
              <div class="w-[8px] h-[8px] bg-[#12B76A] rounded-[50%]"></div>
            </div>
          </div>
          <div
            :class="[
              'flex flex-col whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out',
              zoomOut ? 'max-w-0 opacity-0' : 'max-w-[150px] opacity-100',
            ]"
          >
            <div
              class="text-[#000A2C] text-[16px] font-semibold leading-[24px]"
            >
              {{ user?.name }}
            </div>
            <div class="text-[14px] text-[#7D91A6] font-medium leading-[20px]">
              {{ user?.email }}
            </div>
          </div>
        </div>
        <div
          :class="[
            'transition-all duration-300 ease-in-out overflow-hidden',
            zoomOut ? 'w-0 opacity-0' : 'w-[19px] opacity-100 ml-2',
          ]"
        >
          <img :src="img('icon-arrow-right.png')" class="w-[19px] h-[19px]" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useStore } from "vuex";

const zoomOut = ref(false);

const store = useStore();

const user = computed(() => store.state.user);

const img = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const currentItem = ref("Kết nối nền tảng");
const menuList = ref([
  {
    title: "Quản lý chung",
    items: [
      {
        name: "Doanh nghiệp",
        icon: "icon-building.png",
      },
      {
        name: "Doanh thu và hoa hồng",
        icon: "icon-coins.png",
      },
      {
        name: "Vấn đề",
        icon: "icon-license.png",
      },
    ],
  },
  {
    title: "Marketing",
    items: [
      {
        name: "Subscriber",
        icon: "icon-user-star.png",
      },
      {
        name: "Campaign",
        icon: "icon-flag.png",
      },
      {
        name: "Voucher",
        icon: "icon-coupon.png",
      },
    ],
  },
  {
    title: "Sale",
    items: [
      {
        name: "Contact",
        icon: "icon-contact.png",
      },
      {
        name: "Opportunities",
        icon: "icon-briefcase.png",
      },
    ],
  },
  {
    title: "Admin",
    items: [
      {
        name: "Nhân viên",
        icon: "icon-user-circle.png",
      },
      {
        name: "Kết nối nền tảng",
        icon: "icon-layer.png",
      },
      {
        name: "Phê duyệt",
        icon: "icon-license.png",
      },
    ],
  },
]);
</script>

<style scoped lang="scss">
.icon-hover {
  -webkit-mask-size: 100%;
  mask-size: 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  width: 20px;
  height: 20px;
  object-fit: cover;
  background: #7d91a6;
  transition: background-color 0.3s ease-in-out;
}

.item-hover {
  transition: all 0.3s ease-in-out;
}

.item-hover:hover {
  background-color: #cbe9fe;
  cursor: pointer;
  color: black !important;

  .icon-hover {
    background: black;
  }
}
.active {
  background-color: #cbe9fe;
  cursor: pointer;
  color: black !important;
  .icon-hover {
    background: black;
  }
}
</style>