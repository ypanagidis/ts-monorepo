# @acme/ui-ant

Ant Design 6.5.2's visual language implemented as source-owned React
components. Base UI provides interaction and accessibility primitives wherever
there is a matching primitive; complex Ant-only families use focused React
implementations.

The package does not depend on `antd`.

## Storybook

Run the designer catalog from the workspace root:

```sh
pnpm -F @acme/ui-ant storybook
```

Build the static catalog:

```sh
pnpm -F @acme/ui-ant build-storybook
```

Storybook is organized using Ant's component categories. Use the toolbar theme
switcher to compare light and dark modes, the Controls panel for props, and the
Accessibility panel for automated checks.

### Cloudflare Workers

Authenticate Wrangler once from the workspace root:

```sh
pnpm -F @acme/ui-ant exec wrangler login
```

Build and publish the Storybook as Cloudflare Worker static assets:

```sh
pnpm -F @acme/ui-ant deploy-storybook
```

The production custom domain is `https://ant-shadcn.yiannisp.com`.

To exercise the production build locally through Wrangler first:

```sh
pnpm -F @acme/ui-ant preview-storybook
```

The Worker name and static asset directory live in `wrangler.jsonc`. No
Cloudflare credentials are stored in the repository.

## Consumer setup

Import the token layer after Tailwind and include this package as a Tailwind
source:

```css
@import "tailwindcss";
@import "@acme/ui-ant/theme.css";

@source "../../../packages/ui-ant/src/**/*.{ts,tsx}";
```

Import components from direct package paths:

```tsx
import { Button } from "@acme/ui-ant/button";
import { Cascader } from "@acme/ui-ant/cascader";
```

## Visual reference

The reference target is Ant Design 6.5.2's default and dark algorithms. The
token layer mirrors Ant's 14px system type, 32px controls, radius scale,
semantic colors, shadows, and motion durations.
