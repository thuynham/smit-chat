<template>
  <a-checkbox
    v-model:checked="checkedLocal"
    class="custom-checkbox"
    @change="onChange"
    style="font-family: 'Inter Tight'"
    >{{ title }}</a-checkbox
  >
</template>
<script lang="ts" setup>
import { ref, watch } from "vue";

const props = defineProps({
  title: {
    type: String,
    default: "",
  },

  checked: {
    // dữ liệu nhận từ cha
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:checked"]); // truyền dữ liệu từ con lên cha

const checkedLocal = ref(props.checked); // dữ liệu mà v-model nhận

watch(
  // watch xem props.checked có thay đổi không(val là giá trị mới của props.checked)
  () => props.checked,
  (val) => (checkedLocal.value = val) // khi props.checked thay đổi thì checkedLocal cũng thay đổi
);

const onChange = (e: Event) => {
  const target = e.target as HTMLInputElement; // target là element được click
  checkedLocal.value = target.checked;
  emit("update:checked", target.checked);
};
</script>

<style lang="scss">
.custom-checkbox .ant-checkbox-checked .ant-checkbox-inner {
  background-color: #0069fe !important;
}
</style>

