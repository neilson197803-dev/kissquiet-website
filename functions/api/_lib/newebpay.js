// Kiss Quiet — NewebPay MPG 2.0 Web Crypto Helper (Cloudflare Pages Functions, 100% Free Native JS)

const te = new TextEncoder();
const td = new TextDecoder();

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const clean = String(hex || "").trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export async function newebpayEncrypt(paramsObj, hashKey, hashIV) {
  const qs = new URLSearchParams();
  Object.entries(paramsObj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") qs.append(k, String(v));
  });
  const key = await crypto.subtle.importKey(
    "raw",
    te.encode(hashKey),
    { name: "AES-CBC" },
    false,
    ["encrypt"]
  );
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-CBC", iv: te.encode(hashIV) },
    key,
    te.encode(qs.toString())
  );
  return bytesToHex(new Uint8Array(encrypted));
}

export async function newebpayDecrypt(tradeInfoHex, hashKey, hashIV) {
  const key = await crypto.subtle.importKey(
    "raw",
    te.encode(hashKey),
    { name: "AES-CBC" },
    false,
    ["decrypt"]
  );
  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-CBC", iv: te.encode(hashIV) },
    key,
    hexToBytes(tradeInfoHex)
  );
  const text = td.decode(decrypted).replace(/[\x00-\x20]+$/g, "");
  return JSON.parse(text);
}

export async function newebpaySha256(tradeInfoHex, hashKey, hashIV) {
  const raw = `HashKey=${hashKey}&${tradeInfoHex}&HashIV=${hashIV}`;
  const digest = await crypto.subtle.digest("SHA-256", te.encode(raw));
  return bytesToHex(new Uint8Array(digest)).toUpperCase();
}

export function timingSafeEqual(a, b) {
  const sa = String(a || "");
  const sb = String(b || "");
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  return diff === 0;
}

export function validateTwTaxId(taxId) {
  if (!taxId) return true;
  if (!/^\d{8}$/.test(taxId)) return false;
  const weights = [1, 2, 1, 2, 1, 2, 4, 1];
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    const prod = Number(taxId[i]) * weights[i];
    sum += Math.floor(prod / 10) + (prod % 10);
  }
  return sum % 5 === 0 || (taxId[6] === "7" && (sum + 1) % 5 === 0);
}
