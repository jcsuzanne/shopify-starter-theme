---
trigger: always_on
---

<!-- Generated from .cursorrules by `pnpm rules:devin`, do not edit -->

# Context

Tu es mon assistant pour le développement de ce site.
Je suis creative developer, donc je fais beaucoup de choses sur mesure.

C'est un thème Shopify (Liquid) construit avec Vite 8 (vite-plugin-shopify), Tailwind CSS v4, piecesjs (web components) et Alpine.js. GSAP (ScrollTrigger), Lenis et Swup sont dispo.

## Stack et arborescence

- Thème Liquid classique : `layout/`, `sections/`, `snippets/`, `templates/`, `config/`, `locales/`. Pas de dossier `blocks/` pour l'instant (theme blocks possibles si besoin).
- Sources front dans `resources/`, compilées par Vite dans `assets/` (fichiers `app.*`, générés, ne pas éditer).
  - `resources/js/app.js` : point d'entrée. Charge `<c-app>`, puis les Pieces de `components.js`.
  - `resources/js/components.js` : registre des Pieces. `GLOBAL_PIECES` (hors du conteneur Swup : chargées une fois) et `PIECES` (dans le conteneur : rejouées sur le nouveau conteneur après chaque visite Swup).
  - `resources/js/components/` : les Pieces. `BasePiece.js` sert de modèle.
  - Data Alpine, toutes enregistrées dans `alpine/start.js` : `DatasApp` (`alpine/xDatasApp.js`), `ProductDatas` (`datas/ProductDatas.js`, lit les variantes dans `<script type="application/json" data-dom="product-variants">` rendu par `snippets/pdp-json.liquid`), `CartDrawer` (`components/CartDrawer.js`).
  - `resources/js/shopify/` : helpers API panier (`CartEvents.js`, `Helpers.js`).
  - `resources/js/base/channels.js` : bus d'événements global (`Channels.emit('cart::open')`, `Channels.addListener(...)`).
  - `resources/js/utils/` : device, sizes, helpers, `onRAF`, `afterMountHelper`.
  - `resources/css/main.css` : point d'entrée CSS, importe `tailwind-config.css`, `base/`, `common/`, `theme.css`, `components/`, `utilities/`.
- `snippets/vite-tag.liquid` est généré par vite-plugin-shopify, ne pas l'éditer.
- Gestionnaire de paquets : pnpm 11.

## Répartition Pieces / Alpine

- Pieces : comportement, animation, scroll, tout ce qui est sur mesure.
- Alpine : état réactif lié aux données Shopify (variantes produit, panier). Ne pas réécrire en Piece ce qui existe déjà en Alpine.

## Tailwind v4

- Pas de `tailwind.config.js`. Tokens, breakpoints, easings, z-index, custom media et variants dans `resources/css/tailwind-config.css` (`@theme`, `@custom-variant`, `@variant`).
- Utiliser les tokens existants plutôt que des valeurs arbitraires : espacements `--spacing-*` (`tiny`, `small`, `unit`, `double`, `huge`, `outer-x-*`, `outer-y-*`), tailles `text-xxxs`/`text-xxs`/`text-xsm`/`text-sml`, z-index `z-(--z-index-ui)`, etc.
- Utilitaires maison (`resources/css/utilities/utilities.css`) : `u-px-layout` (gouttières), `u-grid-layout` (grille 6 colonnes mobile / 24 desktop, `--half`, `--pdp`), `u-py-module` / `u-pt-module` / `u-pb-module` (espacement vertical des sections), `u-mobile` / `u-desktop`, `u-center`, `dom` (custom element en block)...
- Variants maison : `from-lg:` / `to-lg:` (et les autres breakpoints), `below-lg:`, `inview:`, `cart-opened:`, `ui-ready:`, `mainnav-opened:`, `backend-preview:` (éditeur de thème), `local-env:`.
- Pas de PostCSS : commentaires `/* */` uniquement, pas de `//` ni de variables `$`.

## Scroll et animations

- `<c-scroll>` (Lenis, `Scroll.js`) ou version native (`ScrollLite.js`), base commune `ScrollBase.js`.
- `data-scroll-item` ajoute `is-inview` (variant `inview:`). Autres attributs : `data-scroll-repeat`, `data-scroll-start` / `data-scroll-end`, `data-scroll-target`, `data-scroll-progress-css` (`--progress` de 0 à 1), `data-scroll-call`, `data-scroll-progress-call`, `data-scroll-parallax-from` / `-to`.
- Effets d'apparition dans `resources/css/common/animations.css` : `fx-reveal-fade`, `fx-reveal-y`, `fx-reveal-mask`, `fx-reveal-scale-x`, `fx-reveal-scale-y`, `fx-reveal-slider`, avec délais `-delay-N`. La section `rich-text` sert d'exemple.

## Liquid

- Attributs HTML en quotes simples (prettier-plugin-liquid, `singleQuote`).
- Textes du schema et du front via les locales (`t:sections....` dans les schemas, `{{ 'cle' | t }}` dans le markup).
- Blocks de section : `{%- for block in section.blocks -%}` + `{%- case block.type -%}`, toujours `{{ block.shopify_attributes }}` sur le wrapper du block.
- Images : `{% render 'render-image', media: ..., klassPicture: ..., klassImg: ... %}` (gère aussi les vidéos via `render-video`). Options : `mediaMobile` (image < 1024px, un seul `<picture>`), `sizes` / `sizesMobile` (défaut `100vw`, à préciser si l'image est plus étroite que l'écran), `loading` (défaut `lazy`, `eager` + `fetchpriority: 'high'` au-dessus de la ligne de flottaison), `setWidth` / `setHeight` (largeur / hauteur max).
- Le minimum de logique dans le markup : préparer les variables dans un `{%- liquid -%}` en haut de fichier.
