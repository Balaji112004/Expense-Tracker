package com.example.Expense_Backend.security;

import com.example.Expense_Backend.entity.User;
import com.example.Expense_Backend.repository.Userrepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final Userrepository userRepository;

    public CustomUserDetailsService(Userrepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ Used for login: find user by mobile number
    @Override
    public UserDetails loadUserByUsername(String mobile)
            throws UsernameNotFoundException {

        User user = userRepository.findByMobileNo(mobile)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getMobileNo())
                .password(user.getPassword())
                .authorities("USER")
                .build();
    }

    // ✅ Used for JWT validation: find user by ID (sub)
    public User loadUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
