class HaMarkdownTitleDesignCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("ha-markdown-title-design-editor");
  }

  static getStubConfig() {
    return {
      type: "custom:ha-markdown-title-design",
      title: "Living Room",
      subtitle: "Lights and media",
    };
  }

  constructor() {
    super();
    this._hass = null;
    this.config = null;
    this._rootReady = false;
    this._refs = {};
  }

  setConfig(config) {
    if (!config) {
      throw new Error("Invalid configuration.");
    }

    this.config = {
      title: "",
      subtitle: "",
      text: "",
      align: "center",
      background_start: "#ffad10",
      background_end: "#ff9f00",
      title_color: "#ffffff",
      subtitle_color: "rgba(255,255,255,0.88)",
      text_color: "rgba(255,255,255,0.92)",
      title_size: 42,
      subtitle_size: 22,
      text_size: 16,
      padding_top: 28,
      padding_bottom: 24,
      padding_left: 24,
      padding_right: 24,
      border_radius: 28,
      min_height: 130,
      title_weight: 800,
      subtitle_weight: 600,
      text_weight: 500,
      subtitle_spacing: 10,
      text_spacing: 14,
      show_divider: false,
      divider_color: "rgba(255,255,255,0.34)",
      divider_width: 96,
      divider_height: 2,
      uppercase_title: false,
      ...config,
    };

    this._ensureRoot();
    this._updateCard();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this.config) return;
    this._ensureRoot();
    this._updateCard();
  }

  getCardSize() {
    return 1;
  }

  _ensureRoot() {
    if (this._rootReady) return;

    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        ha-card {
          overflow: hidden;
          border-radius: var(--card-radius, 28px);
        }

        .card {
          box-sizing: border-box;
          min-height: var(--card-min-height, 130px);
          border-radius: var(--card-radius, 28px);
          padding: var(--card-padding-top, 28px) var(--card-padding-right, 24px)
            var(--card-padding-bottom, 24px) var(--card-padding-left, 24px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: var(--content-align, center);
          text-align: var(--text-align, center);
          background: linear-gradient(180deg, var(--bg-start), var(--bg-end));
          box-shadow: 0 9px 24px rgba(0, 0, 0, 0.2);
        }

        .title {
          color: var(--title-color, #fff);
          font-size: var(--title-size, 42px);
          font-weight: var(--title-weight, 800);
          line-height: 1.12;
          letter-spacing: 0.01em;
          margin: 0;
          word-break: break-word;
        }

        .subtitle {
          margin-top: var(--subtitle-spacing, 10px);
          color: var(--subtitle-color, rgba(255,255,255,0.88));
          font-size: var(--subtitle-size, 22px);
          font-weight: var(--subtitle-weight, 600);
          line-height: 1.2;
          word-break: break-word;
        }

        .divider {
          margin-top: 14px;
          width: var(--divider-width, 96px);
          height: var(--divider-height, 2px);
          border-radius: 999px;
          background: var(--divider-color, rgba(255,255,255,0.34));
        }

        .text {
          margin-top: var(--text-spacing, 14px);
          color: var(--text-color, rgba(255,255,255,0.92));
          font-size: var(--text-size, 16px);
          font-weight: var(--text-weight, 500);
          line-height: 1.35;
          width: 100%;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .hidden {
          display: none !important;
        }
      </style>

      <ha-card>
        <div class="card" id="card">
          <div class="title" id="title"></div>
          <div class="subtitle" id="subtitle"></div>
          <div class="divider" id="divider"></div>
          <div class="text" id="text"></div>
        </div>
      </ha-card>
    `;

    this._refs = {
      card: this.shadowRoot.getElementById("card"),
      title: this.shadowRoot.getElementById("title"),
      subtitle: this.shadowRoot.getElementById("subtitle"),
      divider: this.shadowRoot.getElementById("divider"),
      text: this.shadowRoot.getElementById("text"),
    };

    this._rootReady = true;
  }

  _safeNumber(value, fallback, min = Number.NEGATIVE_INFINITY) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(min, parsed);
  }

  _updateCard() {
    if (!this._rootReady || !this.config) return;

    const title = String(this.config.title || "").trim();
    const subtitle = String(this.config.subtitle || "").trim();
    const bodyText = String(this.config.text || "").trim();

    const align = ["left", "center", "right"].includes(this.config.align)
      ? this.config.align
      : "center";

    this._refs.card.style.setProperty("--bg-start", this.config.background_start);
    this._refs.card.style.setProperty("--bg-end", this.config.background_end);
    this._refs.card.style.setProperty("--title-color", this.config.title_color);
    this._refs.card.style.setProperty("--subtitle-color", this.config.subtitle_color);
    this._refs.card.style.setProperty("--text-color", this.config.text_color);
    this._refs.card.style.setProperty("--title-size", `${this._safeNumber(this.config.title_size, 42, 10)}px`);
    this._refs.card.style.setProperty("--subtitle-size", `${this._safeNumber(this.config.subtitle_size, 22, 8)}px`);
    this._refs.card.style.setProperty("--text-size", `${this._safeNumber(this.config.text_size, 16, 8)}px`);
    this._refs.card.style.setProperty("--card-padding-top", `${this._safeNumber(this.config.padding_top, 28, 0)}px`);
    this._refs.card.style.setProperty("--card-padding-bottom", `${this._safeNumber(this.config.padding_bottom, 24, 0)}px`);
    this._refs.card.style.setProperty("--card-padding-left", `${this._safeNumber(this.config.padding_left, 24, 0)}px`);
    this._refs.card.style.setProperty("--card-padding-right", `${this._safeNumber(this.config.padding_right, 24, 0)}px`);
    this._refs.card.style.setProperty("--card-radius", `${this._safeNumber(this.config.border_radius, 28, 0)}px`);
    this._refs.card.style.setProperty("--card-min-height", `${this._safeNumber(this.config.min_height, 130, 0)}px`);
    this._refs.card.style.setProperty("--title-weight", `${this._safeNumber(this.config.title_weight, 800, 100)}`);
    this._refs.card.style.setProperty("--subtitle-weight", `${this._safeNumber(this.config.subtitle_weight, 600, 100)}`);
    this._refs.card.style.setProperty("--text-weight", `${this._safeNumber(this.config.text_weight, 500, 100)}`);
    this._refs.card.style.setProperty("--subtitle-spacing", `${this._safeNumber(this.config.subtitle_spacing, 10, 0)}px`);
    this._refs.card.style.setProperty("--text-spacing", `${this._safeNumber(this.config.text_spacing, 14, 0)}px`);
    this._refs.card.style.setProperty("--divider-color", this.config.divider_color);
    this._refs.card.style.setProperty("--divider-width", `${this._safeNumber(this.config.divider_width, 96, 10)}px`);
    this._refs.card.style.setProperty("--divider-height", `${this._safeNumber(this.config.divider_height, 2, 1)}px`);

    const cssAlign = align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center";
    this._refs.card.style.setProperty("--content-align", cssAlign);
    this._refs.card.style.setProperty("--text-align", align);

    this._refs.title.textContent = this.config.uppercase_title ? title.toUpperCase() : title;
    this._refs.subtitle.textContent = subtitle;
    this._refs.text.textContent = bodyText;

    this._refs.title.classList.toggle("hidden", !title);
    this._refs.subtitle.classList.toggle("hidden", !subtitle);
    this._refs.text.classList.toggle("hidden", !bodyText);

    const hasVisibleTitleBlock = !!title || !!subtitle;
    this._refs.divider.classList.toggle("hidden", !(this.config.show_divider && hasVisibleTitleBlock));
  }
}

class HaMarkdownTitleDesignEditor extends HTMLElement {
  constructor() {
    super();
    this._hass = null;
    this._config = {};
    this._rootReady = false;
  }

  setConfig(config) {
    this._config = { ...config };
    this._ensureRoot();
    this._updateValues();
  }

  set hass(hass) {
    this._hass = hass;
    this._ensureRoot();
    this._updateValues();
  }

  _ensureRoot() {
    if (this._rootReady) return;

    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          padding-top: 6px;
        }

        .layout {
          display: grid;
          gap: 14px;
        }

        .section {
          border-radius: 12px;
          border: 1px solid var(--divider-color, rgba(120,120,120,0.35));
          padding: 12px;
        }

        .title {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .grid {
          display: grid;
          gap: 10px;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field.checkbox {
          flex-direction: row;
          align-items: center;
          min-height: 40px;
          gap: 10px;
        }

        label {
          font-size: 0.9rem;
          font-weight: 600;
        }

        input,
        select,
        textarea {
          box-sizing: border-box;
          width: 100%;
          padding: 9px 11px;
          border-radius: 9px;
          border: 1px solid var(--divider-color, #999);
          background: var(--card-background-color, #fff);
          color: var(--primary-text-color, #000);
          font: inherit;
        }

        textarea {
          min-height: 96px;
          resize: vertical;
        }

        input[type="checkbox"] {
          width: 18px;
          height: 18px;
          margin: 0;
          padding: 0;
        }

        input[type="color"] {
          min-height: 42px;
          padding: 4px;
          cursor: pointer;
        }
      </style>

      <div class="layout">
        <div class="section">
          <div class="title">Content</div>
          <div class="grid">
            ${this._textField("Title", "title")}
            ${this._textField("Subtitle", "subtitle")}
            ${this._selectField("Alignment", "align", ["left", "center", "right"])}
            ${this._checkboxField("Uppercase title", "uppercase_title")}
            ${this._checkboxField("Show divider", "show_divider")}
            ${this._textareaField("Additional text", "text")}
          </div>
        </div>

        <div class="section">
          <div class="title">Style</div>
          <div class="grid">
            ${this._colorField("Background start", "background_start")}
            ${this._colorField("Background end", "background_end")}
            ${this._colorField("Title color", "title_color")}
            ${this._textField("Subtitle color", "subtitle_color")}
            ${this._textField("Text color", "text_color")}
            ${this._textField("Divider color", "divider_color")}

            ${this._numberField("Title size", "title_size", 10)}
            ${this._numberField("Subtitle size", "subtitle_size", 8)}
            ${this._numberField("Text size", "text_size", 8)}
            ${this._numberField("Title weight", "title_weight", 100)}
            ${this._numberField("Subtitle weight", "subtitle_weight", 100)}
            ${this._numberField("Text weight", "text_weight", 100)}
            ${this._numberField("Card min height", "min_height", 0)}
            ${this._numberField("Border radius", "border_radius", 0)}
            ${this._numberField("Padding top", "padding_top", 0)}
            ${this._numberField("Padding right", "padding_right", 0)}
            ${this._numberField("Padding bottom", "padding_bottom", 0)}
            ${this._numberField("Padding left", "padding_left", 0)}
            ${this._numberField("Subtitle spacing", "subtitle_spacing", 0)}
            ${this._numberField("Text spacing", "text_spacing", 0)}
            ${this._numberField("Divider width", "divider_width", 10)}
            ${this._numberField("Divider height", "divider_height", 1)}
          </div>
        </div>
      </div>
    `;

    this.shadowRoot.addEventListener("change", (event) => this._valueChanged(event));
    this._rootReady = true;
  }

  _textField(label, key) {
    return `<div class="field"><label>${label}</label><input data-field="${key}" type="text"></div>`;
  }

  _numberField(label, key, min) {
    return `<div class="field"><label>${label}</label><input data-field="${key}" type="number" min="${min}" step="1"></div>`;
  }

  _colorField(label, key) {
    return `<div class="field"><label>${label}</label><input data-field="${key}" type="color"></div>`;
  }

  _checkboxField(label, key) {
    return `<div class="field checkbox"><label>${label}</label><input data-field="${key}" type="checkbox"></div>`;
  }

  _textareaField(label, key) {
    return `<div class="field"><label>${label}</label><textarea data-field="${key}"></textarea></div>`;
  }

  _selectField(label, key, options) {
    const optionHtml = options
      .map((option) => `<option value="${option}">${option}</option>`)
      .join("");

    return `<div class="field"><label>${label}</label><select data-field="${key}">${optionHtml}</select></div>`;
  }

  _valueChanged(event) {
    const target = event?.target;
    if (!target?.dataset?.field) return;

    const key = target.dataset.field;
    const nextConfig = { ...this._config };

    if (target.type === "checkbox") {
      nextConfig[key] = target.checked;
    } else if (target.type === "number") {
      const parsed = Number(target.value);
      nextConfig[key] = Number.isFinite(parsed) ? parsed : target.value;
    } else {
      nextConfig[key] = target.value;
    }

    this._config = nextConfig;

    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: nextConfig },
        bubbles: true,
        composed: true,
      })
    );
  }

  _updateValues() {
    if (!this._rootReady || !this._config) return;

    const fields = this.shadowRoot.querySelectorAll("[data-field]");
    fields.forEach((field) => {
      const key = field.dataset.field;
      const value = this._config[key];

      if (field.type === "checkbox") {
        field.checked = value === true;
        return;
      }

      if (value == null) {
        field.value = "";
      } else {
        field.value = String(value);
      }
    });
  }
}

if (!customElements.get("ha-markdown-title-design")) {
  customElements.define("ha-markdown-title-design", HaMarkdownTitleDesignCard);
}

if (!customElements.get("ha-markdown-title-design-editor")) {
  customElements.define("ha-markdown-title-design-editor", HaMarkdownTitleDesignEditor);
}

window.customCards = window.customCards || [];

if (!window.customCards.some((card) => card.type === "ha-markdown-title-design")) {
  window.customCards.push({
    type: "ha-markdown-title-design",
    name: "HA Markdown Title Design",
    preview: true,
    description: "Stylish title/subtitle card that can replace markdown cards in Home Assistant dashboards.",
    documentationURL: "https://github.com/404GamerNotFound/ha-markdown-title-design",
  });
}
