package com.delmar.menu;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/menu")
public class MenuItemController {
 private final MenuItemRepository repository;
 public MenuItemController(MenuItemRepository repository){this.repository=repository;}
 @GetMapping public List<MenuItem> getMenu(@RequestParam(required=false) String category,@RequestParam(defaultValue="false") boolean all){
  if(category!=null&&!category.isBlank()) return repository.findByCategoryIgnoreCase(category);
  return all?repository.findAll():repository.findByAvailableTrue();
 }
 @GetMapping("/{id}") public MenuItem getOne(@PathVariable Long id){
  return repository.findById(id).orElseThrow(()->new ResourceNotFoundException("Menu item not found: "+id));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public MenuItem create(@Valid @RequestBody MenuItem item){
  item.setId(null); return repository.save(item);
 }
 @PutMapping("/{id}") public MenuItem update(@PathVariable Long id,@Valid @RequestBody MenuItem updated){
  MenuItem item=getOne(id); item.setName(updated.getName()); item.setDescription(updated.getDescription());
  item.setPrice(updated.getPrice()); item.setCategory(updated.getCategory()); item.setImageUrl(updated.getImageUrl());
  item.setAvailable(updated.isAvailable()); return repository.save(item);
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){repository.delete(getOne(id));}
}
