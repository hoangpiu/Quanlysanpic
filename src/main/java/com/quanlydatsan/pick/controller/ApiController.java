package com.quanlydatsan.pick.controller;

import com.quanlydatsan.pick.dto.AuthRequest;
import com.quanlydatsan.pick.dto.BookingRequest;
import com.quanlydatsan.pick.model.*;
import com.quanlydatsan.pick.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {

    @Autowired
    private DataService dataService;

    @Autowired
    private CourtService courtService;

    @Autowired
    private BookingService bookingService;

    @Autowired
    private AuthService authService;

    @GetMapping("/cities")
    public List<City> getCities() {
        return dataService.getCities();
    }

    @GetMapping("/districts")
    public List<String> getDistricts(@RequestParam(value = "cityId", defaultValue = "ha-noi") String cityId) {
        return dataService.getDistrictsMap().getOrDefault(cityId, Collections.singletonList("Tất cả Quận/Huyện"));
    }

    @GetMapping("/courts")
    public List<Court> getCourts(
            @RequestParam(value = "city", required = false) String city,
            @RequestParam(value = "district", required = false) String district,
            @RequestParam(value = "type", required = false) String type,
            @RequestParam(value = "search", required = false) String search,
            @RequestParam(value = "amenities", required = false) List<String> amenities,
            @RequestParam(value = "sort", required = false) String sort) {
        return courtService.searchCourts(city, district, type, search, amenities, sort);
    }

    @GetMapping("/courts/{id}")
    public ResponseEntity<Court> getCourtById(@PathVariable("id") long id) {
        Court court = courtService.getCourtById(id);
        if (court == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(court);
    }

    @GetMapping("/tournaments")
    public List<Tournament> getTournaments() {
        return dataService.getTournaments();
    }

    @GetMapping("/shop")
    public List<ShopItem> getShopItems() {
        return dataService.getShopItems();
    }

    @GetMapping("/news")
    public List<NewsItem> getNews() {
        return dataService.getNewsItems();
    }

    @GetMapping("/time-slots")
    public List<TimeSlot> getTimeSlots() {
        return dataService.getTimeSlots();
    }

    @GetMapping("/bookings")
    public List<Booking> getBookings() {
        return bookingService.getUserBookings();
    }

    @PostMapping("/bookings")
    public ResponseEntity<?> createBooking(@RequestBody BookingRequest request) {
        Booking booking = bookingService.createBooking(request);
        if (booking == null) {
            return ResponseEntity.badRequest().body(Collections.singletonMap("message", "Dữ liệu không hợp lệ"));
        }
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/auth/me")
    public ResponseEntity<?> getCurrentUser() {
        User user = authService.getCurrentUser();
        if (user == null) {
            return ResponseEntity.ok(Collections.singletonMap("authenticated", false));
        }
        Map<String, Object> resp = new HashMap<>();
        resp.put("authenticated", true);
        resp.put("user", user);
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/auth")
    public ResponseEntity<?> authenticate(@RequestBody AuthRequest request) {
        User user = authService.authenticate(request);
        return ResponseEntity.ok(Collections.singletonMap("user", user));
    }

    @PostMapping("/auth/logout")
    public ResponseEntity<?> logout() {
        authService.logout();
        return ResponseEntity.ok(Collections.singletonMap("success", true));
    }
}
