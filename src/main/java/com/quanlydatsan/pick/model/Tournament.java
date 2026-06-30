package com.quanlydatsan.pick.model;

public class Tournament {
    private long id;
    private String title;
    private String status;
    private String date;
    private String location;
    private String prize;
    private String categories;
    private String image;
    private String description;

    public Tournament() {}

    public Tournament(long id, String title, String status, String date, String location, String prize, String categories, String image, String description) {
        this.id = id;
        this.title = title;
        this.status = status;
        this.date = date;
        this.location = location;
        this.prize = prize;
        this.categories = categories;
        this.image = image;
        this.description = description;
    }

    public long getId() { return id; }
    public void setId(long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getPrize() { return prize; }
    public void setPrize(String prize) { this.prize = prize; }

    public String getCategories() { return categories; }
    public void setCategories(String categories) { this.categories = categories; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
