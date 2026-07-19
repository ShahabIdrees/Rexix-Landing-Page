export type InterestType = "consumer" | "brand" | "both";

export type MarketingStats = {
  waitlist_count: number;
  beta_request_count: number;
  review_count: number;
  brand_count: number;
  product_count: number;
};

export type ApiError = {
  error?: string;
  message?: string;
  metadata?: Record<string, unknown>;
};

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = data as ApiError;
    throw new Error(err.message || err.error || "Request failed");
  }
  return data as T;
}

/** Browser + SSR both hit the Next.js BFF, which proxies to FastAPI. */
function marketingUrl(path: string) {
  if (typeof window === "undefined") {
    const base =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "http://localhost:3002";
    return `${base}/api/marketing/${path}`;
  }
  return `/api/marketing/${path}`;
}

export async function fetchMarketingStats(): Promise<MarketingStats> {
  try {
    const res = await fetch(marketingUrl("stats"), {
      next: { revalidate: 60 },
    });
    return await parseJson<MarketingStats>(res);
  } catch {
    return {
      waitlist_count: 0,
      beta_request_count: 0,
      review_count: 0,
      brand_count: 0,
      product_count: 0,
    };
  }
}

export async function joinWaitlist(payload: {
  email: string;
  full_name?: string;
  interest?: InterestType;
  source?: string;
}) {
  const res = await fetch(marketingUrl("waitlist"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      interest: "consumer",
      source: "landing",
      ...payload,
    }),
  });
  return parseJson(res);
}

export async function submitBetaRequest(payload: {
  email: string;
  full_name: string;
  interest?: InterestType;
  company?: string;
  message?: string;
  source?: string;
}) {
  const res = await fetch(marketingUrl("beta-request"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      interest: "consumer",
      source: "landing",
      ...payload,
    }),
  });
  return parseJson(res);
}
