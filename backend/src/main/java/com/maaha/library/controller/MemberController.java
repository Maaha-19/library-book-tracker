package com.maaha.library.controller;
import com.maaha.library.model.Member;
import com.maaha.library.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/members") @CrossOrigin(origins="http://localhost:3000")
public class MemberController {
    @Autowired private MemberRepository repo;
    @GetMapping public List<Member> getAll() { return repo.findAll(); }
    @PostMapping public Member create(@RequestBody Member m) { return repo.save(m); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
