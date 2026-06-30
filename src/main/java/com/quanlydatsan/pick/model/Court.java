package com.quanlydatsan.pick.model;

import java.util.List;

public class Court {
    private long id;
    private String name;
    private String city;
    private String district;
    private String address;
    private String phone;
    private double rating;
    private int reviewsCount;
    private double priceMorning;
    private double priceEvening;
    private int courtCount;
    private String type; // 'indoor', 'outdoor', 'both'
    private List<String> amenities;
    private String image;
    private String description;

    public Court() {}

    public Court(long id, String name, String city, String district, String address, String phone, double rating, int reviewsCount, double priceMorning, double priceEvening, int courtCount, String type, List<String> amenities, String image, String description) {
        this.id = id;
        this.name = name;
        this.city = city;
        this.district = district;
        this.address = address;
        this.phone = phone;
        this.rating = rating;
        this.reviewsCount = reviewsCount;
        this.priceMorning = priceMorning;
        this.priceEvening = priceEvening;
        this.courtCount = courtCount;
        this.type = type;
        this.amenities = amenities;
        this.image = image;
        this.description = description;
    }

    public long getId() { return id; }
    public void setId(long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }

    public int getReviewsCount() { return reviewsCount; }
    public void setReviewsCount(int reviewsCount) { this.reviewsCount = reviewsCount; }

    public double getPriceMorning() { return priceMorning; }
    public void setPriceMorning(double priceMorning) { this.priceMorning = priceMorning; }

    public double getPriceEvening() { return priceEvening; }
    public void setPriceEvening(double priceEvening) { this.priceEvening = priceEvening; }

    public int getCourtCount() { return courtCount; }
    public void setCourtCount(int courtCount) { this.courtCount = courtCount; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public List<String> getAmenities() { return amenities; }
    public void setAmenities(List<String> amenities) { this.amenities = amenities; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
