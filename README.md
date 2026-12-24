# Czym jest ten projekt?
Repozytorium to jest zadaniem na kurs Administracja Sieciami Komputerowymi.
Polecenie tego zadania widoczne jest poniżej.

## Uruchomienie aplikacji
Do uruchomienia lokalnego użyj Docker Compose v2 na świeżej bazie. W głównym katalogu utwórz prywatny plik `.env` z dwiema różnymi losowymi wartościami dla `DB_PSWD` i `MYSQL_ROOT_PASSWORD`. Uruchom `docker compose up --build` i otwórz http://127.0.0.1:8080 po inicjalizacji MySQL. Zmiana zmiennych nie aktualizuje istniejących kont bazy. Nie używaj starych danych logowania z historii Git.

Bez Dockera uruchom `npm ci --ignore-scripts` osobno w katalogach server i client na Node.js 24 LTS. Dla serwera ustaw DB_HOST, DB_NAME, DB_USER, DB_PSWD i opcjonalnie DB_PORT w środowisku lub w lokalnym server/.env. Wystarczy konto z prawem SELECT na tabeli product. Uruchom `npm run dev` w server i `npm start` w client. Vite przekazuje /api do lokalnego serwera. Katalog główny zawiera osobny przykład API bez produktów.

Poprawnie działająca aplikacja powinna wyglądać następująco:

![App before data fetching](./res/ui-empty.jpg)

Jeżeli uruchomione zostały wszystkie trzy kontenery, po naciśnięciu przycisku _Load data_ powinny wyświetlić się produkty:

![App with data](./res/ui-full.jpg)

### Dane demonstracyjne i sekrety

Dane demonstracyjne służą wyłącznie do lokalnego PoC. Pliki `.env` zostaw poza Git. Do uruchomienia Compose przekaż dwa niezależne sekrety przez środowisko lub lokalny plik `.env` w katalogu głównym. Zastąp oba znaczniki własnymi wartościami.

```dotenv
DB_PSWD=<hasło_konta_aplikacji>
MYSQL_ROOT_PASSWORD=<osobne_hasło_administratora>
```

W CircleCI ustaw `DOCKERHUB_USERNAME` i `DOCKERHUB_PASS` jako zmienne projektu. Do drugiej zmiennej przypisz token Docker Hub przeznaczony do publikacji obrazów. Nie umieszczaj sekretów w kodzie klienta ani w zmiennych `VITE_*`.

## Testowanie aplikacji
W katalogu głównym oraz w server i client wykonaj osobno `npm ci --ignore-scripts` i `npm test`. W client sprawdź też `npm run build`. Testy API używają lokalnego serwera i zastępują odczyt bazy atrapą.

## Zadania
1. Korzystając z [CircleCI](https://circleci.com/) lub [TravisCI](https://travis-ci.org/) wykonaj automatyczne testowanie aplikacji klienckiej i serwerowej. Warto tutaj mieć na uwadze następujące kwestie:
    1. Uruchamiając każdą z aplikacji należy pamiętać, że w repozytorium nie ma katalogu *node_modules*, gdzie przechowywane są wszystkie zależności. Do ich zainstalowania należy wykorzystać polecenie `npm install`. Dopiero po tej operacji można wywołać polecenie `npm test`.
    2. Istnieje możliwość uruchomienia testów automatycznych w kontenerze, budując wcześniej _odpowiedni_ obraz. Przygotowane Dockefile nie są do tego przystosowane i mogą wymagać niewielkich modyfikacji (np. serwer instaluje wyłącznie zależności produkcyjne i nie kopiuje katalogu z testami do obrazu).
2. Po prawidłowym przejściu procedury testowania, zbuduj obraz (o ile nie zostało to wykonane w poprzednim zadaniu) i opublikuj go na portalu [DockerHub](https://hub.docker.com/).
3. Zadbaj, o ile to możliwe, by testy każdej z aplikacji wykonywane były równolegle a opublikowanie dopiero po pozytywnym wyniku z poprzednich zadań. Workflow powinien wyglądać następująco:

    ![CI workflow](./res/workflow.jpg)
4. Zmodyfikuj config w taki sposób, by publikowanie odbywało się wyłącznie dla brancha master.

## Uwagi
1. Zastanów się, czy wszystkie obrazy należy publikować na DockerHubie.
2. Należy ostrożnie korzystać z opcji detached w dockerze (-d, --detached). W przypadku developmentu pozbawia często wyświetlania ewentualnych błędów w trakcie uruchamiania. Wprawdzie można to odzyskać poleceniem `docker logs`, jednak w przypadku testowania automatycznego może spowodować to zawieszenie lub zatrzymanie testowania z błędem.

## Materiały
1. [Docker-compose getting started](https://docs.docker.com/compose/gettingstarted/)
2. [Docker build stages](https://medium.com/@tonistiigi/advanced-multi-stage-build-patterns-6f741b852fae)
3. Nginx + react static content:
    1. https://geekflare.com/nginx-static-files-node-js/
    2. https://stackoverflow.com/questions/59973882/proxying-react-app-using-nginx-on-docker-compose
4. Budowanie obrazów na CircleCI:
    1. https://circleci.com/docs/2.0/building-docker-images/
    2. https://circleci.com/orbs/registry/orb/circleci/docker
5. Budowanie obrazów na TravisCI:
    1. https://docs.travis-ci.com/user/docker/
    2. https://docs.travis-ci.com/user/build-stages/share-docker-image/
    3. https://www.basefactor.com/hello-docker-travis-ci-cd
6. [CI process with docker and react app](https://medium.com/swlh/an-example-ci-process-for-react-apps-with-docker-2247171a218)
