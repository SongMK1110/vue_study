<template>
  <div>
    <p>{{ message }} ({{ count }})</p>
    <button @click="sendEvent">이벤트 보내기</button>
  </div>
</template>

<script>
export default {
  props: {
    message: {
      type: String,
      required: true,
    },
    count: {
      type: Number,
      required: false,
      default: 0,
    },
  },
  methods: {
    sendEvent() {
      this.$emit("hello-event", `${this.message} / count: ${this.count}`);
    },
  },
};
</script>

<style></style>
