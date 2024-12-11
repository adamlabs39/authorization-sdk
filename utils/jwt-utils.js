import jwt from "jsonwebtoken";
import "dotenv/config"

export class JwtUtils {

  static sign(payload) {
    return jwt.sign(payload, process.env.PRIVATE_KEY, { algorithm: "RS256", expiresIn: '3600s', issuer: "authentication-serivice" });
  }

  static veryfy(token) {
    return jwt.verify(token, process.env.PUBLIC_KEY, { algorithms: "RS256" });
  }

  static signRefreshToken(payload) {
    return jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "4200s", algorithm: "HS256", issuer: "authentication-serivice"});
  }

  static verifyRefreshToken(token){
    return jwt.verify(token, process.env.SECRET_KEY, {algorithms: "HS256"});
  }

}