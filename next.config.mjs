import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: __dirname
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**"
      }
    ]
  },
  async redirects() {
    return [
      {
        source: "/ir-repeater",
        destination: "/soluciones/ir-repeater",
        permanent: true
      },
      {
        source: "/digital-signage",
        destination: "/soluciones/digital-signage",
        permanent: true
      },
      /** Evita 404 en rutas “adivinadas” por crawlers (p. ej. padre de /soluciones/*). */
      {
        source: "/soluciones",
        destination: "/",
        permanent: true
      },
      {
        source: "/signage",
        destination: "/soluciones/digital-signage",
        permanent: true
      },
      {
        source: "/domotica-iot",
        destination: "/#domotica-iot",
        permanent: true
      }
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/tizen/local",
          destination: "/tizen/local/sssp_config.xml"
        },
        {
          source: "/tizen/local/",
          destination: "/tizen/local/sssp_config.xml"
        },
        {
          source: "/tizen/localsssp_config.xml",
          destination: "/tizen/local/sssp_config.xml"
        }
      ]
    };
  },
  async headers() {
    const xml = [
      { key: "Content-Type", value: "application/xml; charset=utf-8" },
      { key: "Cache-Control", value: "no-store" },
      { key: "Access-Control-Allow-Origin", value: "*" }
    ];
    const wgt = [
      { key: "Content-Type", value: "application/widget" },
      { key: "Cache-Control", value: "no-store" },
      { key: "Access-Control-Allow-Origin", value: "*" }
    ];
    return [
      { source: "/tizen/local/sssp_config.xml", headers: xml },
      { source: "/tizen/local", headers: xml },
      { source: "/tizen/local/", headers: xml },
      { source: "/tizen/localsssp_config.xml", headers: xml },
      { source: "/tizen/local/signagelocal.wgt", headers: wgt }
    ];
  }
};

export default nextConfig;
