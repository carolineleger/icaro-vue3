<template>
  <footer class="footer-wrapper">
    <h2 class="visually-hidden">Contact Caroline Leger</h2>
    <div class="footer-floor"></div>
    <div class="footer-bg">
      <div class="footer-container lazy">
        <div class="phone-container lazy">
          <div
            class="wow phone bounce"
            role="button"
            tabindex="0"
            aria-label="Show phone number"
            :aria-expanded="decroche"
            @click="togglePhone()"
            @keydown.enter="togglePhone()"
          ></div>
          <img
            src="@/assets/images/handler.webp"
            class="wow handler bounce"
            :class="{ open: decroche }"
            alt=""
          />
          <div class="bulle" :class="{ none: !decroche }">
            <a href="tel:0421433621" class="phone-number">0421 433 621</a>
          </div>
        </div>

        <a
          href="mailto:caroline.c.leger@gmail.com"
          class="mail-container"
          aria-label="Email Caroline Leger"
        >
        </a>
      </div>
    </div>

    <nav class="footer-links" aria-label="Contact links">
      <a href="mailto:caroline.c.leger@gmail.com">Email</a>
      <span aria-hidden="true">·</span>
      <a
        href="https://www.linkedin.com/in/carolinelegerdev/"
        target="_blank"
        rel="noopener me"
        class="linkedin-link"
        >LinkedIn</a
      >
      <span aria-hidden="true">·</span>
      <a href="/CV.pdf" target="_blank">CV (PDF)</a>
    </nav>
  </footer>
</template>

<script setup>
import { ref } from "vue";
let decroche = ref(false);

function togglePhone() {
  decroche.value = !decroche.value;
}
</script>
