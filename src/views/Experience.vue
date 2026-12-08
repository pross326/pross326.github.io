<template>
  <section id="experience" class="section">
    <div class="wrap">
      <header class="section-head">
        <h2 class="section-title">Experience</h2>
      </header>

      <div class="exp-grid">
        <ol class="timeline">
          <li v-for="j in jobs" :key="j.org" class="entry" :class="{ current: j.now }">
            <div class="when">
              <span class="dates">{{ j.when }}</span>
              <span v-if="j.now" class="current-label">Current</span>
            </div>

            <span class="marker" aria-hidden="true"></span>

            <div class="detail">
              <h3 class="role">{{ j.role }}</h3>
              <p class="org"><v-icon :icon="j.orgIcon" size="16" class="mini" />{{ j.org }}</p>

              <ul v-if="j.points" class="points">
                <li v-for="pt in j.points" :key="pt">{{ pt }}</li>
              </ul>

              <ul v-if="j.tags" class="tags" :aria-label="j.tagsLabel">
                <li v-for="t in j.tags" :key="t">{{ t }}</li>
              </ul>
            </div>
          </li>
        </ol>

        <aside class="side">
          <section>
            <h3 class="side-title"><v-icon :icon="mdiSchoolOutline" size="20" class="mini" />Education</h3>
            <ul class="side-list">
              <li v-for="e in education" :key="e.degree" class="side-item">
                <v-icon :icon="e.icon" size="18" class="side-icon" />
                <div>
                  <p class="side-name">{{ e.degree }}</p>
                  <p class="side-from">{{ e.school }}</p>
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h3 class="side-title"><v-icon :icon="mdiCertificateOutline" size="20" class="mini" />Certifications and training</h3>
            <ul class="side-list">
              <li v-for="c in certs" :key="c.name" class="side-item">
                <v-icon :icon="c.icon" size="18" class="side-icon" />
                <div>
                  <p class="side-name">{{ c.name }}</p>
                  <p class="side-from">{{ c.from }}</p>
                </div>
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  </section>
</template>

<script>
import {
  mdiOfficeBuildingOutline, mdiLaptop, mdiPuzzleOutline, mdiHumanMaleBoard, mdiSchoolOutline, mdiCertificateOutline,
  mdiBrain, mdiCalculatorVariantOutline, mdiAccountTieOutline, mdiCreationOutline, mdiRobotOutline,
  mdiChatProcessingOutline, mdiCodeTags,
} from "@mdi/js";

export default {
  name: "ExperienceView",
  data() {
    return {
      mdiSchoolOutline,
      mdiCertificateOutline,
      jobs: [
        {
          role: "Web Developer",
          org: "Teleflex, Web Application Services (remote)",
          orgIcon: mdiOfficeBuildingOutline,
          when: "2021 – Present",
          now: true,
          points: [
            "Partner with business units to decide what belongs in their sites and apps",
            "Design and build marketing sites, microsites and internal apps used around the world",
            "Built PatchWork, an AI-assisted content-update tool saving the team an estimated 10 hours a week",
          ],
        },
        {
          role: "Contract Expert, AI Training",
          org: "Mercor",
          orgIcon: mdiLaptop,
          when: "2025 – Present",
          now: true,
          points: [
            "Review and critique work in UI/UX, web development, software engineering and teaching to help train AI models",
          ],
          tags: ["Teaching", "UI/UX", "General", "Web development", "Software engineering"],
          tagsLabel: "Expert roles",
        },
        {
          role: "Digital Interactives Developer",
          org: "Andela and Great Minds (contract)",
          orgIcon: mdiPuzzleOutline,
          when: "2023 – 2024",
        },
        {
          role: "Math Teacher and Instructor",
          org: "New Visions Charter School, Hyde Leadership Charter School, Rolesville High School, SEO Scholars",
          orgIcon: mdiHumanMaleBoard,
          when: "2016 – 2022",
          points: [
            "Six years teaching algebra, geometry and high school math in New York and North Carolina",
            "Raised Regents scores 22% in my first year at New Visions",
            "Sustained a 100% pass rate with remote learners at SEO Scholars, taught on weekends",
          ],
        },
      ],
      education: [
        { degree: "M.S. Educational Psychology", school: "Marist College", icon: mdiBrain },
        { degree: "B.A. Secondary Education, Mathematics", school: "Iona College", icon: mdiCalculatorVariantOutline },
      ],
      certs: [
        { name: "Situational leadership training", from: "Udemy and in-person program", icon: mdiAccountTieOutline },
        { name: "AI Fluency: Framework and Foundations", from: "AI Certification Program", icon: mdiCreationOutline },
        { name: "Claude 101", from: "Anthropic", icon: mdiRobotOutline },
        { name: "GenAI Prompt Engineering", from: "Andela AI Academy", icon: mdiChatProcessingOutline },
        { name: "Front End Engineer career path", from: "Codecademy Pro", icon: mdiCodeTags },
      ],
    };
  },
};
</script>

