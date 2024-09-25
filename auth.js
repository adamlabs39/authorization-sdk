import redisClient from "./configs/redis-configuraton.js";
import AuthorizationSdkException from "./exceptions/authorization-sdk-exception.js";
import generateRedisKeyByJwtToken from "./utils/generate-redis-key.js";
import JwtUtils from "./utils/jwt-utils.js";

export default async function authorizationSdk (request, response, nextFunction) {
  try {
    if(!redisClient.isOpen) await redisClient.connect();
    const ignoreUrl = ["/v1/login", "/v1/register"]; // url yang 
    if (ignoreUrl.includes(request.originalUrl)) nextFunction();
    const BEARER_TOKEN = request.get("Authorization");
    if (!BEARER_TOKEN) throw new AuthorizationSdkException({message: "Authentikasi gagal", errors: [{type: "Authorization required", message: "silakan login terlebih dahulu"}]});
    const token = BEARER_TOKEN.substring(7);
    const author = await JwtUtils.veryfy(token);
    request.author = author;
    request.body.faskesUuid = author.faskesUuid;
    const user = await redisClient.exists(`token-${generateRedisKeyByJwtToken(token)}`);
    if(user == 0) throw new AuthorizationSdkException({message: "Authentikasi gagal", errors: [{type: "Invalid token", message: "Token tidak valid atau telah kadaluarsa"}]});
      else nextFunction();
  } catch (error) {
    nextFunction(error);
  }
};