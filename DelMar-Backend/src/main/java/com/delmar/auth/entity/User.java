package com.delmar.auth.entity;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
@Table(name="users", uniqueConstraints=@UniqueConstraint(name="uk_users_email", columnNames="email"))
public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="full_name", nullable=false, length=120) private String fullName;
 @Column(nullable=false, unique=true, length=180) private String email;
 @Column(nullable=false, length=100) private String password;
 @Column(length=30) private String phone;
 @Column(name="created_at", nullable=false) private LocalDateTime createdAt;
 @PrePersist void onCreate(){ if(createdAt==null) createdAt=LocalDateTime.now(); }
 public User(){}
 public Long getId(){return id;}
 public String getFullName(){return fullName;} public void setFullName(String v){fullName=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getPassword(){return password;} public void setPassword(String v){password=v;}
 public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
 public LocalDateTime getCreatedAt(){return createdAt;}
}
