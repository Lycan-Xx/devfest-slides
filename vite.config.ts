import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build`     -> normal static site for Cloudflare Pages / Vercel (dist/)
// `npm run build:usb` -> one self-contained index.html that opens from a USB stick
//                        with no internet and no server (dist-usb/)
export default defineConfig(({ mode }) => {
  const usb = mode === "usb";
  return {
    base: "./",
    plugins: [react(), ...(usb ? [viteSingleFile()] : [])],
    build: {
      outDir: usb ? "dist-usb" : "dist",
      emptyOutDir: true,
    },
  };
});
