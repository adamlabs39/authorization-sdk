import redisClient from "./configs/redis-configuraton.js";
import AuthorizationSdkException from "./exceptions/authorization-sdk-exception.js";
import generateRedisKeyByJwtToken from "./utils/generate-redis-key.js";
import JwtUtils from "./utils/jwt-utils.js";

/**
 * list url that doest not need to authenticate
 * @param { array } ignoreUrl
 * @returns express middleware
 */
export default function authorizationSdk(ignoreUrl) {
  return async function (request, response, nextFunction) {
    try {
      if (!redisClient.isOpen) await redisClient.connect();
      if (ignoreUrl) {
        if (ignoreUrl.includes(request.originalUrl)) {
          nextFunction();
        }
        else {
          const BEARER_TOKEN = request.get("Authorization");
          if (!BEARER_TOKEN)
            throw new AuthorizationSdkException({
              message: "Authentikasi gagal",
              errors: [
                {
                  type: "Authorization required",
                  message: "silakan login terlebih dahulu",
                },
              ],
            });
          const token = BEARER_TOKEN.substring(7);
          const author = await JwtUtils.veryfy(token);
          request.author = author;
          const user = await redisClient.exists(`token-${generateRedisKeyByJwtToken(token)}`);
          if (user == 0) {
            throw new AuthorizationSdkException({
              message: "Authentikasi gagal",
              errors: [
                {
                  type: "invalid token",
                  message: "Token tidak valid atau kadaluarsa",
                },
              ],
            });
          } else {
            nextFunction();
          }
        }
      }
    } catch (error) {
      nextFunction(error);
    }
  };
}
