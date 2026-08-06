package com.example.SimpleLibraryAPI.Controllers;

import com.example.SimpleLibraryAPI.Models.Book;
import com.example.SimpleLibraryAPI.Services.BookService;
import com.example.SimpleLibraryAPI.Services.MemberService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class BookController {
    private final BookService bookService;

    @Autowired
    public BookController(BookService bookService) {
        this.bookService = bookService;
    }


    @GetMapping("/books")
    public List<Book> getAllBooks(){
        return bookService.getAllBooks();
    }

    @GetMapping("/books/{id}")
    public Book getBookById(@PathVariable Long id){
        return bookService.getBookById(id);
    }

    @PostMapping("/books")
    public ResponseEntity<Book> addBook(@RequestBody Book book){
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(bookService.addBook(book));
    }

    @PutMapping("/books/{id}")
    public ResponseEntity<Book> editBook(@PathVariable Long id,@RequestBody Book book ){
        return ResponseEntity.status(HttpStatus.OK)
                .body(bookService.editBook(id,book));
    }

    @DeleteMapping("/books/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id){
        bookService.deleteBook(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .build();
    }
}
