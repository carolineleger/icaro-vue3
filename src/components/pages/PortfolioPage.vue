<template>
  <main class="portfolio-page" v-if="portfolioItem">
    <section class="portfolio-banner">
      <h1>{{ portfolioItem.title }}</h1>
      <p class="portfolio-meta">
        <span>{{ portfolioItem.role }}</span>
        <span v-if="portfolioItem.company !== portfolioItem.title">
          · {{ portfolioItem.company }}</span
        >
        <span> · {{ portfolioItem.period }}</span>
      </p>
    </section>

    <p class="portfolio-summary">{{ portfolioItem.summary }}</p>

    <ul class="portfolio-labels" aria-label="Technologies and skills">
      <li class="label" v-for="label in portfolioItem.labels" :key="label">
        {{ label }}
      </li>
    </ul>

    <div class="portfolio-content">
      <article
        class="portfolio-item"
        v-for="(item, index) in portfolioItem.content[0].items"
        :key="index"
        :class="{
          reverse: index % 2 !== 0,
          'no-media': !item.image && !item.video,
        }"
      >
        <div class="portfolio-media" v-if="item.image || item.video">
          <img
            v-if="item.image"
            :src="require(`@/assets/images/${item.image}`)"
            :alt="item.alt || item.title"
            loading="lazy"
          />
          <video
            v-else
            :src="require(`@/assets/images/${item.video}`)"
            type="video/mp4"
            controls
            autoplay
            muted
            playsinline
          ></video>
        </div>
        <div class="portfolio-description">
          <h2 v-if="item.title">{{ item.title }}</h2>
          <div v-html="item.description"></div>
          <a
            v-if="item.url"
            :href="item.url"
            class="visit-site"
            target="_blank"
            rel="noopener"
          >
            Visit {{ item.url.replace(/^https?:\/\//, "") }}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </div>
    <button class="back-to-portfolio" @click="goBack">
      <span class="arrow-left" aria-hidden="true">&larr;</span> Back to all
      projects
    </button>
  </main>
</template>

<script>
import { portfolio } from "@/assets/data/portfolio";
import { useRoute } from "vue-router";

export default {
  name: "PortfolioPage",
  data() {
    return {
      portfolioItem: null,
    };
  },
  created() {
    const route = useRoute();
    const link = route.params.link;

    this.portfolioItem = portfolio.find((item) => item.link === link);

    if (!this.portfolioItem) {
      this.$router.push("/404");
    }
  },
  methods: {
    goBack() {
      this.$router.push({ path: "/", hash: "#portfolio" });
    },
  },
};
</script>
