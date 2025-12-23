package com.example.demo.Controller;


import com.example.demo.Service.UserService;
import com.example.demo.model.My_user;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@RestController
public class UserController {

    @Autowired
    UserService userService;


    @GetMapping(path = "/hi")
    public String hi() {
        return "Hi";
    }


    @PostMapping(path = "/My_user")
    public void adduser(@RequestBody My_user user) {
        userService.add_user(user);
    }
    @PostMapping(path = "/My_user/about")
    public void edit_about(@RequestBody My_user user) {
        My_user us = userService.Search_user(user.getUsername());
        us.setAbout(user.getAbout());
    }
    @PostMapping(path = "/My_user/exp")
    public void edit_exp(@RequestBody My_user user) {
        My_user us = userService.Search_user(user.getUsername());
        us.setExperience(user.getExperience());
    }
    @GetMapping(path = "/My_user")
    public My_user getUser(@RequestParam(value = "username", required = false) String username) {
        My_user us = userService.Search_user(username);
        return us;
    }
    @GetMapping(path = "/My_user/test")
    public List<My_user> getList_for_test() {
        return userService.my_list;

    }

}


