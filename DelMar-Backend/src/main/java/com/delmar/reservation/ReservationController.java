package com.delmar.reservation;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/reservations")
public class ReservationController {
 private final ReservationRepository repository;
 public ReservationController(ReservationRepository repository){this.repository=repository;}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Reservation create(@Valid @RequestBody Reservation reservation){
  reservation.setId(null); reservation.setStatus("PENDING"); return repository.save(reservation);
 }
 // Development-only endpoint: add admin authentication before any public deployment.
 @GetMapping public List<Reservation> getAll(){return repository.findAll();}
 @PatchMapping("/{id}/status") public Reservation updateStatus(@PathVariable Long id,@RequestParam String status){
  Reservation r=repository.findById(id).orElseThrow(()->new IllegalArgumentException("Reservation not found: "+id));
  String s=status.toUpperCase();
  if(!List.of("PENDING","CONFIRMED","CANCELLED","COMPLETED").contains(s)) throw new IllegalArgumentException("Invalid status");
  r.setStatus(s); return repository.save(r);
 }
}
