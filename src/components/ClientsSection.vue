<template>
  <section class="clients">
    <h2 class="section-title wow fadeIn">Companies I've worked with</h2>
    <div class="underline"></div>

    <div class="logo-wrapper">
      <div v-for="(name, i) in logos" :key="name" class="logo">
        <img
          v-lazy="require('../assets/images/logos/logo' + (i + 1) + '.jpg')"
          :alt="name"
          preLoad="91"
        />
      </div>
    </div>
  </section>
</template>

<script type="ts" setup>
// Order matches the files logo1.jpg … logo16.jpg
const logos = [
  "Myer, through Clemenger BBDO",
  "DDB (Doyle Dane Bernbach)",
  "Nintex",
  "Net-a-Porter",
  "RACV, through Intelematics",
  "AKQA",
  "Blackmagic Design",
  "MYOB",
  "Embassy of France in India",
  "The University of Melbourne",
  "hayu",
  "Synthesio (an Ipsos company)",
  "Australia Post",
  "Fenton Stephens",
  "NSW Government",
  "Mable",
];
</script>
