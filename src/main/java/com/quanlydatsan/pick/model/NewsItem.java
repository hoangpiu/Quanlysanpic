package com.quanlydatsan.pick.model;

public class NewsItem {
    private long id;
    private String title;
    private String category;
    private String date;
    private String image;
    private String summary;

    public NewsItem() {}

    public NewsItem(long id, String title, String category, String date, String image, String summary) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.date = date;
        this.image = image;
        this.summary = summary;
    }

    public long getId() { return id; }
    public void setId(long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
}
