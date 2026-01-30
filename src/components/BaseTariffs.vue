<template>
  <div class="tariff">
    <article class="tariff__container">
      <h5>{{ tariff.title }}</h5>
      <div class="tariff__currency">
        <template v-if="tariff.type === 'price'">
          <div class="tariff-price">
            <span style="font-size: 18px; line-height: 30px;">{{ tariff.currency }}</span>
            <span> {{ tariff.price }}</span>
          </div>
        </template>
        <template v-else>
          <img :src="tariff.imageSrc" />
        </template>
      </div>
      <ul class="tariff__list">
        <li v-for="(item, index) in tariff.features" :key="index">
          {{ item }}
        </li>
      </ul>
      <div>
        <button :class="{ active: tariff.isActive }" @click.stop="$emit('select', tariff)">{{ tariff.status }}</button>
      </div>
    </article>
  </div>
</template>

<script>
export default {
  props: {
    tariff: Object,
  },
};
</script>

<style scoped>
img {
  height: 32px;
  object-fit: contain;
}
li {
  list-style: none;
}
h5 {
  font-size: 18px;
  color: #363940;
}
span {
  color: #363940;
}
ul {
  color: #363940;
  font-size: 16px;
}
button {
  width: 160px;
  padding: 8px 0;
  border-radius: 4px;
  border: 1px solid #6e38f7;
  cursor: pointer;
  background-color: white;
  color: #6e38f7;

  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-align: center;
}
button.active {
  background-color: #6e38f7;
  color: white;
  border: 1px solid #6e38f7;
}
.tariff {
  width: 220px;
  padding: 30px;
  border: 1px solid #e1e5ee;
  border-radius: 4px;
  margin-bottom: 80px;
}
.tariff__container {
  display: flex;
  flex-direction: column;
  gap: 30px;
  align-items: center;
}
.tariff-price {
  font-size: 36px;
  font-weight: bold;
  display: flex;
  align-items: flex-start;
}
.tariff__currency {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60px;
}
.tariff__list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}
</style>