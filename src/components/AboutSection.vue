<template>
  <section class="about-wrapper">
    <div class="vines"></div>
    <!-- ABOUT -->
    <div class="about-container">
      <div class="animated-text">
        <div class="container">
          <div class="text">I'm a</div>
          <ul>
            <li>traveller</li>
            <li class="animated-hide">cinema & video games fan</li>
            <li class="animated-show">geek</li>
            <li>rock climber</li>
            <li>bookworm</li>
          </ul>
        </div>
      </div>

      <table>
        <tr>
          <td width="45%" class="about-CV">
            <h1 class="about-title wow fadeIn">
              <span class="name">Caroline Leger</span>
              I'm also a senior front-end developer and team lead with an eye
              for design
            </h1>
            <a
              href="CV.pdf"
              target="_blank"
              class="cy-CV"
              aria-label="Download Caroline Leger's CV (PDF)"
            >
              <div class="wow button rubberBand" data-wow-delay="1s">
                Download CV
              </div>
            </a>

            <div class="couch-container"></div>
            <div class="wow blink light"></div>
            <a
              href="CV.pdf"
              target="_blank"
              class="cy-CV"
              aria-label="Download Caroline Leger's CV (PDF)"
              ><div class="wow eye-blink totoro-eyes"></div
            ></a>
          </td>

          <td width="55%" class="about-description wow fadeIn">
            <p>
              <b>About me:</b> I'm a senior front-end developer and team lead
              based in the Brisbane area, Queensland (Australian citizen),
              with 10+ years of experience across France, the UK, India and
              Australia. I build clean, accessible and fast web experiences,
              combining a design background with solid engineering.
            </p>
            <p>
              I'm currently Website Lead at Mable, where I lead a team of 3 junior,
              mid-level and senior developers and set the technical direction
              and planning. We migrated four WordPress sites — 1,000+ pages,
              multiple teams, a tight timeline — to Next.js and Contentful,
              delivered on time. Because many of Mable's users live with
              disability, accessibility (WCAG audits, screen reader testing,
              automated a11y tests) is central to my work, alongside
              performance and SEO. We also use Claude Code skills and plugins
              day to day — from generating Contentful components during the
              migration to taking simple Jira tickets through implementation
              and review.
            </p>
            <p>
              On the side, I design, build and run my own full-stack products
              with Next.js, Supabase and Vercel —
              <a href="https://storytodiefor.com" target="_blank" rel="noopener"
                >StoryToDieFor</a
              >
              and
              <a href="https://palerte.fr" target="_blank" rel="noopener"
                >PALerte</a
              >
              — using AI-assisted development (Claude Code) day to day.
            </p>
            <p class="about-skills">
              <b>Core skills:</b> React, Next.js, TypeScript, JavaScript,
              Vue.js, Angular, HTML/CSS/Sass, Tailwind, headless CMS
              (Contentful, Storyblok, Shopify Hydrogen), accessibility (WCAG),
              web performance &amp; SEO, Storybook, Jest, Playwright, Cypress,
              Supabase, AWS, CI/CD with GitHub Actions, team leadership and
              mentoring.<br />
              <b>Languages:</b> French (native), English (fluent).
            </p>
            <p>
              Outside of work, I like reading, writing, binge-watching movies
              and shows, and occasionally defying gravity with aerial arts or
              rock climbing.
            </p>
          </td>
        </tr>
      </table>
    </div>

    <div class="about-floor"></div>
  </section>
</template>

<script type="ts" setup></script>
