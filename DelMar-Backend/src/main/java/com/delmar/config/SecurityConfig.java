
package com.delmar.config;

import com.delmar.auth.service.JwtService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.filter.OncePerRequestFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import java.io.IOException;
import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

 @Bean
 public PasswordEncoder passwordEncoder() {
  return new BCryptPasswordEncoder();
 }

 @Bean
 public SecurityFilterChain securityFilterChain(
         HttpSecurity http, JwtService jwtService) throws Exception {

  http
          .cors(cors -> {})
          .csrf(csrf -> csrf.disable())
          .sessionManagement(session ->
                  session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
          .authorizeHttpRequests(auth -> auth
                  .requestMatchers("/api/auth/**").permitAll()
                  .requestMatchers(HttpMethod.GET, "/api/menu/**").permitAll()
                  .requestMatchers(HttpMethod.POST, "/api/reservations/**").permitAll()
                  .anyRequest().authenticated()
          )
          .addFilterBefore(
                  new JwtFilter(jwtService),
                  UsernamePasswordAuthenticationFilter.class
          );

  return http.build();
 }

 static class JwtFilter extends OncePerRequestFilter {
  private final JwtService jwtService;

  JwtFilter(JwtService jwtService) {
   this.jwtService = jwtService;
  }

  @Override
  protected void doFilterInternal(
          HttpServletRequest request,
          HttpServletResponse response,
          FilterChain chain) throws ServletException, IOException {

   String header = request.getHeader(HttpHeaders.AUTHORIZATION);

   if (header != null && header.startsWith("Bearer ")) {
    String token = header.substring(7);

    if (jwtService.isValid(token)) {
     String email = jwtService.extractEmail(token);
     var principal = User.withUsername(email)
             .password("")
             .authorities(List.of())
             .build();

     var authentication =
             new UsernamePasswordAuthenticationToken(
                     principal, null, principal.getAuthorities());

     SecurityContextHolder.getContext()
             .setAuthentication(authentication);
    }
   }

   chain.doFilter(request, response);
  }
 }
}
