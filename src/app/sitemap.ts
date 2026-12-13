import type { MetadataRoute } from "next";
import { SITE_URL, TOURS_READY } from "@/lib/config";
import { getRides, getStays, getTours } from "@/lib/data";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [stays, rides, tours] = await Promise.all([getStays(), getRides(), TOURS_READY ? getTours() : []]);

  const paths = [
    "/",
    "/stays",
    "/rides",
    ...(TOURS_READY ? ["/tours"] : []),
    ...stays.map((s) => `/stays/${s.slug}`),
    ...rides.map((r) => `/rides/${r.slug}`),
    ...tours.map((t) => `/tours/${t.slug}`),
  ];

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
