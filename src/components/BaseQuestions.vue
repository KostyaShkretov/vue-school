<template>
  <div class="question">
    <div class="question__text">
      <h3>
        <slot name="title"></slot>
      </h3>

      <p v-show="showText" class="space">
        <span><slot name="text1"></slot></span>
        <span><slot name="text2"></slot></span>
      </p>
    </div>

    <button @click="$emit('toggle')">{{ showText ? "-" : "+" }}</button>
  </div>
</template>

<script>
export default {
  props: {
    showText: {
      type: Boolean,
      required: true,
    },
  },
};
</script>

<style scoped>
.question {
  border: 1px solid #ccc;
  padding: 18px 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  margin-bottom: 20px;
}
.question__text {
  max-width: 752px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.question__text h3 {
    color: #363940;
    font-size: 18px;
}
.question__text p {
    color: #363940;
    font-size: 16px;
}
 
button {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
  font-size: 20px;
  cursor: pointer;
  color: #6e38f7;
  background-color: white;
  border: none;
}
.space {
  display: flex;
  flex-direction: column;
  gap: 34px;
}

</style>