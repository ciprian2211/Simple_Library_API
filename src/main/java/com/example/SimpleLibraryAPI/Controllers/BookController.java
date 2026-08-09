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
@CrossOrigin(origins = "*")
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
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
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

    @PatchMapping("/books/{bookId}/borrow/{memberId}")
    public ResponseEntity<Book> borrowBook(@PathVariable Long bookId,@PathVariable Long memberId){
        Book borrowedBook = bookService.borrowBook(bookId,memberId);
        if(borrowedBook == null){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .build();
        }
        return ResponseEntity.status(HttpStatus.OK)
                .body(borrowedBook);
    }

    @PatchMapping("/books/{bookId}/return")
    public ResponseEntity<Void> returnBook(@PathVariable Long bookId){
        boolean success = bookService.returnBook(bookId);
        if(!success){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .build();
        }
        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .build();
    }

    @GetMapping ("/books/search")
    public ResponseEntity<List<Book>> getBookByTitle(@RequestParam String title){
            return ResponseEntity.status(HttpStatus.OK)
                    .body(bookService.getBookByTitle(title));
    }
    @GetMapping ("/books/available")
    public ResponseEntity<List<Book>> getAvailableBooks(){
        return ResponseEntity.status(HttpStatus.OK)
                .body(bookService.getAvailableBooks());
    }
}
