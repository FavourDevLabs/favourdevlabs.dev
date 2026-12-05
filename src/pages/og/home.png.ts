import type { APIRoute } from 'astro';
import { renderCard } from '../../lib/card';

export const GET: APIRoute = async () => {
  const png = await renderCard({
    label: 'ANDROID CONSULTANT · TECHNICAL WRITER · SECURITY RESEARCH',
    title: 'Favour Nwabude',
    foot: 'Driven by insatiable curiosity.',
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
