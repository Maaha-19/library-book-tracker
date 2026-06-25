package com.maaha.library.service;
import com.maaha.library.model.Book;
import com.maaha.library.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
@Service
public class BookService {
    @Autowired private BookRepository repo;
    public List<Book> getAll() { return repo.findAll(); }
    public Optional<Book> getById(Long id) { return repo.findById(id); }
    public Book save(Book b) { return repo.save(b); }
    public void delete(Long id) { repo.deleteById(id); }
    public List<Book> search(String q) { return repo.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(q,q); }
}
