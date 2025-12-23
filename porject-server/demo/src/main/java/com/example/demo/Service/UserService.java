package com.example.demo.Service;

import com.example.demo.model.My_user;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.repository.UserRepository;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {
    public List<My_user> my_list = new ArrayList<My_user>();
    @Autowired
    UserRepository userRepository;
    public My_user Search_user(String username) {
        for (My_user us : my_list)
        {
            String stam = us.getUsername();
            if(username != null && stam != null) {
                if (stam.equals(username)) {
                    return us;
                }
            }
        }
        return null;
    }
    public void add_user(My_user user) {
        my_list.add(user);
    }

    public void edit_about(String username , String about) {
        My_user  user = Search_user(username);
        user.setAbout(about);
    }
    public void edit_Experience(String username , String Experience) {
        My_user  user = Search_user(username);
        user.setExperience(Experience);
    }

    public void edit_Contact(String username , String link_url){
        My_user  user = Search_user(username);
        user.setTwitter_link(link_url);

    }



}
