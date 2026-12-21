import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response(JSON.stringify({message:'Create posts locally using /newPost/ or npm run new:post. This static website does not accept remote writes.'}),{headers:{'Content-Type':'application/json'}});
