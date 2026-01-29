package com.example.Expense_Backend.controller;


import com.example.Expense_Backend.DTO.ExpenseDTO;
import com.example.Expense_Backend.entity.Expense;
import com.example.Expense_Backend.entity.User;
import com.example.Expense_Backend.repository.ExpenseRepository;
import com.example.Expense_Backend.repository.Userrepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.*;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class Controller {

    @Autowired
    private Userrepository userrepo;

    @Autowired
    private ExpenseRepository expenserepo;

    @PostMapping("/user/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        userrepo.save(user);
        return ResponseEntity.ok("Signup successful");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        User user = userrepo.findByNameAndPassword(loginRequest.getName(), loginRequest.getPassword());

        if (user != null) {
            return ResponseEntity.ok(user);  // send full user data to frontend
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }

    @PostMapping("/expense/add")
    public ResponseEntity<?> addExpense(@RequestBody Expense expense) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        Long userId = (Long) authentication.getPrincipal();

        User user = userrepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate date = expense.getDate();

        expense.setMonth(
                date.getMonth()
                        .getDisplayName(TextStyle.FULL, Locale.ENGLISH)
        ); // January

        expense.setYear(String.valueOf(date.getYear())); // 2025

        expense.setUser(user);
        expenserepo.save(expense);

        return ResponseEntity.ok("Expense added");
    }




    //  Get all expenses for a user
//    @GetMapping("/expense/all/{userId}")
//    public ResponseEntity<?> getAllExpenses(@PathVariable Long userId) {
//        User user = userrepo.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
//        List<Expense> expenses = expenserepo.findByUser(user);
//        return ResponseEntity.ok(expenses);
//    }
    @GetMapping("/filter")
    public ResponseEntity<List<ExpenseDTO>> filterExpenses(
//            @RequestParam Long userId,
            @RequestParam(required = false) String year,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String month
    ) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        Long userId = (Long) authentication.getPrincipal();

        List<ExpenseDTO> expenses =
                expenserepo.filterExpenses(userId, year, category, month);

        return ResponseEntity.ok(expenses);
    }



    //  Update expense
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateExpense(@PathVariable Long id, @RequestBody Expense updatedExpense) {
        Expense expense = expenserepo.findById(id).orElseThrow(() -> new RuntimeException("Expense not found"));
        expense.setAmount(updatedExpense.getAmount());
        expense.setCategory(updatedExpense.getCategory());
        expense.setDescription(updatedExpense.getDescription());
        expenserepo.save(expense);
        return ResponseEntity.ok("Expense updated successfully");
    }

    //  Delete expense
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable Long id) {
        expenserepo.deleteById(id);
        return ResponseEntity.ok("Expense deleted successfully");
    }

    //  Get total amount spent by a user in a month
    @GetMapping("/monthly/total")
    public ResponseEntity<?> getTotalMonthlyExpense(
            @RequestParam String month,
            @RequestParam String year) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        Long userId = (Long) authentication.getPrincipal(); //  DIRECT

        Double total =
                expenserepo.getTotalMonthlyExpense(userId, month, year);

        if (total == null) total = 0.0;

        return ResponseEntity.ok(Map.of("totalAmount", total));
    }



    @GetMapping("/category/summary")
    public ResponseEntity<?> getCategorySummary(
            @RequestParam String month,
            @RequestParam String year) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        Long userId = (Long) authentication.getPrincipal(); // DIRECT

        User user = userrepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Map<String, Object>> summary =
                expenserepo.getCategorySummary(user.getId(), month, year);

        return ResponseEntity.ok(summary);
    }




}
