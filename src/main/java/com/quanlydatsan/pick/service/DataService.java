package com.quanlydatsan.pick.service;

import com.quanlydatsan.pick.model.*;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class DataService {

    private final List<City> cities = new ArrayList<>();
    private final Map<String, List<String>> districtsMap = new HashMap<>();
    private final List<Court> courts = new ArrayList<>();
    private final List<Tournament> tournaments = new ArrayList<>();
    private final List<ShopItem> shopItems = new ArrayList<>();
    private final List<NewsItem> newsItems = new ArrayList<>();
    private final List<TimeSlot> timeSlots = new ArrayList<>();
    private final List<Booking> userBookings = new ArrayList<>();
    private User currentUser = null;

    public DataService() {
        initData();
    }

    private void initData() {
        // Cities
        cities.add(new City("ha-noi", "Thành phố Hà Nội", 124));
        cities.add(new City("ho-chi-minh", "Thành phố Hồ Chí Minh", 156));
        cities.add(new City("bac-ninh", "Tỉnh Bắc Ninh", 28));
        cities.add(new City("da-nang", "Thành phố Đà Nẵng", 42));

        // Districts Map
        districtsMap.put("ha-noi", Arrays.asList(
                "Tất cả Quận/Huyện", "Quận Long Biên", "Quận Cầu Giấy", "Quận Tây Hồ",
                "Quận Thanh Xuân", "Quận Hoàng Mai", "Quận Nam Từ Liêm", "Quận Đống Đa",
                "Quận Hà Đông", "Quận Ba Đình", "Huyện Thanh Trì", "Huyện Gia Lâm"
        ));
        districtsMap.put("ho-chi-minh", Arrays.asList(
                "Tất cả Quận/Huyện", "Thành phố Thủ Đức", "Quận 1", "Quận 7",
                "Quận Bình Thạnh", "Quận Tân Bình", "Quận Phú Nhuận"
        ));
        districtsMap.put("bac-ninh", Arrays.asList(
                "Tất cả Quận/Huyện", "Thành phố Bắc Ninh", "Thị xã Từ Sơn", "Huyện Yên Phong"
        ));
        districtsMap.put("da-nang", Arrays.asList(
                "Tất cả Quận/Huyện", "Quận Hải Châu", "Quận Sơn Trà", "Quận Ngũ Hành Sơn"
        ));

        // Courts Data
        courts.add(new Court(1L, "Pickleball Bồ Đề - 237 Phú Viên", "ha-noi", "Quận Long Biên",
                "237 Phú Viên, Phường Bồ Đề, Quận Long Biên, Thành phố Hà Nội", "079 668 2288",
                4.9, 28, 120000, 220000, 6, "indoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Cho thuê vợt/bóng", "Phòng thay đồ VIP", "Dịch vụ VAR"),
                "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?auto=format&fit=crop&w=800&q=80",
                "Cụm sân Pickleball Bồ Đề đạt tiêu chuẩn thi đấu quốc tế với mặt sân chuyên dụng chống trơn trượt, hệ thống đèn chiếu sáng LED chống chói đỉnh cao."));

        courts.add(new Court(2L, "Cụm 4 sân Pickleball - 57 Xuân Quỳnh", "ha-noi", "Quận Cầu Giấy",
                "57 Xuân Quỳnh, Phường Trung Hoà, Quận Cầu Giấy, Thành phố Hà Nội", "0988 344 621",
                5.0, 45, 150000, 250000, 4, "outdoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Cho thuê vợt/bóng", "Huấn luyện viên"),
                "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
                "Sân chơi cực chill nằm tại trung tâm Cầu Giấy. Mặt sân chuẩn sơn 5 lớp giảm chấn, không khí sôi động."));

        courts.add(new Court(3L, "Sammy Pickleball Park", "ha-noi", "Quận Long Biên",
                "Đường Hồng Tiến kéo dài, Phường Long Biên, Quận Long Biên, Hà Nội", "092 141 6666",
                4.8, 32, 140000, 230000, 8, "both",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Cho thuê vợt/bóng", "Phòng thay đồ VIP", "Dịch vụ VAR"),
                "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
                "Tổ hợp Pickleball Park hiện đại hàng đầu Hà Nội với 8 sân chơi cả trong nhà và ngoài trời. Khu vực Bistro thư giãn sang trọng."));

        courts.add(new Court(4L, "Supreme Pickleball - KĐT Ciputra", "ha-noi", "Quận Tây Hồ",
                "Khu đô thị Ciputra Hà Nội, Đường Võ Chí Công, Phường Phú Thượng, Quận Tây Hồ, Hà Nội", "0868 026 996",
                4.9, 50, 180000, 280000, 6, "outdoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Cho thuê vợt/bóng"),
                "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80",
                "Sân chơi phân khúc cao cấp nằm trong không gian xanh mát của KĐT Ciputra. Thiết bị và mặt sân nhập khẩu 100%."));

        courts.add(new Court(5L, "ACE Pickleball Club - Pullman Hanoi", "ha-noi", "Quận Đống Đa",
                "Khách sạn Pullman Hanoi, 61 Giảng Võ, Phường Cát Linh, Quận Đống Đa, Hà Nội", "0889 799 700",
                5.0, 88, 200000, 320000, 4, "indoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Phòng thay đồ VIP"),
                "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
                "Trải nghiệm Pickleball thượng lưu 5 sao ngay tại trung tâm Hà Nội. Tận hưởng tiện ích sang trọng."));

        courts.add(new Court(101L, "Saigon Pickleball Hub - Thảo Điền", "ho-chi-minh", "Thành phố Thủ Đức",
                "12 Quốc Hương, Phường Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh", "0909 123 456",
                4.9, 64, 160000, 260000, 8, "both",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Cho thuê vợt/bóng", "Dịch vụ VAR"),
                "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80",
                "Sân chơi đẳng cấp quốc tế tại trung tâm Thảo Điền, không gian thoáng mát, cộng đồng người chơi năng động."));

        courts.add(new Court(102L, "Pickleball Club D7 - Phú Mỹ Hưng", "ho-chi-minh", "Quận 7",
                "Đường Nguyễn Văn Linh, Phường Tân Phong, Quận 7, TP. Hồ Chí Minh", "0918 888 999",
                4.8, 42, 150000, 250000, 6, "outdoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Phòng thay đồ VIP"),
                "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80",
                "Cụm sân ngoài trời thoáng đãng tại Phú Mỹ Hưng, hệ thống chiếu sáng tiêu chuẩn USAPA."));

        courts.add(new Court(201L, "Danang Beach Pickleball Arena", "da-nang", "Quận Sơn Trà",
                "Võ Nguyên Giáp, Phường Phước Mỹ, Quận Sơn Trà, Thành phố Đà Nẵng", "0905 777 666",
                5.0, 39, 130000, 210000, 6, "outdoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống", "Cho thuê vợt/bóng"),
                "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=800&q=80",
                "Vị trí đắc địa ven biển Mỹ Khê. Chơi bóng ngắm cảnh biển cực mát lành và thư thái."));

        courts.add(new Court(301L, "Kinh Bắc Pickleball Center", "bac-ninh", "Thành phố Bắc Ninh",
                "Đường Lý Thái Tổ, Phường Ninh Xá, Thành phố Bắc Ninh", "0972 333 444",
                4.8, 22, 110000, 190000, 4, "indoor",
                Arrays.asList("Wifi miễn phí", "Bãi đỗ ô tô", "Căng tin / Đồ uống"),
                "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
                "Sân trong nhà mái che kiên cố, mặt sân mới tinh bám chân tốt, phục vụ anh em Kinh Bắc giao lưu."));

        // Tournaments
        tournaments.add(new Tournament(1L, "Giải Pickleball Vô Địch Hà Nội Mở Rộng 2026", "Đang mở đăng ký",
                "15/07/2026 - 18/07/2026", "Cụm sân Sammy Pickleball Park, Long Biên", "500.000.000 VNĐ",
                "Đôi Nam, Đôi Nữ, Đôi Nam Nữ (Trình 3.0 & 4.5)",
                "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
                "Giải đấu quy tụ hơn 300 VĐV hàng đầu cả nước. Áp dụng công nghệ VAR phân tích trận đấu hiện đại."));

        tournaments.add(new Tournament(2L, "Vietnam Pickleball Summer Cup 2026", "Sắp diễn ra",
                "05/08/2026 - 08/08/2026", "Saigon Pickleball Hub, TP. Thủ Đức", "300.000.000 VNĐ",
                "Đơn Nam, Đơn Nữ, Đôi Lứa Tuổi 35+",
                "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?auto=format&fit=crop&w=800&q=80",
                "Giải đấu mùa hè cuồng nhiệt tại TP.HCM dành cho cả tay vợt chuyên nghiệp và phong trào."));

        // Shop Items
        shopItems.add(new ShopItem(1L, "Vợt Pickleball Joola Perseus 16mm Pro", "Vợt thi đấu", 4850000, 5500000, 5.0, "assets/shop-joola.png", "HOT SALE"));
        shopItems.add(new ShopItem(2L, "Vợt Pickleball Franklin Signature Carbon", "Vợt cao cấp", 2950000, 3400000, 4.9, "assets/shop-franklin-paddle.png", "BÁN CHẠY"));
        shopItems.add(new ShopItem(3L, "Hộp 12 Quả Bóng Pickleball Franklin X-40 (Ngoài trời)", "Phụ kiện bóng", 850000, 950000, 4.9, "assets/shop-ball.png", "CHÍNH HÃNG"));
        shopItems.add(new ShopItem(4L, "Túi Đựng Vợt & Dụng Cụ Pickleball Pro Tour", "Bao vợt / Túi", 1450000, 1800000, 4.8, "assets/shop-bag.png", "MỚI"));

        // News Items
        newsItems.add(new NewsItem(1L, "Quy tắc tính điểm cơ bản trong Pickleball cho người mới bắt đầu", "Kiến thức cho người mới", "24/06/2026",
                "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
                "Tìm hiểu luật giao bóng, khu vực Non-Volley Zone (Kitchen) và cách đếm điểm 3 số chuẩn quốc tế trong môn thể thao Pickleball."));
        newsItems.add(new NewsItem(2L, "Bí quyết chọn vợt Pickleball phù hợp với lực tay và lối chơi", "Chọn dụng cụ", "20/06/2026",
                "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80",
                "Phân tích sự khác biệt giữa vợt lõi Polymer, lõi Nomex, mặt Carbon Graphite và độ dày vợt tối ưu cho cú dink hay dứt điểm thần tốc."));
        newsItems.add(new NewsItem(3L, "Giải đấu Hanoi Pickleball Open 2026 - Quy tụ các tay vợt hàng đầu", "Tin tức giải đấu", "18/06/2026",
                "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
                "Thông tin chính thức về giải đấu lớn nhất mùa hè với tổng giá trị giải thưởng lên tới 500 triệu đồng thu hút 300 VĐV."));
        newsItems.add(new NewsItem(4L, "Cách thực hiện kỹ thuật Dink thần chưởng khống chế đối thủ", "Kỹ thuật nâng cao", "15/06/2026",
                "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?auto=format&fit=crop&w=800&q=80",
                "Kỹ thuật đẩy bóng nhẹ nhàng rơi sát mép lưới Kitchen giúp bạn kiểm soát thế trận và bắt đối thủ phạm lỗi gián tiếp."));
        newsItems.add(new NewsItem(5L, "Top 5 sân Pickleball mái che đẹp và hiện đại nhất Hà Nội", "Review sân tập", "10/06/2026",
                "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
                "Đánh giá chi tiết các cụm sân có hệ thống đèn LED đạt chuẩn, mặt sân giảm chấn và căng tin phục vụ chu đáo."));
        newsItems.add(new NewsItem(6L, "Trải nghiệm dịch vụ quay video VAR phân tích trận đấu tại Sân Nhanh", "Công nghệ thể thao", "05/06/2026",
                "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=800&q=80",
                "Ứng dụng công nghệ camera góc rộng AI giúp người chơi lưu giữ những khoảnh khắc tuyệt đẹp và tranh chấp bóng công bằng."));

        // Time Slots
        timeSlots.add(new TimeSlot("06:00 - 07:00", "morning"));
        timeSlots.add(new TimeSlot("07:00 - 08:00", "morning"));
        timeSlots.add(new TimeSlot("08:00 - 09:00", "morning"));
        timeSlots.add(new TimeSlot("09:00 - 10:00", "morning"));
        timeSlots.add(new TimeSlot("10:00 - 11:00", "morning"));
        timeSlots.add(new TimeSlot("11:00 - 12:00", "morning"));
        timeSlots.add(new TimeSlot("12:00 - 13:00", "afternoon"));
        timeSlots.add(new TimeSlot("13:00 - 14:00", "afternoon"));
        timeSlots.add(new TimeSlot("14:00 - 15:00", "afternoon"));
        timeSlots.add(new TimeSlot("15:00 - 16:00", "afternoon"));
        timeSlots.add(new TimeSlot("16:00 - 17:00", "afternoon"));
        timeSlots.add(new TimeSlot("17:00 - 18:00", "evening"));
        timeSlots.add(new TimeSlot("18:00 - 19:00", "evening"));
        timeSlots.add(new TimeSlot("19:00 - 20:00", "evening"));
        timeSlots.add(new TimeSlot("20:00 - 21:00", "evening"));
        timeSlots.add(new TimeSlot("21:00 - 22:00", "evening"));

        // Initial Booking History
        userBookings.add(new Booking("SPN-882194", "Pickleball Bồ Đề - 237 Phú Viên", "Hôm nay", "18:00 - 19:00, 19:00 - 20:00", 440000, "Đã xác nhận"));
    }

    public List<City> getCities() { return cities; }
    public Map<String, List<String>> getDistrictsMap() { return districtsMap; }
    public List<Court> getCourts() { return courts; }
    public List<Tournament> getTournaments() { return tournaments; }
    public List<ShopItem> getShopItems() { return shopItems; }
    public List<NewsItem> getNewsItems() { return newsItems; }
    public List<TimeSlot> getTimeSlots() { return timeSlots; }
    public List<Booking> getUserBookings() { return userBookings; }

    public User getCurrentUser() { return currentUser; }
    public void setCurrentUser(User user) { this.currentUser = user; }
}
