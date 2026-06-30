package com.quanlydatsan.pick.model;

public class Booking {
    private String id;
    private String courtName;
    private String date;
    private String time;
    private double totalPrice;
    private String status;

    public Booking() {}

    public Booking(String id, String courtName, String date, String time, double totalPrice, String status) {
        this.id = id;
        this.courtName = courtName;
        this.date = date;
        this.time = time;
        this.totalPrice = totalPrice;
        this.status = status;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCourtName() { return courtName; }
    public void setCourtName(String courtName) { this.courtName = courtName; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(double totalPrice) { this.totalPrice = totalPrice; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
