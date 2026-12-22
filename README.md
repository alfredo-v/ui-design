# ui-design
Basic theme and css settings

## Use the CSS in your React app

1. Start the playground with `npm run dev` and open the local URL Vite prints.
2. Choose a preset or adjust the colors and corner roundness. The preview updates as you make changes.
3. Click **Copy CSS** to copy the theme variables.
4. Paste the copied CSS into the `:root` block of your React app's global stylesheet, commonly `src/index.css`.
5. Use the variables in component styles with `var(...)` so components follow the selected theme.

For example, the copied CSS will look like this:

```css
:root {
  --color-primary: #586f59;
  --color-background: #f3f2ee;
  --color-surface: #ffffff;
  --color-text: #272a25;
  --radius-card: 14px;
}
```

Use those variables in your app's CSS:

```css
body {
  background: var(--color-background);
  color: var(--color-text);
}

.button {
  background: var(--color-primary);
  color: white;
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-card);
}
```

Since the tokens are declared in `:root`, any stylesheet loaded by the React app can use them. Change their values to update the theme across your components.
