<template>
  <section id="teleflex" class="section">
    <div class="wrap">
      <header class="section-head">
        <h2 class="section-title">At Teleflex</h2>
        <p class="section-lede">
          I'm on the Web Application Services team, working with business units worldwide on
          teleflex.com, product microsites and internal apps. I also lead how our team works with AI.
          A few things I've owned:
        </p>
      </header>

      <ul class="wins">
        <li v-for="w in wins" :key="w.title">
          <h3>{{ w.title }}</h3>
          <p>{{ w.body }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: "TeleflexWork",
  data() {
    return {
      wins: [
        {
          title: "Led AI workflow adoption",
          body: "Introduced and lead the AI-assisted workflows our team uses day to day, from PatchWork to a Copilot Studio assistant that parses incoming tickets and alerts the team in Teams.",
        },
        {
          title: "Closed two security holes",
          body: "Found and fixed two DOM-based cross-site scripting vulnerabilities on teleflex.com.",
        },
        {
          title: "Shipped a product launch on deadline",
          body: "Built and released the EZPLAZ product page, with a persistent safety-information bar and vanity URLs, and coordinated the release with the business unit.",
        },
        {
          title: "Designed a regional site system",
          body: "Created the design system for Teleflex Italia: type, color and a standard product table used across its ostomy product pages.",
        },
        {
          title: "Set the storage architecture for a migration",
          body: "Proposed the Azure Blob Storage design the team adopted for moving tens of thousands of documents out of a legacy system.",
        },
        {
          title: "Shipped multilingual microsites",
          body: "Delivered microsites in Polish, Czech and Slovak and connected their forms to Marketo.",
        },
      ],
    };
  },
};
</script>

<style scoped>
.wins {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 56px;
}

.wins li {
  padding: 22px 0;
  border-top: 1px solid var(--rule);
}

.wins h3 {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.wins p {
  color: var(--graphite);
  max-width: 52ch;
}

@media (max-width: 760px) {
  .wins {
    grid-template-columns: 1fr;
  }
}
</style>
