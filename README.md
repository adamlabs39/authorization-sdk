# authorization-sdk

SDK ini bertujuan untuk melakukan authorisasi pada tiap-tiap request pada applikasi adameds.  
Untuk menggunakan SDK ini kamu hanya perlu menambahkan kredensial REDIS dan gunakan SDK ini sepertihalnya menggunakan middleware.

```.env
# Redis Configuration
REDIS_PASSWORD=secreet
REDIS_USERNAME=default
REDIS_HOST=0.0.0.0
REDIS_PORT=6379
REDIS_DATABASE=0
```

# Cara menggunakanya

```js
const app = express();
// menerima parameter berupa array yang dapat kita isiskan url yang tidak perlu di autorisasi
app.use(authorizationSdk(["/v3/login", "/v3/home"]));
```

# Generate Redis Key

Pada SDK ini juga menyediakan fungsi unutuk melakukan generate Key redis berdasarkan JWT token caara menggunakanya cukup sederhana

```js
const redisKey = generateRedisKeyByJwtToken(token);
```

# Create Token

```js
// payload disini refer kepada data yang akan kita bungkus didalam jwt token nya
const payload = {
  email: "alliano@gmail.com",
  role: "super-admin",
  faskesUuid: "qweqwwer-awedadsa-adsasdads-asdadsa",
};
const token = await JwtUtils.sign(payload);
```

# Verify Token

```js
const author = await JwtUtils.veryfy(token);
```

# Dependencies

- Redis
- jsonwebtoken
