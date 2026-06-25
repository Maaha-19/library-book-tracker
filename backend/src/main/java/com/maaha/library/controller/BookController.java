package com.maaha.library.controller;
import com.maaha.library.model.Book;
import com.maaha.library.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/books") @CrossOrigin(origins="http://localhost:3000")
public class BookController {
    @Autowired private BookService service;
    @GetMapping public List<Book> getAll() { return service.getAll(); }
    @PostMapping public Book create(@RequestBody Book b) { return service.save(b); }
    @PutMapping("/{id}") public ResponseEntity<Book> update(@PathVariable Long id, @RequestBody Book b) {
        b.setId(id); return ResponseEntity.ok(service.save(b));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }
    @GetMapping("/search") public List<Book> search(@RequestParam String q) { return service.search(q); }
}
