#!/bin/sh
set -eu
npm run build:vercel
mkdir -p qa-output
archive="$PWD/qa-output/biriz-vercel.zip"
staging=$(mktemp -d)
trap 'rm -rf "$staging"' EXIT
cp -R .vercel/output "$staging/preview"
cd "$staging"
cat > vercel.json <<'JSON'
{
  "framework": null,
  "installCommand": "echo Static preview",
  "buildCommand": "mkdir -p .vercel/output && cp -R preview/. .vercel/output/"
}
JSON
zip -qr biriz-vercel.zip vercel.json preview
mv biriz-vercel.zip "$archive"
