<template>
  <div id="components-modal-demo-position">
    <img @click.stop="isOpenModalCf = true" :src="img('icon-delete-02.png')" />
    <a-modal
      :closable="false"
      v-model:open="isOpenModalCf"
      :title="null"
      centered
      width="327px"
      class="modal-confirm"
    >
      <div class="flex items-center justify-center flex-col">
        <div>
          <img :src="img('folder-remove.png')" />
        </div>
        <div class="mt-[20px] text-[16px] font-semibold leading-[24px]">
          Xác nhận xóa {{ title }}
        </div>
        <div
          class="mt-[8px] text-[14px] font-medium leading-[20px] text-[#495366]"
        >
          Bạn có xác nhận xóa {{ title }} này không ?
        </div>
      </div>
      <template #footer>
        <div class="w-full grid grid-cols-[1fr_1fr] gap-[8px] mt-[24px]">
          <a-button class="my-btn2" @click="isOpenModalCf = false"
            >Hủy bỏ</a-button
          >
          <a-button type="primary" class="my-btn" @click="handleConfirm"
            >Xác nhận</a-button
          >
        </div>
      </template>
    </a-modal>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";

const emit = defineEmits(["handleConfirm"]);

const img = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const props = defineProps({
  title: {
    type: String,
    default: "nhóm",
  },
});
const isOpenModalCf = ref<boolean>(false);

const handleConfirm = () => {
  emit("handleConfirm");
  isOpenModalCf.value = false;
};
</script>

<style lang="scss">
.modal-confirm {
  font-family: "Inter Tight";
  color: #000a2c;
  /* chỉnh khung modal */
  .ant-modal-content {
    max-height: 90vh;
    border-radius: 16px;
    overflow: hidden;
    background-color: #ffffff;
    padding: 0;
    padding: 20px 16px;
    max-width: 400px;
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
</style>

