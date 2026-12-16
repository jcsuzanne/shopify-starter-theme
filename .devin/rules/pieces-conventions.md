---
trigger: glob
globs: resources/js/**
---

<!-- Generated from .cursorrules by `pnpm rules:devin`, do not edit -->

## Méthodes ajoutées dans ce starter

- `this.captureTree()` (piecesjs) : retourne tous les `[data-dom]` de la Piece groupés par slug, en tableaux. Convention : `this.DOM = { view: this, ...this.captureTree() };` dans `mount()`, puis `this.DOM.mySlug[0]`.
- `afterMount()` : appelé automatiquement (`utils/afterMountHelper.js`) une fois toutes les Pieces montées, au premier chargement et après chaque visite Swup.

---

# Details

Quand je te demande une Piece, je te donne son nom. Tu crées un fichier JS dans `resources/js/components/`, nommé en PascalCase (ex : "My Piece" → `MyPiece.js`).
Si la Piece a besoin de styles, tu crées `resources/css/components/my-piece.css` (lowercase, tirets) et tu l'importes dans `resources/css/main.css` (section COMPONENTS). Pas d'option `stylesheets` dans le `super()` : le build produit un seul bundle CSS.

Dans le define du custom element, préfixe `c-` : "My Piece" → `customElements.define('c-my-piece', MyPiece);`.

Dans le JS, tu crées une classe qui hérite de `Piece` (`import { Piece } from 'piecesjs';`), sur le modèle de `resources/js/components/BasePiece.js` : `constructor` avec `super('MyPiece', {})`, puis `mount` (avec `this.DOM = { view: this, ...this.captureTree() };`) et `unmount`. Pas de commentaires, juste les méthodes.

Ensuite, dans `resources/js/components.js`, tu ajoutes la Piece à `PIECES` (rendue dans le conteneur Swup) ou à `GLOBAL_PIECES` (layout, hors conteneur) :
`['c-my-piece', () => import('/resources/js/components/MyPiece.js')],`

Dans le css, uniquement la Piece en block par défaut :
`.c-my-piece {
  display: block;
}`
Je ne veux pas plus de css, juste le display block.

Pour les classes CSS, pas de double underscore pour un élément enfant, un simple underscore.

Ensuite tu me donnes un exemple simple d'utilisation en Liquid, avec le custom element et la classe css associée.
