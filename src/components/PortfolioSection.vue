<template>
  <section class="portfolio-wrapper" id="portfolio">
    <div class="contenu">
      <h2 class="section-title wow fadeIn">Experience &amp; Projects</h2>
      <p>
        10+ years of front-end work — from agency campaigns to leading a
        headless migration — plus the products I build on the side.
      </p>
      <div class="underline"></div>

      <div class="portfolio">
        <div class="item" v-for="item in portfolio" :key="item.link">
          <div
            class="card"
            role="link"
            tabindex="0"
            :aria-label="`${item.title} — ${item.role}, ${item.period}`"
            preLoad="300"
            v-lazy:background-image="
              require('../assets/images/thumbs/' + item.thumbnail)
            "
            @click="navigateToDetail(item.link)"
            @keydown.enter="navigateToDetail(item.link)"
          >
            <div class="card-hover">
              <span class="title">{{ item.title }}</span>
              <span class="role">{{ item.role }} · {{ item.period }}</span>
              <span> {{ item.description }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <img
      src="@/assets/images/bottom-portfolio.jpg"
      class="bottom-portfolio"
      alt=""
    />
  </section>
</template>

<script setup>
import { portfolio } from "../assets/data/portfolio";
import { useRouter } from "vue-router";

const router = useRouter();

function navigateToDetail(link) {
  router.push(`/portfolio/${link}`);
}
</script>
