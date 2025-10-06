package com.demo.FoodRecipe.service;


import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import com.demo.FoodRecipe.model.User;
import com.demo.FoodRecipe.repository.UserRepository;



@Service
public class UserService {

    @Autowired
    UserRepository ur;
    
    @Autowired
    JWTService JM;
    
    private String hashPassword(String password) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hashedBytes = md.digest(password.getBytes());
            StringBuilder sb = new StringBuilder();
            for (byte b : hashedBytes) {
                sb.append(String.format("%02x", b));
            }
            return sb.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error hashing password", e);
        }
    }

    public String addUser(@RequestBody User user) {
        // Hash the password before saving
        user.setPassword(hashPassword(user.getPassword()));
        ur.save(user);
        return "User added"; // Return a success message or any othe
    }

    public String ValidateUser(@RequestParam("email") String email, @RequestParam("password") String password) {
        User user = ur.findByEmail(email);
        if (user != null && user.getPassword().equals(hashPassword(password))) {
            String token = JM.generateToken(user);
            return token;
        }
        return "Invalid Credentials";
    }
    

    public User getUserById(int id) {
        return ur.findById(id).orElse(null);
    }

}
