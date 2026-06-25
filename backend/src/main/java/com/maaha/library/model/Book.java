package com.maaha.library.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="books") @Data @NoArgsConstructor @AllArgsConstructor
public class Book {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String title;
    @Column(nullable=false) private String author;
    @Column(nullable=false) private String genre;
    private String isbn;
    private int totalCopies;
    private int availableCopies;
}
