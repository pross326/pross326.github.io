<template>
  <div class="sheet">
    <div v-if="sent" ref="done" class="done" tabindex="-1" role="status">
      <svg class="tick" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" pathLength="1" /><path d="M20 33l8.5 8.5L45 25" pathLength="1" /></svg>
      <h3>Request sent</h3>
      <p>I'll {{ sent.contact === "Email" ? "email" : "text" }} you at <strong>{{ sent.to }}</strong> within a day or two with a price. Nothing gets printed until you say yes.</p>
      <button type="button" class="btn btn-quiet" @click="startOver">Request another print</button>
    </div>

    <v-form v-else ref="form" :validate-on="tried ? 'input' : 'submit'" @submit.prevent="step < 3 ? next() : send()">
      <ol class="progress" aria-label="Steps">
        <li v-for="(name, i) in steps" :key="name" :class="{ now: step === i + 1, past: step > i + 1 }" :aria-current="step === i + 1 ? 'step' : null">
          <button v-if="step > i + 1" type="button" @click="go(i + 1)">{{ name }}<span class="visually-hidden">, done. Go back and edit</span></button>
          <span v-else>{{ name }}</span>
        </li>
      </ol>

      <h3 ref="heading" class="step-title" tabindex="-1">{{ titles[step - 1] }}</h3>

      <!-- slides in from the side you are heading toward -->
      <div :key="step" class="panel" :class="{ back: goingBack }">
      <!-- 1: what to print -->
      <template v-if="step === 1">
        <template v-if="item">
          <div class="picked">
            <span class="picked-icon"><v-icon :icon="item.icon" size="24" /></span>
            <p><strong>{{ item.name }}</strong><br />{{ item.desc }}</p>
            <button type="button" class="text-btn" @click="clearItem">Change</button>
          </div>
          <label class="ask" for="details">{{ item.ask }}</label>
          <v-textarea id="details" v-model="f.details" rows="3" auto-grow :rules="[required('Add a few details so I know what to print')]" />
        </template>

        <template v-else>
          <ChoiceGroup v-model="f.have" name="have" legend="Which sounds like you?" cards :options="starts" />

          <template v-if="f.have === 'link'">
            <v-text-field v-model="f.link" label="Paste the link here" inputmode="url" autocapitalize="off"
              :rules="[required('Paste the link to what you found'), isUrl]" @blur="tidyLink" />
            <p class="help">
              Still looking? <a href="https://makerworld.com/" target="_blank" rel="noopener">Browse free designs on MakerWorld<span class="visually-hidden"> (opens in a new tab)</span></a>,
              then copy the page's address. If a design can't be sold as a print, I'll suggest a similar one.
            </p>
            <v-textarea v-model="f.details" label="Anything to add? (optional)" rows="2" auto-grow />
          </template>

          <template v-else-if="f.have === 'file'">
            <v-text-field v-model="f.link" label="Paste a share link (optional)" inputmode="url" autocapitalize="off"
              :rules="[isUrl]" @blur="tidyLink" />
            <p class="help">Put the file in Google Drive or Dropbox and allow anyone with the link to open it. No link? Leave this blank and I'll tell you where to send it.
              You can also make your own in <a href="https://makerworld.com/makerlab" target="_blank" rel="noopener">MakerLab<span class="visually-hidden"> (opens in a new tab)</span></a>.</p>
            <v-textarea v-model="f.details" label="What is it? (optional)" rows="2" auto-grow />
          </template>

          <template v-else>
            <v-textarea v-model="f.details" label="What do you need?" rows="3" auto-grow
              :rules="[required('Describe what you need')]" />
            <p class="help">What it's for, its measurements and anything it has to fit. The more exact the numbers, the better the fit.</p>
          </template>
        </template>

        <v-text-field v-if="item || f.have === 'idea'" v-model="f.link" label="Link to a photo or example (optional)"
          inputmode="url" autocapitalize="off" :rules="[isUrl]" @blur="tidyLink" />
      </template>

      <!-- 2: size, color, quantity -->
      <template v-else-if="step === 2">
        <ChoiceGroup v-model="f.size" name="size" legend="About how big?" sizes :options="sizeOptions" />
        <p class="help">{{ sizeHelp }}</p>

        <ColorPicker v-model="f.colors" />
        <p v-if="f.colors.length > 1" class="help">Pick up to four.</p>
        <template v-if="wantsNewColor">
          <v-text-field v-model="f.newColor" label="What color do you want?" :rules="[required('Enter the color you want')]" />
          <p class="help">I don't have this one yet, so I'd buy it for your print. There's a small charge, shown on the last step.</p>
        </template>

        <p class="ask">How many?</p>
        <QuantityStepper v-model="f.quantity" />
      </template>

      <!-- 3: delivery and contact -->
      <template v-else>
        <ChoiceGroup v-model="f.delivery" name="delivery" legend="How do you want to get it?" :options="deliveryOptions" />
        <p v-if="f.delivery === 'pickup'" class="help">We'll agree on a public spot near Rolesville.</p>
        <template v-else>
          <v-text-field v-model="f.zip" label="ZIP code" inputmode="numeric" autocomplete="postal-code" maxlength="5"
            :rules="[(v) => /^\d{5}$/.test(v || '') || 'Enter a 5-digit ZIP code']" />
          <p class="help">I use this to look up shipping. I'll ask for your address once you've accepted the price.</p>
        </template>

        <div class="row">
          <v-text-field v-model="f.name" label="Your name" autocomplete="name" :rules="[required('Enter your name')]" />
          <v-text-field v-model="f.phone" label="Phone number" type="tel" autocomplete="tel"
            :rules="[(v) => (v || '').replace(/\D/g, '').length >= 10 || 'Enter a 10-digit phone number']" />
        </div>

        <ChoiceGroup v-model="f.contact" name="contact" legend="How should I send your price?" :options="contactOptions" />
        <v-text-field v-if="f.contact === 'Email'" v-model="f.email" label="Your email" type="email" autocomplete="email"
          :rules="[(v) => /.+@.+\..+/.test(v || '') || 'Enter a valid email address']" />

        <dl class="review">
          <div><dt>Print</dt><dd>{{ summary.print }}</dd><button type="button" class="text-btn" @click="go(1)">Edit<span class="visually-hidden"> print</span></button></div>
          <div><dt>Options</dt><dd>{{ summary.options }}</dd><button type="button" class="text-btn" @click="go(2)">Edit<span class="visually-hidden"> options</span></button></div>
        </dl>

        <v-checkbox v-if="needsPermission" v-model="f.rights" class="rights"
          label="I made this design, or I have permission to have it printed" hide-details />
      </template>

      </div>

      <!-- Spam trap: people never see it, bots fill it in -->
      <input v-model="f.trap" class="visually-hidden" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" />

      <p v-if="error" class="error" role="alert">
        Your request didn't send. Try again, or email it to <a :href="mailto">{{ EMAIL }}</a>.
      </p>

      <div class="foot">
        <!-- no prices until the last step, once there's something real to estimate -->
        <div v-if="step === 3" class="quote" aria-live="polite">
          <p v-if="range">Estimate: <strong :key="range" class="bump">{{ range }}</strong> before shipping</p>
          <p v-else><strong>Your price depends on the design</strong></p>
          <p v-if="priceNote">{{ priceNote }}</p>
          <p>I'll send you an exact price first. You only pay if you say yes.</p>
        </div>
        <div class="nav">
          <button v-if="step > 1" type="button" class="btn btn-quiet" @click="go(step - 1)">Back</button>
          <button v-if="step < 3" type="submit" class="btn btn-primary go">Next</button>
          <button v-else type="submit" class="btn btn-primary go" :disabled="sending || needsRights"
            :aria-describedby="needsRights ? 'rights-hint' : null">{{ sending ? "Sending..." : "Send request" }}</button>
        </div>
      </div>
      <p v-if="step === 3 && needsRights" id="rights-hint" class="fine">Check the permission box above to send.</p>
    </v-form>
  </div>
