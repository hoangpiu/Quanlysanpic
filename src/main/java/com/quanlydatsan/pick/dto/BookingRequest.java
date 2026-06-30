package com.quanlydatsan.pick.dto;

import java.util.List;

public class BookingRequest {
    private long courtId;
    private String date;
    private List<String> slots;

    public BookingRequest() {}

    public BookingRequest(long courtId, String date, List<String> slots) {
        this.courtId = courtId;
        this.date = date;
        this.slots = slots;
    }

    public long getCourtId() { return courtId; }
    public void setCourtId(long courtId) { this.courtId = courtId; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public List<String> getSlots() { return slots; }
    public void setSlots(List<String> slots) { this.slots = slots; }
}
