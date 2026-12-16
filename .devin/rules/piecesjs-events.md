---
trigger: glob
globs: resources/js/**
---

<!-- Generated from .cursorrules by `pnpm rules:devin`, do not edit -->

# Piecesjs (suite)

### Events

Register an event listener with `this.on()`

```js
/**
 * Register event listener - the function is automatically binded to this
 * Tips: call event listeners in the mount()
 * @param {string} type - Event type (e.g., 'click', 'mouseenter')
 * @param {HTMLElement|HTMLElement[]} el - Target element(s), Document, or Window
 * @param {Function} func - Event handler function
 * @param {Object} [params] - Optional parameters
 */
mount() {
  this.on('click', this.$button, this.click, {hello: 'world'});

  // You can also use this.on() to add an event listener on global elements
  // this.on('resize', window, this.resize);
}

// if you have set params, the eventObject will be available after
click(params, event) {}
```

Unregister an event listener with `this.off()`

```js
/**
 * Remove event listener
 * Tips: remove event listeners in the unmount()
 * @param {string} type - Event type (e.g., 'click', 'mouseenter')
 * @param {HTMLElement} el - Target element(s), Document, or Window
 * @param {Function} func - Event handler function to remove
 */
unmount() {
  this.off('click', this.$button, this.click);
}
```

#### HTML Event System

PiecesJS provides a declarative way to handle events directly in your HTML using `data-events-*` attributes.

`data-events-*="functionName[,pieceName][,pieceId]"`

##### Syntax

```html
<!-- 1 parameter: call method in current or parent Piece -->
<button data-events-click="increment">Increment</button>

<!-- 2 parameters: call method in all instances of a Piece type -->
<button data-events-click="reset,Counter">Reset All Counters</button>

<!-- 3 parameters: call method in specific Piece instance -->
<button data-events-click="increment,Counter,mainCounter">
  Increment Main Counter
</button>
```

##### Example

```html
<c-header>
  <button data-events-click="toggleMenu">Toggle Menu</button>
  <button data-events-click="reset,Counter">Reset All</button>
  <button data-events-click="increment,Counter,mainCounter">+1 Main</button>
</c-header>

<c-counter cid="mainCounter" value="0"></c-counter>
```

```js
class Header extends Piece {
  toggleMenu() {
    console.log('Menu toggled!');
  }
}

class Counter extends Piece {
  reset() {
    this.value = 0;
  }
  increment(event) {
    // Get the event, useful to get event.currentTarget
    console.log(event);

    this.value = parseInt(this.value) + 1;
  }

  get value() {
    return this.getAttribute('value');
  }
  set value(val) {
    this.setAttribute('value', val);
  }

  static get observedAttributes() {
    return ['value'];
  }
}
```

You can use any DOM event: `data-events-click`, `data-events-mouseenter`, `data-events-input`, etc.

##### How it works

PiecesJS automatically scans for `data-events-*` attributes during mount, binds the appropriate event listeners, and cleans them up on unmount.

### Communication between components

#### this.call()

Call a function of any components, from any components

```js
/**
 * Call function of a component, from a component
 * @param {string} func - Method name to call
 * @param {Object} args - Arguments to pass
 * @param {string} pieceName - Name of the target component(s)
 * @param {string} [pieceId] - Specific component ID (optional)
 */
this.call('increment', {}, 'Counter', 'myCounterComponentId');
```

It returns the value returned by the called function. Usefull if you want to return a Promise 👀

If no `pieceId` are specified, all occurrences of the component will be called.
A `pieceId` can be set directly with an attribute `cid`

```html
<c-button cid="myButtonUId"></c-button>
```

#### this.emit() and custom events

You can also emit a custom event with `this.emit()`

```js
/**
 * Emit a custom event
 * @param {string} eventName - Name of the custom event
 * @param {HTMLElement} [el=document] - Element to dispatch on, document by default
 * @param {Object} [params] - Parameters to pass in event.detail
 */
this.emit('buttonIsMounted', document, { value: 'A Button is mounted!' });
```

Then, in a Piece you can use `this.on()`, like the default events.

```js
mount() {
  this.on('buttonIsMounted', document, this.customEventTrigger);
}

// You can get parameters with event.detail
customEventTrigger(event) {
  console.log(event.detail); // { value: 'A Button is mounted! }
}

unmount() {
  this.off('buttonIsMounted', document, this.customEventTrigger);
}
```

### PiecesManager

PiecesManager manage all active components.
Get access of all current components visible in the page:

```js
// From anywhere
import { piecesManager } from 'piecesjs';
console.log(piecesManager.currentPieces);

// In a Piece
console.log(this.piecesManager);

class Header extends Piece {
  mount() {
    console.log(this.piecesManager.currentPieces);
  }
}

/*
{
  Counter: {
    c0: {
      name: 'Counter',
      id: 'c0',
      piece: HTMLElement
    },
    myCounterComponentId: {
      name: 'Counter',
      id: 'myCounterComponentId',
      piece: HTMLElement
    }
  }, 
  Button: {
    c2: {
      name: 'Button',
      id: 'c2',
      piece: HTMLElement
    }
  }, 
  Header: {
    c1: {
      name: 'Header',
      id: 'c1',
      piece: HTMLElement
    }
  }
}
*/
```

---

### Memo

#### HTML attributes

| Attribute       | Description                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `log`           | You can log the lifecycle of your Piece with an attribute `<c-header log>Hello</c-header>`                                                                                                             |
| `cid`           | To override the generated id of your Piece. Usefull to communicate with this specific Piece                                                                                                            |
| `data-events-*` | Declarative way to handle events directly in your HTML. Format: `data-events-*="functionName[,pieceName][,pieceId]"`. Example: `<button data-events-click="increment,Counter,mainCounter">+1</button>` |

#### Piece instance props

| Attribute   | Description                                                      |
| ----------- | ---------------------------------------------------------------- |
| `this.cid`  | A generated id of the Piece, override if you set a cid attribute |
| `this.name` | Return the name of the Piece                                     |

#### Piece instance methods

| Method         | Description                                                                   | Arguments                                                                       |
| -------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `this.$`       | Query an HTMLElement                                                          | <ul><li>`query`: String</li><li> `context`: HTMLElement, `this` by default</li> |
| `this.dom`     | `this.$` clone                                                                | <ul><li>`query`: String</li><li> `context`: HTMLElement, `this` by default</li> |
| `this.domAttr` | Query with a slug. If you have an element like `<li> data-dom="mySlug"></li>` | `slug`: String                                                                  |

#### Piece events methods

| Method      | Description                                                                 | Arguments                                                                                                                                                           |
| ----------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `this.on`   | Event listener for scoped and binded (this) events                          | <ul><li>`type`: String (example: `mouseenter`, `resize`..)</li><li>`el`: HTMLElement or HTMLElement[]</li><li>`func`: Function</li><li>`params`: {} (optional)</li> |
| `this.off`  | Remove event listener, the better way is to put it in the `unmount()`.      | <ul><li>`type`: String (example: `mouseenter`, `resize`..)</li><li>`el`: HTMLElement or HTMLElement[]</li><li>`func`: Function</li>                                 |
| `this.call` | Call of a function of a Piece or a specific Piece based on its `cid`        | <ul><li>`func`: String, the function name</li><li>`args`: Object</li><li>`pieceName`: String</li><li>`pieceId`: String (optional), linked to a `cid` attribute</li> |
| `this.emit` | Emit a custom event. Can be listened by the other Pieces with a `this.on()` | <ul><li>`eventName`: String</li><li>`el`: HTMLElement, document by default (optional)</li><li>`params`: Object (optional)</li>                                      |