<style scoped>
.exp-grid {
  display: grid;
  grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
  gap: 56px;
  align-items: start;
}

/* ---------- timeline: dates | marker | detail ---------- */
.timeline {
  list-style: none;
  position: relative;
}

/* one thin vertical rule through the markers */
.timeline::before {
  content: "";
  position: absolute;
  left: 159px;
  top: 10px;
  bottom: 10px;
  width: 1px;
  background: var(--rule);
}

.entry {
  position: relative;
  display: grid;
  grid-template-columns: 136px 48px minmax(0, 1fr);
  padding-bottom: 36px;
}

.entry:last-child {
  padding-bottom: 0;
}

.when {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 2px;
  text-align: right;
}

.dates {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--graphite);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.current-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--pen);
}

.marker {
  position: relative;
  z-index: 1;
  justify-self: center;
  width: 11px;
  height: 11px;
  margin-top: 7px;
  border-radius: 50%;
  background: var(--paper);
  border: 2px solid #4B5A78;
}

.current .marker {
  border-color: var(--pen);
  background: var(--pen);
  box-shadow: 0 0 0 4px rgba(77, 168, 255, 0.16);
}

.role {
  font-size: 1.3rem;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -0.005em;
  color: #F4F7FC;
}

.org {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin-top: 4px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--graphite);
}

/* small, single-color icons: present but quiet */
.mini {
  flex: none;
  color: var(--graphite);
  opacity: 0.85;
}

.org .mini {
  margin-top: 4px;
}

.points {
  list-style: none;
  margin-top: 14px;
  display: grid;
  gap: 6px;
  max-width: 62ch;
}

/* content sits a step below the title: smaller and softer */
.points li {
  position: relative;
  padding-left: 18px;
  font-size: 0.98rem;
  line-height: 1.6;
  color: #C6CFDD;
}

.points li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 8px;
  height: 1.5px;
  background: var(--graphite);
}

.tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.tags li {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--graphite);
  padding: 3px 10px;
  border-radius: 6px;
  border: 1px solid var(--rule);
}

/* ---------- side column: one quiet glass panel ---------- */
.side {
  position: sticky;
  top: calc(var(--header-h) + 24px);
  display: grid;
  gap: 28px;
  padding: 26px 26px 28px;
  border-radius: var(--card-radius);
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  box-shadow: var(--card-shadow);
}

.side-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.15rem;
  font-weight: 700;
  color: #F4F7FC;
  padding-bottom: 12px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--rule);
}

.side-title .mini {
  color: var(--pen);
  opacity: 1;
}

.side-list {
  list-style: none;
}

.side-list li {
  padding: 10px 0;
}

.side-list li + li {
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.side-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.side-icon {
  flex: none;
  margin-top: 2px;
  color: var(--graphite);
}

.side-name {
  font-size: 0.98rem;
  font-weight: 500;
  line-height: 1.4;
  color: #DCE3EE;
}

.side-from {
  color: var(--graphite);
  font-size: 0.88rem;
}

@media (max-width: 960px) {
  .exp-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .side {
    position: static;
  }
}

@media (max-width: 640px) {
  /* stack the dates above the role; the rule moves to the left edge */
  .timeline::before {
    left: 5px;
  }

  .entry {
    grid-template-columns: 11px minmax(0, 1fr);
    column-gap: 18px;
    padding-bottom: 28px;
  }

  .when {
    grid-column: 2;
    grid-row: 1;
    flex-direction: row;
    gap: 10px;
    text-align: left;
    margin-bottom: 4px;
  }

  .marker {
    grid-column: 1;
    grid-row: 1;
    margin-top: 6px;
  }

  .detail {
    grid-column: 2;
  }
}
</style>
