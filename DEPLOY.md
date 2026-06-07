# DEPLOY — uruchomienie ivis.app na serwerze (VPS + nginx)

Masz serwer z nginx i domeną ivis.app. 502 = nginx działa, ale aplikacja jeszcze
nie. Ten plik prowadzi krok po kroku. Komendy wykonujesz przez SSH na serwerze.

UWAGA: Stripe dodamy później. Na teraz uruchamiamy aplikację tak, żeby DZIAŁAŁA
i była widoczna pod ivis.app. Płatności podłączymy, gdy strona już stoi.

---

## 0. Wejdź na serwer
```bash
ssh twoj_user@ivis.app        # albo ssh root@IP_SERWERA
```

## 1. Zainstaluj Node.js 20 (jeśli nie ma)
Sprawdź:
```bash
node -v
```
Jeśli błąd lub wersja < 18, zainstaluj Node 20:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v        # powinno pokazać v20.x
```

## 2. Wgraj aplikację na serwer
Rozpakuj zip `ivis-prod.zip` i wgraj folder `ivis-prod` do `/var/www/`.
Najprościej z Twojego komputera (nie z serwera):
```bash
scp ivis-prod.zip twoj_user@ivis.app:/tmp/
```
Potem NA SERWERZE:
```bash
sudo mkdir -p /var/www
cd /var/www
sudo unzip /tmp/ivis-prod.zip       # jak brak unzip: sudo apt-get install -y unzip
sudo chown -R $USER:$USER /var/www/ivis-prod
cd /var/www/ivis-prod
```

## 3. Zainstaluj zależności i zbuduj
```bash
npm install
```
To pobierze paczki (kilka minut). Następnie tymczasowy plik środowiska,
żeby build przeszedł BEZ Stripe/Supabase (podłączymy je później):
```bash
cp .env.local.example .env.local
```
Zbuduj wersję produkcyjną:
```bash
npm run build
```
Jeśli build się uda — świetnie. Uruchom testowo:
```bash
npm run start
```
Powinno wypisać `Local: http://localhost:3000`. Wciśnij Ctrl+C po sprawdzeniu —
za chwilę uruchomimy to na stałe przez PM2.

## 4. Uruchom na stałe (PM2 — restart po awarii i po reboocie)
```bash
sudo npm install -g pm2
pm2 start "npm run start" --name ivis
pm2 save
pm2 startup        # wykonaj komendę, którą wypisze (skopiuj i wklej)
pm2 status         # ivis powinno być "online"
```
Aplikacja słucha teraz na porcie **3000**.

## 5. Skonfiguruj nginx (proxy 80/443 → 3000)
To jest najczęstsza przyczyna 502 — nginx musi kierować na localhost:3000.
Otwórz konfigurację swojej domeny:
```bash
sudo nano /etc/nginx/sites-available/ivis.app
```
Wklej (jeśli plik pusty) lub popraw `location /` tak, by wskazywał na 3000:
```nginx
server {
    listen 80;
    server_name ivis.app www.ivis.app;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Aktywuj i przeładuj:
```bash
sudo ln -sf /etc/nginx/sites-available/ivis.app /etc/nginx/sites-enabled/ivis.app
sudo nginx -t          # test składni — musi powiedzieć "syntax is ok"
sudo systemctl reload nginx
```

## 6. Sprawdź
Otwórz http://ivis.app — powinna pojawić się strona (selektor narodowości).
502 powinno zniknąć.

## 7. HTTPS (zalecane, darmowe)
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d ivis.app -d www.ivis.app
```
Certbot sam dopisze konfigurację SSL i przekieruje http→https.

---

## Gdy coś nie działa — DIAGNOZA

- **Nadal 502?** Sprawdź czy app żyje:
  ```bash
  pm2 status
  pm2 logs ivis --lines 50      # zobacz błędy aplikacji
  curl http://localhost:3000    # czy app odpowiada lokalnie?
  ```
  Jeśli `curl localhost:3000` zwraca HTML, problem jest w nginx (krok 5).
  Jeśli nie — problem w aplikacji (zobacz `pm2 logs`).

- **`npm run build` pada** na Supabase/Stripe? To normalne bez kluczy.
  Strona główna i podgląd zadziałają. Płatności i logowanie podłączymy w
  następnym kroku (Supabase + Stripe), wtedy uzupełnisz `.env.local` i:
  ```bash
  npm run build && pm2 restart ivis
  ```

- **nginx -t** zgłasza błąd? Przeczytaj komunikat — zwykle literówka w pliku
  konfiguracyjnym. Popraw i ponów `sudo nginx -t`.

## Co działa BEZ Stripe/Supabase (teraz)
- Strona główna + selektor narodowość→kraj
- Darmowy podgląd każdej pary (overview + eligibility)

## Co wymaga Stripe/Supabase (następny krok)
- Logowanie (magic link) i pełny portal po opłaceniu
- Płatność 19,99 € per narodowość
