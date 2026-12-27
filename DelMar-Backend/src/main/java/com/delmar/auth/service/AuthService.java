package com.delmar.auth.service;
import com.delmar.auth.dto.*;
import com.delmar.auth.entity.User;
import com.delmar.auth.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
@Service
public class AuthService {
 private final UserRepository users; private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthService(UserRepository users,PasswordEncoder encoder,JwtService jwt){this.users=users;this.encoder=encoder;this.jwt=jwt;}
 @Transactional public AuthResponse register(RegisterRequest r){
  String email=r.email().trim().toLowerCase();
  if(users.existsByEmailIgnoreCase(email)) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email is already registered.");
  User u=new User(); u.setFullName(r.fullName().trim()); u.setEmail(email); u.setPassword(encoder.encode(r.password())); u.setPhone(r.phone());
  return response(users.save(u));
 }
 @Transactional(readOnly=true) public AuthResponse login(LoginRequest r){
  User u=users.findByEmailIgnoreCase(r.email().trim()).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password."));
  if(!encoder.matches(r.password(),u.getPassword())) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password.");
  return response(u);
 }
 private AuthResponse response(User u){return new AuthResponse(jwt.generateToken(u),"Bearer",u.getId(),u.getFullName(),u.getEmail());}
}
