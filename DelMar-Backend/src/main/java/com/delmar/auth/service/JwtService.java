package com.delmar.auth.service;
import com.delmar.auth.entity.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.time.Instant;
import java.util.Date;
@Service
public class JwtService {
 private final SecretKey key; private final long expirationMs;
 public JwtService(@Value("${app.jwt.secret}") String secret,@Value("${app.jwt.expiration-ms:86400000}") long expirationMs){
  byte[] bytes=Decoders.BASE64.decode(secret);
  if(bytes.length<32) throw new IllegalArgumentException("JWT secret must decode to at least 32 bytes.");
  key=Keys.hmacShaKeyFor(bytes); this.expirationMs=expirationMs;
 }
 public String generateToken(User user){ Instant now=Instant.now(); return Jwts.builder().subject(user.getEmail()).claim("userId",user.getId()).issuedAt(Date.from(now)).expiration(Date.from(now.plusMillis(expirationMs))).signWith(key).compact(); }
 public String extractEmail(String token){return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject();}
 public boolean isValid(String token){try{Jwts.parser().verifyWith(key).build().parseSignedClaims(token);return true;}catch(RuntimeException e){return false;}}
}
