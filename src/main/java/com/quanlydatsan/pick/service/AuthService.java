package com.quanlydatsan.pick.service;

import com.quanlydatsan.pick.dto.AuthRequest;
import com.quanlydatsan.pick.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private DataService dataService;

    public User getCurrentUser() {
        return dataService.getCurrentUser();
    }

    public User authenticate(AuthRequest request) {
        String name = request.getName();
        if (name == null || name.trim().isEmpty()) {
            name = "Khách hàng";
        }
        User user = new User(name, request.getPhone());
        dataService.setCurrentUser(user);
        return user;
    }

    public void logout() {
        dataService.setCurrentUser(null);
    }
}
