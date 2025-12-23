package com.example.demo.config;

import com.example.demo.model.address;
import com.example.demo.model.My_user;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Scope;

@Configuration
public class SpringConfig {

   @Bean
   @Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
    public address address(){
        return new address();
    }
    @Bean
    public My_user student(){
        return new My_user(address());
    }
}