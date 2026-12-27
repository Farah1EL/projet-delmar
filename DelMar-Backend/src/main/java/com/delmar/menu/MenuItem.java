package com.delmar.menu;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
@Entity @Table(name="menu_items")
public class MenuItem {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String name;
 @NotBlank @Column(length=1200) private String description;
 @NotNull @DecimalMin("0.0") @Digits(integer=7,fraction=2) private BigDecimal price;
 @NotBlank private String category;
 private String imageUrl;
 private boolean available=true;
 public MenuItem() {}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getName(){return name;} public void setName(String v){name=v;}
 public String getDescription(){return description;} public void setDescription(String v){description=v;}
 public BigDecimal getPrice(){return price;} public void setPrice(BigDecimal v){price=v;}
 public String getCategory(){return category;} public void setCategory(String v){category=v;}
 public String getImageUrl(){return imageUrl;} public void setImageUrl(String v){imageUrl=v;}
 public boolean isAvailable(){return available;} public void setAvailable(boolean v){available=v;}
}
