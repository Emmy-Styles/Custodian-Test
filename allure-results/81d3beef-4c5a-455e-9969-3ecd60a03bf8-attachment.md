# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-test.spec.js >> Can access Assets API
- Location: tests/api-test.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: apiRequestContext.get: getaddrinfo ENOTFOUND custodianapitest.izypro.xyz
Call log:
  - → GET https://custodianapitest.izypro.xyz/api/v1/asset?page=1&page_size=20
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.7827.55 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - cookie: X-Custodian-Token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY3RpdmVTdWJzY3JpcHRpb24iOnRydWUsImVtYWlsIjoidGVzdGluZ2NzdGRAeW9wbWFpbC5jb20iLCJleHAiOjE3ODg5NDM4OTMsImZpcnN0bmFtZSI6IlRlc3RpbmciLCJsYXN0bmFtZSI6IkN1c3RvZGlhbiIsInVzZXJJZCI6IjAxOWY2YTA0LTY1YzgtNzk0MC1hMDE1LTY0NjhhYThiOTE0YSIsInVzZXJSb2xlIjoxLCJ1c2VyUm9sZUlkIjozfQ.zvwT3oWDtjD9cEYdCvdc-gWUD4KbO1QudrOWmo1q7Os; X-Custodian-Refresh-Token=019f6a04-65c8-7940-a015-6468aa8b914a:ayVTTXOthbRJAIkYDBWS8gdHLtj3ucwiQo2EwzPkDWvrNugHDxA4BLvQ8eZU1Nlr

```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('Can access Assets API', async ({ request }) => {
  4  | 
> 5  |     const response = await request.get(
     |                                    ^ Error: apiRequestContext.get: getaddrinfo ENOTFOUND custodianapitest.izypro.xyz
  6  |         `${process.env.API_BASE_URL}/api/v1/asset?page=1&page_size=20`
  7  |     );
  8  | 
  9  |     console.log('Status:', response.status());
  10 | 
  11 |     const body = await response.text();
  12 |     console.log(body);
  13 | });
```