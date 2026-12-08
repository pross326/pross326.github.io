<template>
  <section id="contact" class="section">
    <div class="wrap contact-grid">
      <div>
        <h2 class="section-title">Say hello</h2>
        <p class="section-lede">
          Email is the fastest way to reach me.
        </p>

        <ul class="direct">
          <li>
            <a href="mailto:pross326@gmail.com" style="--c: var(--red-pen)">
              <span class="ic"><v-icon :icon="mdiEmailOutline" /></span>
              <span><strong>Email</strong>pross326@gmail.com</span>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/paul-ross-ny-nc/" target="_blank" rel="noopener" style="--c: var(--pen)">
              <span class="ic"><v-icon :icon="mdiLinkedin" /></span>
              <span><strong>LinkedIn</strong>paul-ross-ny-nc</span>
            </a>
          </li>
          <li>
            <a :href="resumeUrl" target="_blank" rel="noopener" style="--c: var(--highlighter)">
              <span class="ic"><v-icon :icon="mdiFileDocumentOutline" /></span>
              <span><strong>Resume</strong>Download PDF</span>
            </a>
          </li>
          <li>
            <a href="https://github.com/pross326" target="_blank" rel="noopener" style="--c: var(--ink)">
              <span class="ic"><v-icon :icon="mdiGithub" /></span>
              <span><strong>GitHub</strong>pross326</span>
            </a>
          </li>
        </ul>
        <p class="where">Based in Rolesville, North Carolina. Open to remote work.</p>
      </div>

      <div class="form-sheet">
        <h3 class="form-title">Or send a message</h3>
        <v-form ref="contactForm" v-model="valid" @submit.prevent="submitForm">
          <div class="field-row">
            <v-text-field v-model="form.name" label="Your name" name="name" autocomplete="name"
              :rules="[v => !!v || 'Enter your name']" />
            <v-text-field v-model="form.email" label="Your email" name="email" type="email" autocomplete="email"
              :rules="[v => !!v || 'Enter your email', v => /.+@.+\..+/.test(v) || 'Enter a valid email address']" />
          </div>
          <v-text-field v-model="form.subject" label="Subject" name="subject"
            :rules="[v => !!v || 'Enter a subject']" />
          <v-textarea v-model="form.message" label="Message" name="message" rows="5" auto-grow
            :rules="[v => !!v || 'Enter a message']" />

          <button type="submit" class="btn btn-primary send" :disabled="!valid || sending">
            {{ sending ? "Sending..." : "Send message" }}
            <svg v-if="!sending" class="btn-icon nudge-right" viewBox="0 0 24 24" aria-hidden="true"><path :d="mdiSend" fill="currentColor" /></svg>
          </button>
          <p v-if="!valid" class="hint">Fill in all four fields to send.</p>
        </v-form>
      </div>
    </div>

    <v-snackbar v-model="snackbar" :timeout="6000" :color="snackbarError ? 'error' : 'success'" location="top">
      {{ snackbarMessage }}
    </v-snackbar>
  </section>
</template>

<script>
import { mdiEmailOutline, mdiLinkedin, mdiGithub, mdiFileDocumentOutline, mdiSend } from "@mdi/js";
import resumeUrl from "../assets/PaulRossResume2026.pdf?url";

export default {
  name: "ContactView",
  data() {
    return {
      mdiEmailOutline,
      mdiLinkedin,
      mdiGithub,
      mdiFileDocumentOutline,
      mdiSend,
      resumeUrl,
      form: { name: "", email: "", subject: "", message: "" },
      valid: false,
      sending: false,
      snackbar: false,
      snackbarError: false,
      snackbarMessage: "",
    };
  },
  methods: {
    async submitForm() {
      const { valid } = await this.$refs.contactForm.validate();
      if (!valid) return;

      this.sending = true;
      try {
        const formData = new FormData();
        Object.entries(this.form).forEach(([k, v]) => formData.append(k, v));

        const res = await fetch("https://formspree.io/f/mzzppagp", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });
        if (!res.ok) throw new Error(`Formspree responded ${res.status}`);

        this.snackbarError = false;
        this.snackbarMessage = "Message sent. I'll reply within a day or two.";
        this.$refs.contactForm.reset();
      } catch (e) {
        this.snackbarError = true;
        this.snackbarMessage = "Your message didn't send. Email me directly at pross326@gmail.com.";
      } finally {
        this.sending = false;
        this.snackbar = true;
      }
    },
  },
};
</script>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: 72px;
  align-items: start;
}

.direct {
  list-style: none;
  margin-top: 32px;
  border-top: 1px solid var(--rule);
}

.direct li {
  border-bottom: 1px solid var(--rule);
}

.direct a {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 4px;
  min-height: 56px;
  text-decoration: none;
  color: var(--pen);
}

.direct a:hover strong {
  text-decoration: underline;
}

.ic {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 12px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 14%, transparent);
}

.direct span {
  display: flex;
  flex-direction: column;
  line-height: 1.35;
}

.direct strong {
  color: var(--ink);
  font-weight: 600;
}

.where {
  margin-top: 20px;
  color: var(--graphite);
}

.form-sheet {
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  border-radius: var(--card-radius);
  padding: 32px;
  box-shadow: var(--card-shadow);
}

.form-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.send {
  width: 100%;
  margin-top: 4px;
}

.hint {
  margin-top: 10px;
  font-size: 0.9rem;
  color: var(--graphite);
  text-align: center;
}

@media (max-width: 860px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 520px) {
  .field-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .form-sheet {
    padding: 24px 18px;
  }
}
</style>
