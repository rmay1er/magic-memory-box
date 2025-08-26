async function build() {
  await Bun.build({
    entrypoints: ["./index.ts"],
    outdir: "./dist",
    target: "bun",
    format: "esm",
    packages: "external",
  });
}

build();
