package com.example.demo.repository;

import com.example.demo.model.My_user;
import org.springframework.data.repository.CrudRepository;

import java.util.function.Function;

public interface UserRepository extends CrudRepository<My_user, Long> {

}
