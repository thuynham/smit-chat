<template>
  <div>
    <div id="components-modal-demo-position">
      <!-- <a-button type="primary" @click="modal2Visible = true">
        Vertically centered modal dialog
      </a-button> -->
      <a-modal
        v-model:open="store.state.showOtp"
        centered
        class="my-modal"
        @ok="store.commit('closeOtp')"
        :footer="null"
        :closable="false"
        :width="464"
        :maskClosable="false"
      >
      </a-modal>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useStore } from "vuex";

const store = useStore();

const img = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const confirmOTP = () => {
  store.commit("closeOtp");
};

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement; //target là biến tham chiếu đến input đang nhập, dòng này để ép kiểu dữ liệu của target thành HTMLInputElement(để truy cập .value, .focus)
  target.value = target.value.replace(/[^0-9]/g, ""); // replace() là phương thức để thay thế các ký tự không phải số trong chuỗi, ở đây thay thế các ký tự không phải số thành rỗng
  if (target.value.length === 1) {
    const nextInput = target.nextElementSibling as HTMLInputElement;
    if (nextInput) {
      nextInput.focus();
    }
  }
};

const isOpen = ref<boolean>(false);
</script>

<style lang="scss">
.btn-confirm {
  width: 100%;
  margin-top: 38px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "Inter Tight";
  padding: 20px 14px;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
}
.my-modal {
  font-family: "Inter Tight";
  /* chỉnh khung modal */
  .ant-modal-content {
    max-height: 90vh;
    max-width: 90vw;
    border-radius: 20px;
    overflow: hidden;
    background-color: white;
    padding: 0;
  }

  /* chỉnh header */
  .ant-modal-header {
    display: none;
  }

  /* chỉnh phần body */
  .ant-modal-body {
    padding: 32px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}
</style>
