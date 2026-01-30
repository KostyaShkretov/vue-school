 <template>
    <section class="choice">
    <div class="choice__container">
      <base-choise />
      <div class="choice__carts">
        <base-carts
          v-for="(cart, index) in carts"
          :key="index"
          :title="cart.title"
          :sub-title="cart.subTitle"
          :image-src="cart.imageSrc"
        />
      </div>
    </div>
  </section>
 </template>
 
 <script>
import BaseChoise from "@/components/BaseChoise.vue";
import BaseCarts from "@/components/BaseCarts.vue";

import Icon from "@/components/assets/icons/firstIcon.svg";
import Icon2 from "@/components/assets/icons/secondIcon.svg";
import Icon3 from "@/components/assets/icons/thirdIcon.svg";
import Icon4 from "@/components/assets/icons/fourthIcon.svg";
import Icon5 from "@/components/assets/icons/fifthIcon.svg";
import Icon6 from "@/components/assets/icons/sixIcon.svg";
 export default {
   components: { BaseChoise, BaseCarts, },
   data() {
    return {
      carts: [
        { title: "The first",   subTitle: "Microsoft Patch Management For Home Users", imageSrc: Icon,}, 
        { title: "Second", subTitle: "An Ugly Myspace Profile Will Sure Ruin Your Reputation", imageSrc: Icon2 }, 
        { title: "Third", subTitle: "Learn To Love Growth And Change And You Will Be A Success", imageSrc: Icon3}, 
        { title: "Fourth", subTitle: "Microsoft Patch Management For Home Users", imageSrc: Icon4}, 
        { title: "Fifth", subTitle: "An Ugly Myspace Profile Will Sure Ruin Your Reputation",  imageSrc: Icon5}, 
        { title: "Sixth",  subTitle: "Learn To Love Growth And Change And You Will Be A Success", imageSrc: Icon6 },
      ],
    }
  },  
 }
 </script>
 
 <style>
 .choice {
  padding-block: 90px;
}
.choice__container {
  max-width: 868px;
  margin: 0 auto;
}
.choice__carts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
 </style>