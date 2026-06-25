package com.maaha.library.controller;
import com.maaha.library.model.BorrowRecord;
import com.maaha.library.service.BorrowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/borrow") @CrossOrigin(origins="http://localhost:3000")
public class BorrowController {
    @Autowired private BorrowService service;
    @GetMapping public List<BorrowRecord> getAll() { return service.getAll(); }
    @GetMapping("/active") public List<BorrowRecord> getActive() { return service.getActive(); }
    @PostMapping("/borrow") public BorrowRecord borrow(@RequestBody Map<String,Long> req) {
        return service.borrowBook(req.get("bookId"), req.get("memberId"));
    }
    @PutMapping("/return/{id}") public BorrowRecord returnBook(@PathVariable Long id) { return service.returnBook(id); }
}
