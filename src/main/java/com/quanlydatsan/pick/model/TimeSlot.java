package com.quanlydatsan.pick.model;

public class TimeSlot {
    private String time;
    private String period; // 'morning', 'afternoon', 'evening'

    public TimeSlot() {}

    public TimeSlot(String time, String period) {
        this.time = time;
        this.period = period;
    }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
}
