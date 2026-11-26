import type { MetadataRoute } from 'next';
export default function sitemap():MetadataRoute.Sitemap {const base=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,'')||'https://vibrant-qr.vercel.app';const pages=['','about','contact','privacy-policy','terms','disclaimer'];return pages.map((p)=>({url:`${base}/${p}`,lastModified:new Date(),changeFrequency:p?'monthly':'weekly',priority:p?0.5:1}));}
