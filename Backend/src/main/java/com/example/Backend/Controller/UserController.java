package com.example.Backend.Controller;

import com.example.Backend.DTO.LoginDTO;
import com.example.Backend.Model.User;
import com.example.Backend.Service.UserServiceImplementation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@CrossOrigin
@RequestMapping("/User")
public class UserController {
    @Autowired
    private UserServiceImplementation userServiceImplementation;

    @PostMapping("/Insert")
    public void insert(@RequestBody User user) {
        userServiceImplementation.insert(user);
    }

    @PostMapping("/Delete")
    public void delete(@RequestBody Long id) {
        userServiceImplementation.delete(id);
    }

    @PostMapping("/Update")
    public void update(@RequestBody User user) {
        userServiceImplementation.update(user);
    }

    @PostMapping("/Login")
    public ResponseEntity Login(@RequestBody LoginDTO loginDTO){
        return ResponseEntity.status(HttpStatus.OK).body(userServiceImplementation.login(loginDTO));
     }
}

