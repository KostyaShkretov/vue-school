<template> 
  <section class="plan">
    <div>
      <base-plan />
    </div>
    <div class="plan__carts">
       <base-tariffs v-for="(tariff, index) in tariffs" :key="index" :tariff='tariff' @select="toClick" />
    </div> 
  </section>
</template>

<script>
import BasePlan from "@/components/BasePlan.vue";
import BaseTariffs from "@/components/BaseTariffs.vue";

import Icon2 from "@/components/assets/icons/secondIcon.svg";
export default {
  components: { BasePlan, BaseTariffs },
   data() {
    return { 
      tariffs: [
        {  title: "Free",
          type: 'price',
          currency: "$",
          price: 0,
          features: ["Free forever", "Up to 2 users", "GitHub"],
          status: "GET STARTED",
          isActive: false,
        },
        { 
          title: "Lite",
          type: 'price',
          currency: "$",
          price: 199,
          features: ["Teams", "Up to 8 users", "GitHub"],
          status: "BUY NOW",
          isActive: true,
        },
        { 
          title: "PRO",
          type: 'price',
          currency: "$",
          price: 399,
          features: ["Teams", "Unlimited users", "GitHub"],
          status: "BUY NOW",
          isActive: true,
        },
        { 
          title: "Enterprise",
          type: 'image',
          imageSrc: Icon2,
          features: ["Teams", "Unlimited users", "GitHub"],
          status: "CONTACT US",
          isActive: false,
        },
      ],
    };
  },
  methods: {
    toggleText(index) {
      this.questions[index].show = !this.questions[index].show;
    },
    toClick(click) {
        alert('Заказ оформлен ');
    },
  },
}; 

</script>

<style>

.plan__carts {
 display: flex;
  gap: 20px;        
  flex-wrap: wrap;
  max-width: 960px;
  margin: 0 auto;
}
</style>