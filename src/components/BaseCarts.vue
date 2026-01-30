<template>
  <div class="cart">
    <div class="cart__image">
      <img :src="imageSrc" alt="" />
    </div>
    <div class="cart__text">
      <h3>{{ title }}</h3>
      <p>{{ subTitle }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true,
    },
    subTitle: {
      type: String,
      required: true,
    },
    imageSrc: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
.cart {
  display: flex;
  align-items: flex-start;
  gap: 28px;
  max-width: 220px;
  height: 98px;
}
.cart__image img {
  width: 32px;
  height: 32px;
  overflow: hidden;
}
.cart__text {
  display: flex;
  flex-direction: column; 
  justify-content: center;
  gap: 10px;
}
.cart__text h3 {
  color: #363940;
  font-size: 18px;
}
.cart__text p {
  color: #95a1bb;
  font-size: 14px;
}
</style>