</template>

<script>
import ChoiceGroup from "./ChoiceGroup.vue";
import ColorPicker from "./ColorPicker.vue";
import QuantityStepper from "./QuantityStepper.vue";
import { EMAIL, FORM_ENDPOINT, OTHER, PRICING, SIZES, STARTS, money, priceRange } from "./shop.js";

const blank = () => ({
  have: "link", link: "", details: "", size: "unsure", quantity: 1, colors: [], newColor: "",
  delivery: "pickup", zip: "", name: "", phone: "", contact: "Text", email: "", rights: false, trap: "",
});

export default {
  name: "RequestForm",
  components: { ChoiceGroup, ColorPicker, QuantityStepper },
  data() {
    return {
      EMAIL,
      newColorFee: money(PRICING.newColor),
      f: blank(),
      item: null,
      sending: false,
      error: false,
      sent: null,
      step: 1,
      goingBack: false,
      changedAt: 0,
      tried: false, // after a failed Next or Send, errors clear as people type
      steps: ["Your print", "Options", "Delivery"],
      titles: ["What do you want printed?", "Size, color and quantity", "Delivery and contact"],
      starts: STARTS,
      deliveryOptions: [
        { value: "pickup", label: "Pick it up" },
        { value: "ship", label: "Ship it to me" },
      ],
      contactOptions: [{ value: "Text", label: "Text me" }, { value: "Email", label: "Email me" }],
    };
  },
  computed: {
    // Linked models and files already have a size, so nobody has to guess one
    noSize() {
      if (this.item) return "The usual size";
      return this.f.have === "idea" ? "Not sure" : "Same as the design";
    },
    sizeHelp() {
      if (this.size) return `About ${this.size.inches} inches, like ${this.size.like}. A guess is fine. I'll check before printing.`;
      if (this.item) return "I'll use the details you gave me.";
      return this.f.have === "idea" ? "That's fine. I'll suggest a size." : "I'll print it at the size it was designed.";
    },
    summary() {
      const f = this.f;
      const start = { link: "From your link", file: "From your file", idea: "Your idea" }[f.have];
      return {
        print: [this.item?.name || start, f.details.trim()].filter(Boolean).join(": "),
        options: [
          this.size ? `${this.size.label} (${this.size.inches} in)` : this.noSize,
          f.colors.map((c) => (c === OTHER ? f.newColor : c)).join(" and ") || "Any color",
          `Quantity ${f.quantity}`,
        ].join(", "),
      };
    },
    needsPermission() {
      return !this.item && this.f.have === "file";
    },
    sizeOptions() {
      return [
        { value: "unsure", label: this.noSize },
        ...SIZES.map((s) => ({ value: s.id, label: `${s.label} (${s.inches} in)` })),
      ];
    },
    size() {
      return SIZES.find((s) => s.id === this.f.size);
    },
    needsRights() {
      return this.needsPermission && !this.f.rights;
    },
    wantsNewColor() {
      return this.f.colors.includes(OTHER);
    },
    priceNote() {
      const notes = [];
      if (this.wantsNewColor) notes.push(`${this.range ? "Includes" : "Add"} ${this.newColorFee} for me to buy ${this.f.newColor}.`);
      if (this.f.colors.length > 1) notes.push("Extra colors use more filament, so it can go up a little.");
      return notes.join(" ");
    },
    range() {
      // A listed item has its own weight and time, so use those until a size is picked
      const basis = this.size || this.item;
      if (!basis) return "";
      return priceRange(basis, this.f.quantity, this.wantsNewColor ? PRICING.newColor : 0);
    },
    // Field names double as the row labels in the email
    fields() {
      const f = this.f;
      return Object.fromEntries(Object.entries({
        "Print": this.item?.name,
        "They have": this.item ? "" : { link: "A link", file: "A file", idea: "An idea" }[f.have],
        "Link": f.link,
        "Details": f.details,
        "Size": this.size ? `${this.size.label}, about ${this.size.inches} in (their guess)` : this.noSize,
        "Quantity": String(f.quantity),
        "Color": f.colors.filter((c) => c !== OTHER).join(", ") || (this.wantsNewColor ? "" : "Any"),
        "Color to buy": this.wantsNewColor ? `${f.newColor} (+${this.newColorFee})` : "",
        "Estimate they saw": this.range ? `${this.range} before shipping` : "",
        "Getting it": f.delivery === "pickup" ? "Pickup" : `Ship to ZIP ${f.zip}`,
        "Name": f.name,
        "Phone": f.phone,
        "Reply by": f.contact,
        "email": f.contact === "Email" ? f.email : "", // lowercase: Formspree uses it as reply-to
        "Rights confirmed": this.needsPermission && f.rights ? "Yes" : "",
      }).filter(([, v]) => v));
    },
    subject() {
      return `3D print request from ${this.f.name}${this.item ? `: ${this.item.name}` : ""}`;
    },
    mailto() {
      const body = Object.entries(this.fields).map(([k, v]) => `${k}: ${v}`).join("\n");
      return `mailto:${EMAIL}?subject=${encodeURIComponent(this.subject)}&body=${encodeURIComponent(body)}`;
    },
  },
  methods: {
    required: (message) => (v) => !!(v || "").trim() || message,
    // People often paste a link without the https://
    withHttps(link) {
      const v = (link || "").trim();
      return v && !/^[a-z]+:/i.test(v) && /^[^\s/]+\.[^\s]+$/.test(v) ? `https://${v}` : v;
    },
    tidyLink() {
      this.f.link = this.withHttps(this.f.link);
    },
    isUrl(v) {
      const link = this.withHttps(v);
      if (!link) return true;
      try {
        if (/^https?:$/.test(new URL(link).protocol)) return true;
      } catch { /* not a link */ }
      return "That isn't a link. Copy the page's whole address and paste it here.";
    },
    // Called by the page: start with a listed item, a size, or one of the three ways in
    pickItem(item) {
      if (this.item !== item) Object.assign(this.f, { details: "", link: "", size: "unsure" });
      this.item = item;
      this.sent = null;
      this.step = 1;
    },
    pickStart(have, details) {
      this.clearItem();
      if (details) this.f.details = details;
      this.f.have = have;
      this.sent = null;
      this.step = 1;
    },
    pickSize(id) {
      this.f.size = id;
      this.sent = null;
      this.step = 1;
    },
    clearItem() {
      if (this.item) Object.assign(this.f, { details: "", link: "" });
      this.item = null;
    },
    async go(step) {
      this.goingBack = step < this.step;
      this.changedAt = Date.now();
      this.step = step;
      this.tried = false;
      this.error = false;
      await this.$nextTick();
      this.$refs.heading.focus({ preventScroll: true });
      const top = this.$el.getBoundingClientRect().top;
      if (top < 68 || top > window.innerHeight / 2) this.$el.scrollIntoView({ behavior: "instant" });
    },
    async isValid() {
      this.tidyLink();
      await this.$nextTick();
      const { valid } = await this.$refs.form.validate();
      if (valid) return true;
      this.tried = true;
      await this.$nextTick();
      this.$el.querySelector(".v-input--error input, .v-input--error textarea")?.focus();
      return false;
    },
    async next() {
      if (Date.now() - this.changedAt < 400) return; // a double-click shouldn't skip a step
      if (await this.isValid()) this.go(this.step + 1);
    },
    async send() {
      if (this.sending || this.needsRights || !(await this.isValid())) return;
      this.sending = true;
      this.error = false;
      try {
        const data = new FormData();
        data.append("_subject", this.subject);
        data.append("_gotcha", this.f.trap);
        Object.entries(this.fields).forEach(([k, v]) => data.append(k, v));
        const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data });
        if (!res.ok) throw new Error(`Formspree responded ${res.status}`);

        window.gtag?.("event", "generate_lead", { item: this.item?.id || "custom" });
        this.sent = { contact: this.f.contact, to: this.f.contact === "Email" ? this.f.email : this.f.phone };
        await this.$nextTick();
        this.$refs.done.focus();
      } catch {
        this.error = true;
      } finally {
        this.sending = false;
      }
    },
    startOver() {
      const { name, phone, contact, email } = this.f;
      this.f = { ...blank(), name, phone, contact, email };
      this.item = null;
      this.sent = null;
      this.step = 1;
    },
  },
};
</script>

