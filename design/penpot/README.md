# Myfolio Penpot Design Suite

This folder contains the editable design source for the public portfolio and its CMS. The complete product design generator is `plugin/plugin-v10.js`. The reference-led homepage showcase generator is `plugin/plugin-v11.js`, referenced by `plugin/manifest.json`. It creates native Penpot boards, shapes, components, and text; Persian and English copy remains editable text. Personal identity, title, expertise, portrait, availability, and social links use explicit placeholders rather than invented profile details. Sample content is marked `DEMO`.

## Frame set

The Penpot file contains six pages and 106 boards:

| Page | Boards | Coverage |
| --- | ---: | --- |
| `00 · Design System` | 6 | Light and Dark foundations; shared components; spatial identity and interaction principles |
| `01 · Public website` | 8 | Homepage, Desktop and Mobile, Persian and English, Light and Dark |
| `02 · Case studies` | 8 | Project detail, Desktop and Mobile, Persian and English, Light and Dark |
| `03 · Public interactions` | 12 | Contact drawer, mobile contact sheet, responsive navigation in both languages and themes |
| `04 · CMS screens` | 64 | Nine CMS modules in both languages and themes; Dashboard, Posts and Post editor responsive on tablet/mobile |
| `05 · Visual direction / Showcase` | 8 | Reference-led homepage composition, Desktop and Mobile, Persian and English, Light and Dark |

CMS modules: Dashboard, Profile, Posts & timeline, Categories & tags, Skills & technologies, Media library, Messages, SEO & settings, and Content preview. Timeline controls are fields on the Post editor (`show_in_timeline`, `sort_order`); there is no separate timeline entity or management module. All seven post types are available: Project, Experience, Certificate, Education, Achievement, Open Source, Article.

## Load the generator in Penpot

1. Start the local manifest server from this folder: `python plugin/server.py`.
2. In Penpot, use the plugin development/import flow with `http://localhost:4177/manifest.json`.
3. Run **Myfolio Visual Showcase v11** in the existing design file to add the `05 · Visual direction / Showcase` page. It adds eight desktop and mobile boards across both themes and languages. The final set contains 106 boards across six pages.
4. Confirm the plugin reports `Complete · frames created` before closing the Penpot file.

Keep the Penpot file as the editable source of truth. The v11 showcase follows the supplied portfolio reference with an open editorial spatial composition: a portrait plane, orbit lines and atmospheric forms sit directly in the page composition, while the mobile hero has its own vertical arrangement. The prototype communicates depth through editable Penpot layers; final pointer tilt, parallax and WebGL behavior belong to the production implementation and are specified in the interaction notes.

## Layout references

- Desktop public and CMS frames: 1440 px wide.
- Tablet CMS frames: 820 px wide.
- Mobile frames: 390 px wide.
- Public homepage and Case Study are long-form screens designed for scrolling. CMS layouts use condensed navigation and stacked controls on smaller screens.
- Every public screen and CMS module has Light and Dark frames. Persian content uses RTL text; English uses LTR text.
