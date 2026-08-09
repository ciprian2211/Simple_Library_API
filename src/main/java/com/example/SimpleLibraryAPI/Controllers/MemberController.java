package com.example.SimpleLibraryAPI.Controllers;

import com.example.SimpleLibraryAPI.Models.Member;
import com.example.SimpleLibraryAPI.Services.MemberService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class MemberController {
    private final MemberService memberService;

    @Autowired
    public MemberController(MemberService memberService) {
        this.memberService = memberService;
    }

    @GetMapping("/members")
    public List<Member> getAllMembers(){
        return memberService.getAllMembers();
    }

    @GetMapping("/members/{id}")
    public Member getMemberById(@PathVariable Long id){
        return memberService.getMemberById(id);
    }

    @PostMapping("/members")
    public ResponseEntity<Member> addMember(@RequestBody Member member){
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(memberService.addMember(member));
    }

    @PutMapping("/members/{id}")
    public ResponseEntity<Member> editMember(@PathVariable Long id,@RequestBody Member member){
        return ResponseEntity.status(HttpStatus.OK)
                .body(memberService.editMember(id,member));
    }

    @DeleteMapping("/members/{id}")
    public ResponseEntity<Void> deleteMember(@PathVariable Long id){
        memberService.deleteMember(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .build();
    }

    @GetMapping("/members/search")
    public ResponseEntity<List<Member>> getMemberByEmail(@RequestParam String email){
        return ResponseEntity.status(HttpStatus.OK)
                .body(memberService.getMemberByEmail(email));
    }
}
