package com.example.Expense_Backend.DTO;

import com.example.Expense_Backend.entity.User;
import jakarta.persistence.*;

import java.time.LocalDate;

public class ExpenseDTO {


    private Long id;

    private double amount;
    private String category;
    private String description;
    private LocalDate date;   // ✅ REAL DATE
    private String month;
    private String year;

    public ExpenseDTO(
            Long id,
            double amount,
            String category,
            String description,
            LocalDate date,  // ✅ REAL DATE
            String month,
            String year
    ) {
        this.id = id;
        this.amount = amount;
        this.category = category;
        this.description = description;
        this.date = date;
        this.month = month;
        this.year = year;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }


    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
    }


    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

}
