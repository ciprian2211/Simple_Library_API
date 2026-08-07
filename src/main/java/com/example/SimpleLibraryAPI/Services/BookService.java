package com.example.SimpleLibraryAPI.Services;

import com.example.SimpleLibraryAPI.Models.Book;
import com.example.SimpleLibraryAPI.Models.Member;
import com.example.SimpleLibraryAPI.Repositories.BookRepository;
import com.example.SimpleLibraryAPI.Repositories.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class BookService {
    private final BookRepository bookRepository;
    private final MemberRepository memberRepository;
    @Autowired
    public BookService(BookRepository bookRepository, MemberRepository memberRepository) {

        this.bookRepository = bookRepository;
        this.memberRepository = memberRepository;
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }


    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    public Book addBook(Book book) {
            return bookRepository.save(book);
    }

    public Book editBook(Long id, Book book) {
        Book existingBook = getBookById(id);
        existingBook.setTitle(book.getTitle());
        existingBook.setAuthor(book.getAuthor());
        existingBook.setIsbn(book.getIsbn());
        return bookRepository.save(existingBook);
    }

    public void deleteBook(Long id) {
        Book book = getBookById(id);
        bookRepository.delete(book);
    }

    public Book borrowBook(Long bookId, Long memberId) {
        Book book = getBookById(bookId);
        Member member = memberRepository.findById(memberId).orElse(null);
        if(book.isAvailable() && member != null){
            book.setBorrowedBy(member);
            book.setAvailable(false);
            bookRepository.save(book);
            return book;
        }
        return null;
    }

    public boolean returnBook(Long bookId) {
        Book book = getBookById(bookId);
        if(!book.isAvailable()){
            book.setAvailable(true);
            book.setBorrowedBy(null);
            bookRepository.save(book);
            return true;
        }
        return false;
    }

    public List<Book> getBookByTitle(String title) {
            return bookRepository.findByTitleContainingIgnoreCase(title);
    }

    public List<Book> getAvailableBooks() {
        return  bookRepository.findAllByAvailableIs(true);
    }
}
