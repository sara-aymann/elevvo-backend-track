// 1. Define the shape of data we expect back from a healthy endpoint
interface ApiResult {
  endpoint: string;
  data: unknown;
}

// 2. Define what we log when an endpoint fails
interface ApiFailure {
  endpoint: string;
  reason: string;
}

// 3. A helper that fetches one endpoint and returns typed data
async function fetchEndpoint(endpoint: string): Promise<ApiResult> {
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${endpoint}`);
  }

  const data: unknown = await response.json();
  return { endpoint, data };
}

// 4. The main fault-tolerant runner
async function runSystemMonitor(endpoints: string[]): Promise<void> {
  const results = await Promise.allSettled(
    endpoints.map((endpoint) => fetchEndpoint(endpoint))
  );

  const successes: ApiResult[] = [];
  const failures: ApiFailure[] = [];

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      successes.push(result.value);
    } else {
      failures.push({
        endpoint: endpoints[index],
        reason: result.reason instanceof Error ? `${result.reason.message} | cause: ${JSON.stringify(result.reason.cause)}` : "Unknown error",
      });
    }
  });

  console.log(`✅ ${successes.length} endpoint(s) succeeded:`);
  successes.forEach((s) => console.log(`   - ${s.endpoint}`));

  console.log(`❌ ${failures.length} endpoint(s) failed:`);
  failures.forEach((f) => console.log(`   - ${f.endpoint}: ${f.reason}`));
}

// 5. Endpoints to test — one of these is intentionally broken to prove fault-tolerance
const ENDPOINTS = [
  "https://jsonplaceholder.typicode.com/users",
  "https://jsonplaceholder.typicode.com/posts",
  "https://this-domain-does-not-exist-12345.com/fail", // intentional failure
];

runSystemMonitor(ENDPOINTS);