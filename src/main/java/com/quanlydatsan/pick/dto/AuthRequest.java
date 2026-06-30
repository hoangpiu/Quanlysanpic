package com.quanlydatsan.pick.dto;

public class AuthRequest {
    private String mode; // 'login' or 'register'
    private String name;
    private String phone;
    private String password;

    public AuthRequest() {}

    public AuthRequest(String mode, String name, String phone, String password) {
        this.mode = mode;
        this.name = name;
        this.phone = phone;
        this.password = password;
    }

    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
