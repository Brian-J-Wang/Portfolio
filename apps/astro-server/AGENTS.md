When to use Tailwindcss vs CSS modules:
	- use css modules for extensive styling
	- use tailwindcss for positioning, sizing, margins, paddings, etc.
	- keep both in mind, but prioritize css modules
	- if you're not sure, use css modules

Use the provided ui components whenever applicable.
Whenever creating or updating a component, convert relevant `<p>` tags to use the `<Text>` UI component (`@/components/ui/text`) whenever applicable.

Make as little change as possible, while also fulfilling the prompt.

For any changes to the frontend, run 
```
npm run format
```
to ensure that code meets a certain format.