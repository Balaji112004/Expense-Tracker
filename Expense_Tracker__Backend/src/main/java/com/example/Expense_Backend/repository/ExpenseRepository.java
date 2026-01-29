package com.example.Expense_Backend.repository;

import com.example.Expense_Backend.DTO.ExpenseDTO;
import com.example.Expense_Backend.entity.Expense;
import com.example.Expense_Backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense,Long> {
    List<Expense> findByUser(User user);

    @Query(
            value = "SELECT SUM(amount) " +
                    "FROM expenses " +
                    "WHERE user_id = :userId " +
                    "AND month = :month " +
                    "AND year = :year",
            nativeQuery = true
    )
    Double getTotalMonthlyExpense(
            @Param("userId") Long userId,
            @Param("month") String month,
            @Param("year") String year
    );


    @Query(
            value = "SELECT category, SUM(amount) AS totalAmount " +
                    "FROM expenses " +
                    "WHERE user_id = :userId " +
                    "AND month = :month " +
                    "AND year = :year " +
                    "GROUP BY category",
            nativeQuery = true
    )
    List<Map<String, Object>> getCategorySummary(
            @Param("userId") Long userId,
            @Param("month") String month,
            @Param("year") String year);

    @Query("""
SELECT new com.example.Expense_Backend.DTO.ExpenseDTO(
    e.id,
    e.amount,
    e.category,
    e.description,
    e.date,
    e.month,
    e.year
)
FROM Expense e
WHERE e.user.id = :userId
AND (:year IS NULL OR e.year = :year)
AND (:category IS NULL OR e.category = :category)
AND (:month IS NULL OR e.month = :month)
""")
    List<ExpenseDTO> filterExpenses(
            @Param("userId") Long userId,
            @Param("year") String year,
            @Param("category") String category,
            @Param("month") String month
    );



}
