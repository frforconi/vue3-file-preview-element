# 📂 FilePreview — Vue
## Example of integration between Vue 3 and file-preview-element

Vue 3 app with Composition API, `<script setup>` and Vite that integrates `file-preview-element`.

---

## Quick Setup

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

---

## Project Structure

```
src/
├── main.js                      ← createApp() + import 'file-preview-element'
├── styles.css                   ← global CSS variables + fonts
├── App.vue                      ← root component
├── composables/
│   └── useFiles.js              ← extracted state logic (composable)
├── utils/
│   └── fileInfo.js              ← buildFileInfo(), formatBytes()
└── components/
    ├── DropZone.vue             ← drag & drop
    ├── FileCard.vue             ← card + <file-preview-element>
    ├── StatsBar.vue             ← counters
    └── Toast.vue                ← notifications with <Transition>
```

---

## Key Integration Points

### 1 — Import in `main.js`
```js
import 'file-preview-element' // before createApp().mount()
```

### 2 — `isCustomElement` in `vite.config.js`
```js
vue({
  compilerOptions: {
    isCustomElement: tag => tag === 'file-preview-element',
  },
})
```
Without this, Vue would show the warning `Unknown custom element` and would try
to resolve the tag as a Vue component instead of leaving it to the browser.

### 3 — Template ref to pass attributes
```vue
<file-preview-element ref="previewEl" />
```
```js
previewEl.value.setAttribute('src', objectUrl)
previewEl.value.setAttribute('type', file.type)
```

### 4 — `optimizeDeps` in `vite.config.js`
```js
optimizeDeps: { include: ['file-preview-element'] }
```
Avoids the `require is not defined` error with CommonJS packages.

---

## Comparison Vue 3 vs Angular 14 vs Angular 19 vs React

| Feature                  | React         | Angular 14        | Angular 19          | Vue 3               |
|--------------------------|---------------|-------------------|---------------------|---------------------|
| Local state              | `useState`    | class property    | `signal()`          | `ref()` / `reactive()`|
| Derived values           | `useMemo`     | getter            | `computed()`        | `computed()`        |
| Reusable logic           | custom hooks  | services          | services / signals  | **composables**     |
| Props                    | destructuring | `@Input()`        | `input()`           | `defineProps()`     |
| Events                   | callback prop | `@Output()`       | `output()`          | `defineEmits()`     |
| Template ref             | `useRef`      | `@ViewChild()`    | `viewChild()`       | `ref="name"`        |
| Lifecycle                | `useEffect`   | `ngOnDestroy`     | `ngOnDestroy`       | `onUnmounted()`     |
| Web component warning    | none          | `CUSTOM_ELEMENTS_SCHEMA` | `CUSTOM_ELEMENTS_SCHEMA` | `isCustomElement` in vite.config |
| Build tool               | CRA / Vite    | Webpack           | Vite/esbuild        | **Vite**            |
| Animations               | manual        | `@angular/animations` | `@angular/animations` | `<Transition>`  |
