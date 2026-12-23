# Form test site

A small website that uses `@gatherdeal/sdk/form` from the packed package, with
its own styles and controls, and a proxy that makes the API misbehave.

Build it once into a new folder outside the repository (run `npm ci` first):

```sh
node smoke/form-site/build.mjs /tmp/form-site
```

Serve it, then open `http://site.localhost:4180/`:

```sh
node smoke/form-site/serve.mjs /tmp/form-site --port 4180
```

The page address takes `code` (the 12 characters of a form link), `api` (the
API base URL) and `lang`:

```
http://site.localhost:4180/?code=<code>&api=<API base URL>&lang=en
```

`--code` and `--api` of the build command set defaults for the first two.

To inject faults, start the proxy and give the page its address as `api`:

```sh
node smoke/form-site/proxy.mjs <API base URL> --port 4181
```

```
http://site.localhost:4180/?code=<code>&api=http://127.0.0.1:4181
```

The rules it takes are listed at the top of [proxy.mjs](proxy.mjs). To see the
API's own preflight answer without the proxy, give the page the API base URL
itself as `api`.
