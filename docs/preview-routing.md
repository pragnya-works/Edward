# Preview routing with CloudFront

Edward uploads each build to S3 under `/<user>/<chat>/preview/`. In path mode (`EDWARD_DEPLOYMENT_TYPE="path"`), a small CloudFront Function keeps `/preview/` out of the public URL.

| Request | Served from |
| --- | --- |
| `/u123/c456` | `/u123/c456/preview/index.html` |
| `/u123/c456/styles.css` | `/u123/c456/preview/styles.css` |
| `/u123/c456/_next/static/app.js` | `/u123/c456/preview/_next/static/app.js` |

## Set it up

1. In the CloudFront console, open **Functions** and create one called `edward-preview-rewrite`.
2. Paste in the code below and publish it.
3. Open your distribution and associate the function with the **Viewer request** event.
4. Set `CLOUDFRONT_DISTRIBUTION_URL` and `CLOUDFRONT_DISTRIBUTION_ID` in `apps/api/.env`.

```javascript
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri.includes("/preview/")) {
    return request;
  }

  var match = uri.match(/^\/([^\/]+)\/([^\/]+)(?:\/|$)/);
  if (!match) {
    return request;
  }

  var root = "/" + match[1] + "/" + match[2] + "/preview/";
  var rest = uri.slice(match[0].length);
  var isFile = rest.includes(".") || rest.includes("/");

  request.uri = root + (isFile ? rest : "index.html");
  return request;
}
```

## Subdomains instead

To give each preview its own subdomain, set `EDWARD_DEPLOYMENT_TYPE="subdomain"` with `PREVIEW_ROOT_DOMAIN` and the three `CLOUDFLARE_*` values. The Cloudflare worker for this is [`scripts/worker.js`](../scripts/worker.js), and its settings are in [`wrangler.toml`](../wrangler.toml).
