package com.example.Backend.Service;

import com.example.Backend.DTO.LoginDTO;
import com.example.Backend.Model.User;
import com.example.Backend.Resository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
@Service
public class UserServiceImplementation {
    @Autowired
    private UserRepository userRepository;

    public void insert(User user) {
        userRepository.save(user);
    }

    public void delete(Long id){
        userRepository.deleteById(id);
    }

    public void update(User user) {
        userRepository.save(user);
    }
    public User login(LoginDTO loginDTO){
        User user = userRepository.findByEmailAndPassword(loginDTO.getEmail() , loginDTO.getPassword());
        if (user != null){
            return user;
        }
        return null;
    }


}

