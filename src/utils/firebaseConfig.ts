// Firebase web config comes from build-time env (GitHub Actions secret FIREBASE_CONFIG_JSON).
// Locally: put the JSON in .env as VITE_FIREBASE_CONFIG_JSON='{...}'.
const raw = ((import.meta as any).env?.VITE_FIREBASE_CONFIG_JSON as string) || '{}';
let parsed: Record<string, string> = {};
try { parsed = JSON.parse(raw); } catch { parsed = {}; }
export default parsed;
