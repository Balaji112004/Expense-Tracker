package com.example.Expense_Backend.repository;

import com.example.Expense_Backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
@Repository
public interface Userrepository extends JpaRepository<User,Long> {
    User findByNameAndPassword(String name, String password);

    Optional<User> findByMobileNo(String mobile);
    Optional<User> findByMobileNoAndPassword(String mobile,String Password);
    Optional<User> findById(int id);

}
