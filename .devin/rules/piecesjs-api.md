---
trigger: glob
globs: resources/js/**
---

<!-- Generated from .cursorrules by `pnpm rules:devin`, do not edit -->

Pour le javascript, j'utilise piecesjs (v0.5.7), voici la documentation :

# Piecesjs

### Introduction

piecesjs is a lightweight JavaScript framework built upon native web components, offering a suite of tools and utilities tailored for creative websites.

---

At its core, a “Piece” is a modular component that can live anywhere on your webpage. Each Piece operates independently, with its own encapsulated styles and interactions, making it easy to manage and reuse across your site.

Piecesjs dynamically imports only the necessary JavaScript and CSS for each page, optimizing performance while maintaining flexibility. Unlike larger frameworks, it allows you to build exactly what you need, free from the overhead of unnecessary code or restrictive architectures.

Designed for creative websites that rely heavily on JavaScript logic—handling multiple steps, states, and events. Piecesjs offers a streamlined and scalable approach for developers looking to create highly interactive experiences.

Compiled with [vitejs](https://vitejs.dev/).

### Main features

- Dynamic JS & CSS Import: Automatically loads only the necessary JavaScript and CSS for each page, improving performance.
- Scoped Event Management: Easily manage events within a specific component’s scope using `this.on()` and `this.off()` methods.
- Convenient Access to Scoped HTMLElements: Quickly access elements within the component using `this.$()` or `this.domAttr('slug')`.
- Seamless Communication Between Active Components: Components can communicate effortlessly with each other using `this.call()` or `this.emit()`.
- Efficient Global CSS Management: Streamlined handling of global CSS imports to keep your styles organized.
- PiecesManager: Provides centralized access to all active pieces, simplifying component management.

### Installation

```
pnpm add piecesjs
```

### TypeScript Support

TypeScript definitions are included, so you get autocomplete and type checking out of the box.

```typescript
import { Piece } from 'piecesjs';

class MyComponent extends Piece {
  mount(): void {
    const button = this.$<HTMLButtonElement>('button');
  }
}
```

### Create your first Piece

#### With dynamic attributes (reactive)

```html
<c-counter class="c-counter" value="0"></c-counter>
```

```js
import { Piece } from 'piecesjs';

export class Counter extends Piece {
  constructor() {
    super('Counter', {
      stylesheets: [() => import('/resources/css/components/counter.css')],
    });
  }

  mount() {
    this.$button = this.$('button');
    this.on('click', this.$button, this.click);
  }

  unmount() {
    this.off('click', this.$button, this.click);
  }

  render() {
    return `
      <h2>${this.name} component</h2>
      <p>Value: ${this.value}</p>
      <button class="c-button">Increment</button>
    `;
  }

  click() {
    this.value = parseInt(this.value) + 1;
  }

  set value(value) {
    return this.setAttribute('value', value);
  }

  get value() {
    return this.getAttribute('value');
  }

  // Important to automatically call the update function if attribute is changing
  static get observedAttributes() {
    return ['value'];
  }
}

// Register the custom element
customElements.define('c-counter', Counter);
```

#### With static content

```html
<c-header class="c-header">
  <h1>Hello world</h1>
</c-header>
```

```js
import { Piece } from 'piecesjs';

class Header extends Piece {
  constructor() {
    // Set the name of your component and stylesheets directly with the super();
    super('Header', {
      stylesheets: [() => import('/resources/css/components/header.css')],
    });
  }
}
// Register the custom element
customElements.define('c-header', Header);
```

`piece.stylesReady` is a promise that resolves once these stylesheets are loaded. Use it to wait for styles before measuring layout:

```js
await load('c-header', () => import('/resources/js/components/Header.js'));
await Promise.all(
  Array.from(document.querySelectorAll('c-header'), (el) => el.stylesReady),
);
```

#### Register and load dynamically your component

```js
import { load } from 'piecesjs';

load('c-button', () => import('/resources/js/components/Button.js'));
```

The load function can take a context (HTMLElement) as its third parameter. It's really usefull for page transitions or if you add dynamically some pieces in your DOM.
This will re-run a “check” of the pieces present in the "context", and mount them if there are any new ones.

```js
import { load } from 'piecesjs';

load(
  'c-button',
  () => import('/resources/js/components/Button.js'),
  document.querySelector('#wrapper'),
);
```

---

### Lifecycle

```js
premount(firstHit = true){}
render(){} // if you want to do a Javascript rendering
mount(firstHit = true){} // firstHit parameter is set to false if the function is called after an update or if its content is changed.
update(){} //Called if an attribute is changed. Then it will call unmount(), premount() and mount().
unmount(update = false){} // update = true if this unmount() is called after an attribute is changed.
```

### Queries

#### this.$

Shortcut to query an element. `this.dom(query, context)` is also available.

```js
let myButton = this.$('button'); // returns a NodeList if there is more than one element otherwise returns the HTMLElement
```

#### Get an element with a slug

```html
<ul>
  <li data-dom="listItem">Item 1</li>
  <li data-dom="listItem">Item 2</li>
</ul>
```

```js
/**
 * Query by data-dom attribute
 * @param {string} query - Value of data-dom attribute
 * @param {Element} [context=this] - Context element, this by default
 */
let listItems = this.domAttr('listItem'); // returns a NodeList if there is more than one element otherwise returns the HTMLElement
```

#### NodeList anyway

If you prefer get a `NodeList` even if there is just one element (useful for dynamic content), you can call these functions : `this.$All()`, `this.domAll()` and `this.domAttrAll()` with the same parameters as above
