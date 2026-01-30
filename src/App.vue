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

  <section class="faq">
    <div class="faq__container">
      <base-faq />
      <div>
        <base-questions
          v-for="(question, index) in questions"
          :key="index"
          :show-text="question.show"
          @toggle="toggleText(index)"
        >
          <template #title> {{ question.question }} </template>
          <template #text1> {{ question.text1 }}</template>
          <template #text2> {{ question.text2 }}</template>
        </base-questions>
      </div>
    </div>
  </section>

  <section class="plan">
    <div>
      <base-plan />
    </div>
    <div class="plan__carts">
       <base-tariffs v-for="(tariff, index) in tariffs" :key="index" :tariff='tariff' @click="toClick" />
    </div> 
  </section>
</template>

<script>
import BaseChoise from "@/components/BaseChoise.vue";
import BaseCarts from "@/components/BaseCarts.vue";
import BaseFaq from "@/components/BaseFaq.vue";
import Icon from "@/components/assets/icons/firstIcon.svg";
import Icon2 from "@/components/assets/icons/secondIcon.svg";
import Icon3 from "@/components/assets/icons/thirdIcon.svg";
import Icon4 from "@/components/assets/icons/fourthIcon.svg";
import Icon5 from "@/components/assets/icons/fifthIcon.svg";
import Icon6 from "@/components/assets/icons/sixIcon.svg";

import BaseQuestions from "@/components/BaseQuestions.vue";
import BasePlan from "@/components/BasePlan.vue";
import BaseTariffs from "@/components/BaseTariffs.vue";

export default {
  name: "App",
  components: { BaseChoise, BaseCarts, BaseFaq, BaseQuestions, BasePlan, BaseTariffs },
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
      questions: [
        {
          question: "Do you help with relocation?",
          text1:
            " Do you sometimes have the feeling that you’re running into the same obstacles over and over again? Many of my conflicts have the same feel to them, like “Hey, I think I’ve been here before,” but I can’t figure out how I wound up in the same place.",
          text2:
            "The situation is different, but the conflict feels the same. I first read this poem in “The Tibetan Book of Living and Dying” by Sogyal Rinpoche. When I “Googled” it, I found fourteen pages of links. It’s clearly a favorite with many people; I know it speaks volumes to me. “Autobiography in Five Chapters”",
          show: false,
        },
        {
          question: "How does your hiring process work?",
          text1:
            " Do you sometimes have the feeling that you’re running into the same obstacles over and over again? Many of my conflicts have the same feel to them, like “Hey, I think I’ve been here before,” but I can’t figure out how I wound up in the same place.",
          text2:
            "The situation is different, but the conflict feels the same. I first read this poem in “The Tibetan Book of Living and Dying” by Sogyal Rinpoche. When I “Googled” it, I found fourteen pages of links. It’s clearly a favorite with many people; I know it speaks volumes to me. “Autobiography in Five Chapters”",
          show: false,
        },
        {
          question: "Do you have an internship program?",
          text1:
            " Do you sometimes have the feeling that you’re running into the same obstacles over and over again? Many of my conflicts have the same feel to them, like “Hey, I think I’ve been here before,” but I can’t figure out how I wound up in the same place.",
          text2:
            "The situation is different, but the conflict feels the same. I first read this poem in “The Tibetan Book of Living and Dying” by Sogyal Rinpoche. When I “Googled” it, I found fourteen pages of links. It’s clearly a favorite with many people; I know it speaks volumes to me. “Autobiography in Five Chapters”",
          show: false,
        },
        {
          question: "What are your working hours?",
          text1:
            " Do you sometimes have the feeling that you’re running into the same obstacles over and over again? Many of my conflicts have the same feel to them, like “Hey, I think I’ve been here before,” but I can’t figure out how I wound up in the same place.",
          text2:
            "The situation is different, but the conflict feels the same. I first read this poem in “The Tibetan Book of Living and Dying” by Sogyal Rinpoche. When I “Googled” it, I found fourteen pages of links. It’s clearly a favorite with many people; I know it speaks volumes to me. “Autobiography in Five Chapters”",
          show: false,
        },
      ],
      tariffs: [
        { 
          title: "Free",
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

<style >
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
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

.faq__container {
  max-width: 940px;
  margin: 0 auto;
}
.faq__head {
  display: flex;
  justify-content: center;
  padding-bottom: 40px;
}
.plan__carts {
 display: flex;
  gap: 20px;        
  flex-wrap: wrap;
  max-width: 960px;
  margin: 0 auto;
}
</style>