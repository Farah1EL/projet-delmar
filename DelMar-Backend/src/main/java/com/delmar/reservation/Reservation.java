package com.delmar.reservation;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalTime;
@Entity @Table(name="reservations")
public class Reservation {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String customerName;
 @NotBlank @Email private String email;
 @NotBlank private String phone;
 @NotNull @Min(1) @Max(20) private Integer guests;
 @NotNull private LocalDate reservationDate;
 @NotNull private LocalTime reservationTime;
 @Column(length=1000) private String notes;
 private String status="PENDING";
 public Reservation(){}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getCustomerName(){return customerName;} public void setCustomerName(String v){customerName=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
 public Integer getGuests(){return guests;} public void setGuests(Integer v){guests=v;}
 public LocalDate getReservationDate(){return reservationDate;} public void setReservationDate(LocalDate v){reservationDate=v;}
 public LocalTime getReservationTime(){return reservationTime;} public void setReservationTime(LocalTime v){reservationTime=v;}
 public String getNotes(){return notes;} public void setNotes(String v){notes=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;}
}