<style scoped>
.sheet {
  background: var(--sheet);
  border: 1px solid var(--rule);
  border-radius: var(--card-radius);
  padding: 32px;
}

.row { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
.sheet :deep(.v-input) { margin-bottom: 4px; }
.help { margin: -4px 0 20px; font-size: 0.95rem; color: var(--graphite); }
.sheet :deep(.v-input--error) + .help { margin-top: 6px; }
.choice + .help { margin-top: -10px; }
.rights :deep(.v-label) { opacity: 1; }

.progress { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 28px; }
.progress li { position: relative; padding-top: 4px; color: var(--graphite); }
.progress li::before, .progress li::after { content: ""; position: absolute; inset: 0 0 auto; height: 4px; background: var(--rule); }
.progress li::after { background: var(--pen); transform: scaleX(0); transform-origin: left; transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1); }
.progress .now::after, .progress .past::after { transform: none; }
.progress li > * { display: flex; align-items: center; min-height: 44px; }
.progress .now { color: var(--ink); font-weight: 600; }
.progress button { width: 100%; color: var(--pen); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.panel { animation: arrive 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
.panel.back { animation-name: arrive-back; }
@keyframes arrive { from { opacity: 0; transform: translateX(28px); } }
@keyframes arrive-back { from { opacity: 0; transform: translateX(-28px); } }
.bump { display: inline-block; animation: bump 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
@keyframes bump { from { opacity: 0; transform: translateY(8px); } }
.step-title { font-size: 1.5rem; line-height: 1.25; margin-bottom: 20px; }
.step-title:focus { outline: none; }

.ask { display: block; font-weight: 600; margin-bottom: 8px; }
.picked { display: grid; grid-template-columns: 48px 1fr auto; gap: 14px; align-items: center; margin-bottom: 24px; color: var(--graphite); }
.picked strong { color: var(--ink); }
.picked-icon { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: var(--radius); background: var(--pen-tint); color: var(--pen); }
.sheet .text-btn { min-height: 44px; padding: 0 4px; color: var(--pen); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }

.review { margin: 4px 0 8px; }
.review div { display: grid; grid-template-columns: 72px minmax(0, 1fr) auto; gap: 12px; align-items: center; border-top: 1px solid var(--rule); padding: 6px 0; }
.review dt { color: var(--graphite); }
.review dd { overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }

.foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--rule); }
.quote { color: var(--graphite); }
.quote strong { font-size: 1.375rem; color: var(--ink); }
.nav { display: flex; gap: 10px; flex: none; margin-left: auto; }
/* Vuetify's reset makes buttons inherit their text color, so set it again here */
.sheet .go { min-width: 130px; color: var(--on-pen); }
.sheet .go:disabled { color: var(--graphite); }
.fine { margin-top: 12px; font-size: 0.95rem; color: var(--graphite); text-align: right; }
.error { margin: 8px 0; color: var(--red-pen); }

.tick { width: 64px; height: 64px; margin-bottom: 16px; fill: none; stroke: var(--green); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.tick > * { stroke-dasharray: 1; animation: draw 0.6s ease-out backwards; }
.tick path { animation-delay: 0.45s; animation-duration: 0.35s; }
@keyframes draw { from { stroke-dashoffset: 1; opacity: 0; } 1% { opacity: 1; } }
.done:focus { outline: none; }
.done h3 { font-size: 1.5rem; margin-bottom: 10px; color: var(--green); }
.done p { margin-bottom: 24px; overflow-wrap: anywhere; }

@media (prefers-reduced-motion: reduce) {
  .tick path { animation-delay: 0s; }
}

@media (max-width: 520px) {
  .sheet { padding: 24px 16px; }
  .row { grid-template-columns: 1fr; }
  .foot { flex-direction: column; align-items: stretch; gap: 16px; }
  .nav { margin-left: 0; }
  .nav .go { flex: 1; }
  .fine { text-align: center; }
}
</style>
