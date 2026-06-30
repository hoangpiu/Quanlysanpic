package com.quanlydatsan.pick.service;

import com.quanlydatsan.pick.dto.BookingRequest;
import com.quanlydatsan.pick.model.Booking;
import com.quanlydatsan.pick.model.Court;
import com.quanlydatsan.pick.model.TimeSlot;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class BookingService {

    @Autowired
    private DataService dataService;

    @Autowired
    private CourtService courtService;

    public List<Booking> getUserBookings() {
        return dataService.getUserBookings();
    }

    public Booking createBooking(BookingRequest request) {
        Court court = courtService.getCourtById(request.getCourtId());
        if (court == null || request.getSlots() == null || request.getSlots().isEmpty()) {
            return null;
        }

        double totalPrice = 0;
        List<TimeSlot> allSlots = dataService.getTimeSlots();
        for (String slotTime : request.getSlots()) {
            TimeSlot ts = allSlots.stream().filter(s -> s.getTime().equals(slotTime)).findFirst().orElse(null);
            if (ts != null) {
                totalPrice += "evening".equalsIgnoreCase(ts.getPeriod()) ? court.getPriceEvening() : court.getPriceMorning();
            }
        }

        String bookingId = "SPN-" + (100000 + new Random().nextInt(900000));
        String timeList = String.join(", ", request.getSlots());

        Booking booking = new Booking(bookingId, court.getName(), request.getDate(), timeList, totalPrice, "Đã xác nhận");
        dataService.getUserBookings().add(0, booking);

        return booking;
    }
}
