package com.quanlydatsan.pick.service;

import com.quanlydatsan.pick.model.Court;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class CourtService {

    @Autowired
    private DataService dataService;

    public List<Court> searchCourts(String city, String district, String type, String search, List<String> amenities, String sort) {
        List<Court> allCourts = dataService.getCourts();

        return allCourts.stream()
                .filter(court -> {
                    if (city != null && !city.isEmpty() && !court.getCity().equalsIgnoreCase(city)) {
                        return false;
                    }

                    if (search != null && !search.trim().isEmpty()) {
                        String query = search.trim().toLowerCase();
                        boolean matchName = court.getName().toLowerCase().contains(query);
                        boolean matchAddr = court.getAddress().toLowerCase().contains(query);
                        if (!matchName && !matchAddr) return false;
                    }

                    if (district != null && !district.isEmpty() && !"Tất cả Quận/Huyện".equalsIgnoreCase(district) && !court.getDistrict().equalsIgnoreCase(district)) {
                        return false;
                    }

                    if (type != null && !type.isEmpty() && !"all".equalsIgnoreCase(type) && !court.getType().equalsIgnoreCase(type) && !"both".equalsIgnoreCase(court.getType())) {
                        return false;
                    }

                    if (amenities != null && !amenities.isEmpty()) {
                        for (String am : amenities) {
                            if (court.getAmenities() == null || !court.getAmenities().contains(am)) {
                                return false;
                            }
                        }
                    }

                    return true;
                })
                .sorted((a, b) -> {
                    if ("rating".equalsIgnoreCase(sort)) {
                        return Double.compare(b.getRating(), a.getRating());
                    } else if ("price-asc".equalsIgnoreCase(sort)) {
                        return Double.compare(a.getPriceMorning(), b.getPriceMorning());
                    } else if ("price-desc".equalsIgnoreCase(sort)) {
                        return Double.compare(b.getPriceEvening(), a.getPriceEvening());
                    }
                    return 0; // default
                })
                .collect(Collectors.toList());
    }

    public Court getCourtById(long id) {
        return dataService.getCourts().stream()
                .filter(c -> c.getId() == id)
                .findFirst()
                .orElse(null);
    }
}
