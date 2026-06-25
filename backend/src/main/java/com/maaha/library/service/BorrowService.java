package com.maaha.library.service;
import com.maaha.library.model.*;
import com.maaha.library.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
@Service
public class BorrowService {
    @Autowired private BorrowRepository borrowRepo;
    @Autowired private BookRepository bookRepo;
    @Autowired private MemberRepository memberRepo;
    public BorrowRecord borrowBook(Long bookId, Long memberId) {
        Book book = bookRepo.findById(bookId).orElseThrow(() -> new RuntimeException("Book not found"));
        Member member = memberRepo.findById(memberId).orElseThrow(() -> new RuntimeException("Member not found"));
        if (book.getAvailableCopies() < 1) throw new RuntimeException("No copies available");
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepo.save(book);
        return borrowRepo.save(new BorrowRecord(null, book, member, LocalDate.now(), LocalDate.now().plusDays(14), null, "BORROWED"));
    }
    public BorrowRecord returnBook(Long id) {
        BorrowRecord r = borrowRepo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        r.setReturnDate(LocalDate.now()); r.setStatus("RETURNED");
        Book b = r.getBook(); b.setAvailableCopies(b.getAvailableCopies()+1); bookRepo.save(b);
        return borrowRepo.save(r);
    }
    public List<BorrowRecord> getAll() { return borrowRepo.findAll(); }
    public List<BorrowRecord> getActive() { return borrowRepo.findByStatus("BORROWED"); }
}
