# Vue 3 Composition API Patterns

## Reactive State Patterns

```js
// Primitive values
const count = ref(0)
const title = ref('Page Title')
const isVisible = ref(false)

// Objects / forms
const form = reactive({
  name: '',
  email: '',
  role: 'user'
})

// Computed
const fullName = computed(() => `${form.firstName} ${form.lastName}`)

// Watch
watch(count, (newVal, oldVal) => {
  console.log('changed:', newVal)
})
```

## List Rendering

```vue
<!-- Always use v-for with :key -->
<ul>
  <li v-for="item in items" :key="item.id">
    {{ item.name }}
  </li>
</ul>

<!-- With index (only when no id available) -->
<div v-for="(item, index) in items" :key="`item-${index}`">
```

## Conditional Rendering

```vue
<!-- v-if removes from DOM -->
<div v-if="isLoading">Loading...</div>
<div v-else-if="hasError">Error</div>
<div v-else>Content</div>

<!-- v-show keeps in DOM (use for frequent toggles) -->
<div v-show="isExpanded">Expandable content</div>
```

## Event Handling

```vue
<button @click="handleClick">Click</button>
<form @submit.prevent="handleSubmit">
<input @input="handleInput" @blur="validate">
```

## Props & Emits (when creating reusable components)

```js
const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'submit', 'close'])
```

## Async Data Fetching Pattern

```js
const data = ref(null)
const isLoading = ref(false)
const error = ref(null)

async function fetchData() {
  isLoading.value = true
  error.value = null
  try {
    const res = await fetch('/api/endpoint')
    data.value = await res.json()
  } catch (e) {
    error.value = e.message
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchData)
```

## Template Refs

```vue
<input ref="inputRef" />

<script setup>
const inputRef = ref(null)
onMounted(() => inputRef.value?.focus())
</script>
```