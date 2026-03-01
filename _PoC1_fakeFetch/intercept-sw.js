self.addEventListener("install", (event) => {
  console.log("[SW] installed");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("[SW] activated");
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (url.pathname !== "/demo/fake-api") {
    return;
  }

  event.respondWith(handleFakeApiRequest(event.request));
});

async function handleFakeApiRequest(request) {
  const requestBody = await request.clone().text();

  console.log("[SW] fetch received", {
    method: request.method,
    url: request.url,
    headers: Object.fromEntries(request.headers.entries()),
    body: requestBody,
  });

  return new Response(
    JSON.stringify({
      ok: true,
      handledBy: "service-worker",
      receivedAt: new Date().toISOString(),
      requestBody,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    }
  );
}
