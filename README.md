# whatplug.global

'You need an adapter to use plugs from the UK in Tuvalu'

Plain HTML, CSS and JavaScript, with no build step. One page works out the answer for any pair of countries.

- `countries.js` – each country's plugs and voltages
- `plugs.js` – which plugs fit which sockets, and which adapters exist
- `app.js` – the pages
- `combobox.js` – the country search field
- `img/plugs`, `img/sockets` – the drawings

## Previewing

```
python3 -m http.server 8000
```

Then browse to [localhost:8000](http://localhost:8000), or straight to a pair, like [UK to Tuvalu](http://localhost:8000/?from=uk&to=tuvalu).

## Deploying

Push to `master`, and GitHub Pages publishes it.
