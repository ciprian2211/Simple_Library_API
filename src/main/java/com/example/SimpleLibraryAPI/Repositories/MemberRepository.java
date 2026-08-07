package com.example.SimpleLibraryAPI.Repositories;

import com.example.SimpleLibraryAPI.Models.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MemberRepository extends JpaRepository<Member,Long> {
        List<Member> findByEmailContainingIgnoreCase(String email);
}
