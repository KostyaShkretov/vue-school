<template>
  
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
</template>

<script>
import BaseFaq from "@/components/BaseFaq.vue";
import BaseQuestions from "@/components/BaseQuestions.vue";
export default {
  components: { BaseFaq, BaseQuestions },
  data() {
    return {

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
      ]
    }
  },
   methods: {
    toggleText(index) {
      this.questions[index].show = !this.questions[index].show;
    }
  },

}
</script>

<style>


.faq__container {
  max-width: 940px;
  margin: 0 auto;
}
.faq__head {
  display: flex;
  justify-content: center;
  padding-bottom: 40px;
}
</style>