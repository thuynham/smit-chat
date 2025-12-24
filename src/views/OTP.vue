<template>
  <div class="w-full h-full relative">
    <div class="flex gap-[8px] items-center p-[24px]">
      <div class="w-[40px] h-[40px] rounded-[8px] bg-[#0069FE]"></div>
      <div
        class="text-[#000A2C] text-[32px] font-bold italic leading-[40px]"
        style="font-family: 'Inter'"
      >
        S-CRM
      </div>
    </div>
    <img
      :src="img('background-OTP.png')"
      class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
    />
    <div
      class="max-w-[90vw] max-h-[90vh] w-[464px] h-[383px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-[32px] rounded-[12px] flex flex-col items-center shadow-[0_2px_4px_0_rgba(105,105,105,0.1)]"
      style="font-family: 'Inter Tight'"
    >
      <div
        class="rounded-[50%] p-[16px] border border-transparent"
        style="
          background: linear-gradient(
            180deg,
            rgba(228, 229, 231, 0.48) 0%,
            rgba(247, 248, 248, 0) 100%,
            rgba(228, 229, 231, 0) 100%
          );
        "
      >
        <div
          class="bg-white rounded-[50%] border border-[#E8EDF2] p-[14px] shadow-[0_2px_4px_0_rgba(27,28,29,0.04)]"
        >
          <img :src="img('icon-phone.png')" />
        </div>
      </div>
      <div
        class="mt-[6px] text-[24px] font-semibold leading-[32px] text-[#000A2C]"
      >
        Nhập mã xác minh OTP
      </div>
      <div
        class="mt-[4px] text-[16px] font-medium leading-[24px] text-[#7D91A6]"
      >
        Vui lòng nhập mã OTP hiển thị trên thiết bị của bạn
      </div>
      <div class="w-full flex items-center justify-between mt-[24px]">
        <input
          v-for="(item, index) in 6"
          :key="index"
          type="text"
          maxlength="1"
          placeholder="-"
          v-model="otp[index]"
          class="text-center text-[#495366] text-[20px] font-semibold leading-[30px] border border-[#E8EDF2] rounded-[6px] p-[8px] w-[56px] h-[56px] outline-none active:border-[#0051DA] focus:border-[#0051DA]"
          @input="handleInput"
        />
      </div>
      <button
        @click="confirmOTP"
        :disabled="otp.join('').length !== 6"
        :class="
          otp.join('').length === 6
            ? 'hover:cursor-pointer transition-all duration-300 active:bg-[#0958D9]'
            : 'opacity-[0.7] cursor-not-allowed'
        "
        class="w-full mt-[38px] flex items-center justify-center p-[14px] leading-[20px] text-[14px] text-white font-medium rounded-[8px] bg-[#0069FE] transition-all duration-300"
      >
        Xác nhận mã OTP
      </button>
    </div>
  </div>
</template>


<script lang="ts" setup>
import { useStore } from "vuex";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const store = useStore();

const otp = ref(["", "", "", "", "", ""]);

const confirmOTP = async () => {
  const code = otp.value.join("");

  const res = await window.api({
    url: "/scrm/public/verify-otp",
    method: "POST",
    data: {
      otp: code,
    },
  });
  if (res.success) {
    localStorage.setItem("access_token", res.access_token);
    router.push("/connect");
  }
};

const img = (name: string) => {
  return new URL(`../assets/images/${name}`, import.meta.url).href;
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
</script>