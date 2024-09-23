# authorization-sdk
SDK ini bertujuan untuk melakukan authorisasi pada tiap-tiap request pada applikasi adameds.  
Untuk menggunakan SDK ini kamu hanya perlu menambahkan kredensial REDIS dan gunakan SDK ini sepertihalnya menggunakan middleware.

``` .env
# Redis Configuration
REDIS_PASSWORD=secreet
REDIS_USERNAME=default
REDIS_HOST=0.0.0.0
REDIS_PORT=6379
REDIS_DATABASE=0
```

# Cara menggunakanya
``` js
const app = express();
app.use(authorizationSdk())
```