# KEO rūpnīca — priekšgalsistēma (React)

Publiska lapa, kas rāda KEO rūpnīcas produktus un ražošanas partijas.
Dati tiek ielādēti no Laravel API (aizmugursistēma: https://github.com/Daunis69/laravel-paka-gals).

> Skolas projekts, nav oficiāla KEO lapa.

## Prasības

- Node.js 20+
- Palaista aizmugursistēma (`php artisan serve`, adrese http://localhost:8000)

## Palaišana

```bash
npm install
cp .env.example .env
npm run dev
```

Lapa atvērsies http://localhost:5173

`.env` datnē norādīta API adrese:

```
VITE_API_URL=http://localhost:8000/api
```

## Struktūra

- `src/api.js` — funkcija `getData()`, kas ielādē datus no API
- `src/App.jsx` — galvenā lapa: ielādē produktus un partijas, filtrs pēc statusa
- `src/components/ProductCard.jsx` — viena produkta kartīte
- `src/components/BatchTable.jsx` — partiju tabula
- `src/App.css` — stili
