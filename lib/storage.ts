import { env } from 'cloudflare:workers';
export function database(){if(!env.DB)throw Error('Saved changes are temporarily unavailable. Please retry.');return env.DB;}
