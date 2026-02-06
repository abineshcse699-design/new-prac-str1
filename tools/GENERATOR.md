# Angular CLI Generator Script

A Node.js script to automate the generation of Angular artifacts in the upov-ui library project with proper folder structure and automatic barrel file exports.

## Features

- Generates Angular artifacts (atoms, molecules, organisms, directives, pipes, services, guards, interceptors, interfaces, enums, classes)
- Automatically targets the `upov-ui` project
- Maintains proper library folder structure following Atomic Design principles
- Auto-generates barrel files (`index.ts`) in each category folder
- Auto-exports new artifacts to the appropriate barrel files
- Auto-updates `lib/index.ts` when creating new categories

## Usage

```bash
npm run generate <type> <name>
```

or using the alias script:

```bash
npm run g <alias> <name>
```

### Quick Aliases

| Alias | Type | Description |
|-------|------|-------------|
| `a`, `atom` | atom | Basic UI element (button, badge, icon) |
| `m`, `mol` | molecule | Composite component (search-input, pagination) |
| `o`, `org` | organism | Complex section (header, footer, hero-section) |
| `d`, `dir` | directive | Angular directive |
| `p` | pipe | Angular pipe |
| `s`, `svc` | service | Angular service |
| `g` | guard | Route guard |
| `i`, `int` | interceptor | HTTP interceptor |
| `if` | interface | TypeScript interface |
| `e` | enum | TypeScript enum |
| `cl` | class | TypeScript class |

## Examples

### Generate an Atom

```bash
npm run generate atom badge
# or
npm run g a badge
```

This will:

1. Create `projects/upov-ui/src/lib/atoms/badge/badge.ts`
2. Create `projects/upov-ui/src/lib/atoms/badge/badge.html`
3. Create `projects/upov-ui/src/lib/atoms/badge/badge.scss`
4. Add export to `projects/upov-ui/src/lib/atoms/index.ts`

### Generate a Molecule

```bash
npm run generate molecule search-input
# or
npm run g m search-input
```

This will:

1. Create `projects/upov-ui/src/lib/molecules/search-input/search-input.ts`
2. Create `projects/upov-ui/src/lib/molecules/search-input/search-input.html`
3. Create `projects/upov-ui/src/lib/molecules/search-input/search-input.scss`
4. Add export to `projects/upov-ui/src/lib/molecules/index.ts`

### Generate an Organism

```bash
npm run generate organism sidebar
# or
npm run g o sidebar
```

This will:

1. Create `projects/upov-ui/src/lib/organisms/sidebar/sidebar.ts`
2. Create `projects/upov-ui/src/lib/organisms/sidebar/sidebar.html`
3. Create `projects/upov-ui/src/lib/organisms/sidebar/sidebar.scss`
4. Add export to `projects/upov-ui/src/lib/organisms/index.ts`

### Generate a Directive

```bash
npm run generate directive tooltip
```

This will:

1. Create `projects/upov-ui/src/lib/directives/tooltip/tooltip.ts`
2. Add export to `projects/upov-ui/src/lib/directives/index.ts`

### Generate a Service

```bash
npm run generate service user
```

This will:

1. Create `projects/upov-ui/src/lib/services/user.ts`
2. Create barrel file `projects/upov-ui/src/lib/services/index.ts` (if not exists)
3. Add export to the services barrel file
4. Add services export to `lib/index.ts` (if first service)

## Folder Structure

The script maintains this folder structure in the library:

```
projects/upov-ui/src/lib/
├── atoms/              # Basic UI elements
│   ├── index.ts
│   ├── badge/
│   │   ├── badge.ts
│   │   ├── badge.html
│   │   └── badge.scss
│   └── button/
│       └── button.ts
├── molecules/          # Composite components
│   ├── index.ts
│   └── search-input/
│       ├── search-input.ts
│       ├── search-input.html
│       └── search-input.scss
├── organisms/          # Complex sections
│   ├── index.ts
│   └── header/
│       ├── header.ts
│       ├── header.html
│       └── header.scss
├── directives/
│   ├── index.ts
│   └── highlight/
│       └── highlight.ts
├── services/
│   ├── index.ts
│   └── user.ts
├── models/
│   ├── index.ts
│   ├── user.interface.ts
│   └── status.enum.ts
└── index.ts            # Main library barrel file
```

## Notes

- Atoms, molecules, and organisms get their own subfolder with `.ts`, `.html`, `.scss` files
- Directives also get their own subfolder
- Services, guards, and interceptors are placed flat in their category folder
- The script follows Angular 20+ best practices (standalone components, signals, etc.)
- All generated artifacts use the `upov` prefix as configured in `angular.json`

## Troubleshooting

If the script fails:

1. Ensure you're in the project root directory
2. Ensure Angular CLI is installed (`npm install`)
3. Check that `projects/upov-ui` exists
4. Verify the artifact name follows Angular naming conventions (kebab-case)

## Manual Cleanup

If you need to remove a generated artifact:

1. Delete the artifact file(s)
2. Remove the export line from the appropriate barrel file
3. If it was the last artifact in a category, optionally remove the barrel file and the export from `lib/index.ts`
