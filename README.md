# ha-markdown-title-design

A custom Home Assistant Lovelace card that is built as a visual replacement for markdown headings.

## Features

- Strong title style inspired by your orange dashboard design
- Optional subtitle and optional additional text
- Clean card editor inside Home Assistant UI
- Full style controls (colors, spacing, font sizes, border radius, divider)
- Perfect for section labels and sub-headings in dashboards

## Installation (HACS)

1. Open **HACS → Frontend → Custom repositories**.
2. Add this repository URL and choose **Dashboard**.
3. Install **ha-markdown-title-design**.
4. Add the resource if required:

```yaml
url: /hacsfiles/ha-markdown-title-design/ha-markdown-title-design.js
type: module
```

## Example configuration

```yaml
type: custom:ha-markdown-title-design
title: Wohnzimmer
subtitle: Lichtgruppe
text: Optional additional text
align: center
background_start: "#ffad10"
background_end: "#ff9f00"
show_divider: false
```

## Main options

- `title`: Main heading text
- `subtitle`: Smaller line below title
- `text`: Optional body text for extra context
- `align`: `left`, `center`, or `right`
- `uppercase_title`: Uppercase title rendering
- `show_divider`: Displays a divider line under heading block
- Style settings for colors, sizes, spacing and radius are available in the card editor
