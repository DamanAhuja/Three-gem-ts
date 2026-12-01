# Spin the Gem (TypeScript + three.js)

A faceted 3D gem. **Drag** to spin it (it keeps spinning when you let go) and **tap** to change its colour:
Emerald, Ruby, Sapphire, Amber. The text at the bottom shows the colour, the number of taps and the three.js version.

- **On desktop:** `npm install`, then `npx vite` in this folder. Check the types with `npx tsc`.

**Tests in Olive:** a **TypeScript + three.js project with no build script** (OLV-02.5). The runner installs
`three`, then compiles and bundles `src/main.ts` with esbuild: TypeScript imports without a file ending
(`./gem`), a type-only import, generics, a class with private fields, and a CSS import. `tsconfig.json` makes
the runner check the types too. There are no type errors, so the post should have no warnings.
