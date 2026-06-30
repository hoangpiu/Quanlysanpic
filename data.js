// Complete Data Store for Sân Pickleball Nhanh

const CITIES = [
  { id: 'ha-noi', name: 'Thành phố Hà Nội', count: 124 },
  { id: 'ho-chi-minh', name: 'Thành phố Hồ Chí Minh', count: 156 },
  { id: 'bac-ninh', name: 'Tỉnh Bắc Ninh', count: 28 },
  { id: 'da-nang', name: 'Thành phố Đà Nẵng', count: 42 }
];

const DISTRICTS_MAP = {
  'ha-noi': [
    'Tất cả Quận/Huyện', 'Quận Long Biên', 'Quận Cầu Giấy', 'Quận Tây Hồ', 
    'Quận Thanh Xuân', 'Quận Hoàng Mai', 'Quận Nam Từ Liêm', 'Quận Đống Đa', 
    'Quận Hà Đông', 'Quận Ba Đình', 'Huyện Thanh Trì', 'Huyện Gia Lâm'
  ],
  'ho-chi-minh': [
    'Tất cả Quận/Huyện', 'Thành phố Thủ Đức', 'Quận 1', 'Quận 7', 
    'Quận Bình Thạnh', 'Quận Tân Bình', 'Quận Phú Nhuận'
  ],
  'bac-ninh': [
    'Tất cả Quận/Huyện', 'Thành phố Bắc Ninh', 'Thị xã Từ Sơn', 'Huyện Yên Phong'
  ],
  'da-nang': [
    'Tất cả Quận/Huyện', 'Quận Hải Châu', 'Quận Sơn Trà', 'Quận Ngũ Hành Sơn'
  ]
};

const COURTS_DATA = [
  // --- HÀ NỘI ---
  {
    id: 1,
    name: 'Pickleball Bồ Đề - 237 Phú Viên',
    city: 'ha-noi',
    district: 'Quận Long Biên',
    address: '237 Phú Viên, Phường Bồ Đề, Quận Long Biên, Thành phố Hà Nội',
    phone: '079 668 2288',
    rating: 4.9,
    reviewsCount: 28,
    priceMorning: 120000,
    priceEvening: 220000,
    courtCount: 6,
    type: 'indoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Cho thuê vợt/bóng', 'Phòng thay đồ VIP', 'Dịch vụ VAR'],
    image: 'https://images.unsplash.com/photo-1542144582-1ba00456b5e3?auto=format&fit=crop&w=800&q=80',
    description: 'Cụm sân Pickleball Bồ Đề đạt tiêu chuẩn thi đấu quốc tế với mặt sân chuyên dụng chống trơn trượt, hệ thống đèn chiếu sáng LED chống chói đỉnh cao.'
  },
  {
    id: 2,
    name: 'Cụm 4 sân Pickleball - 57 Xuân Quỳnh',
    city: 'ha-noi',
    district: 'Quận Cầu Giấy',
    address: '57 Xuân Quỳnh, Phường Trung Hoà, Quận Cầu Giấy, Thành phố Hà Nội',
    phone: '0988 344 621',
    rating: 5.0,
    reviewsCount: 45,
    priceMorning: 150000,
    priceEvening: 250000,
    courtCount: 4,
    type: 'outdoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Cho thuê vợt/bóng', 'Huấn luyện viên'],
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
    description: 'Sân chơi cực chill nằm tại trung tâm Cầu Giấy. Mặt sân chuẩn sơn 5 lớp giảm chấn, không khí sôi động.'
  },
  {
    id: 3,
    name: 'Sammy Pickleball Park',
    city: 'ha-noi',
    district: 'Quận Long Biên',
    address: 'Đường Hồng Tiến kéo dài, Phường Long Biên, Quận Long Biên, Hà Nội',
    phone: '092 141 6666',
    rating: 4.8,
    reviewsCount: 32,
    priceMorning: 140000,
    priceEvening: 230000,
    courtCount: 8,
    type: 'both',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Cho thuê vợt/bóng', 'Phòng thay đồ VIP', 'Dịch vụ VAR'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    description: 'Tổ hợp Pickleball Park hiện đại hàng đầu Hà Nội với 8 sân chơi cả trong nhà và ngoài trời. Khu vực Bistro thư giãn sang trọng.'
  },
  {
    id: 4,
    name: 'Supreme Pickleball - KĐT Ciputra',
    city: 'ha-noi',
    district: 'Quận Tây Hồ',
    address: 'Khu đô thị Ciputra Hà Nội, Đường Võ Chí Công, Phường Phú Thượng, Quận Tây Hồ, Hà Nội',
    phone: '0868 026 996',
    rating: 4.9,
    reviewsCount: 50,
    priceMorning: 180000,
    priceEvening: 280000,
    courtCount: 6,
    type: 'outdoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Cho thuê vợt/bóng'],
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80',
    description: 'Sân chơi phân khúc cao cấp nằm trong không gian xanh mát của KĐT Ciputra. Thiết bị và mặt sân nhập khẩu 100%.'
  },
  {
    id: 5,
    name: 'ACE Pickleball Club - Pullman Hanoi',
    city: 'ha-noi',
    district: 'Quận Đống Đa',
    address: 'Khách sạn Pullman Hanoi, 61 Giảng Võ, Phường Cát Linh, Quận Đống Đa, Hà Nội',
    phone: '0889 799 700',
    rating: 5.0,
    reviewsCount: 88,
    priceMorning: 200000,
    priceEvening: 320000,
    courtCount: 4,
    type: 'indoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Phòng thay đồ VIP'],
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80',
    description: 'Trải nghiệm Pickleball thượng lưu 5 sao ngay tại trung tâm Hà Nội. Tận hưởng tiện ích sang trọng.'
  },

  // --- HỒ CHÍ MINH ---
  {
    id: 101,
    name: 'Saigon Pickleball Hub - Thảo Điền',
    city: 'ho-chi-minh',
    district: 'Thành phố Thủ Đức',
    address: '12 Quốc Hương, Phường Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh',
    phone: '0909 123 456',
    rating: 4.9,
    reviewsCount: 64,
    priceMorning: 160000,
    priceEvening: 260000,
    courtCount: 8,
    type: 'both',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Cho thuê vợt/bóng', 'Dịch vụ VAR'],
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80',
    description: 'Sân chơi đẳng cấp quốc tế tại trung tâm Thảo Điền, không gian thoáng mát, cộng đồng người chơi năng động.'
  },
  {
    id: 102,
    name: 'Pickleball Club D7 - Phú Mỹ Hưng',
    city: 'ho-chi-minh',
    district: 'Quận 7',
    address: 'Đường Nguyễn Văn Linh, Phường Tân Phong, Quận 7, TP. Hồ Chí Minh',
    phone: '0918 888 999',
    rating: 4.8,
    reviewsCount: 42,
    priceMorning: 150000,
    priceEvening: 250000,
    courtCount: 6,
    type: 'outdoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Phòng thay đồ VIP'],
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    description: 'Cụm sân ngoài trời thoáng đãng tại Phú Mỹ Hưng, hệ thống chiếu sáng tiêu chuẩn USAPA.'
  },

  // --- ĐÀ NẴNG ---
  {
    id: 201,
    name: 'Danang Beach Pickleball Arena',
    city: 'da-nang',
    district: 'Quận Sơn Trà',
    address: 'Võ Nguyên Giáp, Phường Phước Mỹ, Quận Sơn Trà, Thành phố Đà Nẵng',
    phone: '0905 777 666',
    rating: 5.0,
    reviewsCount: 39,
    priceMorning: 130000,
    priceEvening: 210000,
    courtCount: 6,
    type: 'outdoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống', 'Cho thuê vợt/bóng'],
    image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=800&q=80',
    description: 'Vị trí đắc địa ven biển Mỹ Khê. Chơi bóng ngắm cảnh biển cực mát lành và thư thái.'
  },

  // --- BẮC NINH ---
  {
    id: 301,
    name: 'Kinh Bắc Pickleball Center',
    city: 'bac-ninh',
    district: 'Thành phố Bắc Ninh',
    address: 'Đường Lý Thái Tổ, Phường Ninh Xá, Thành phố Bắc Ninh',
    phone: '0972 333 444',
    rating: 4.8,
    reviewsCount: 22,
    priceMorning: 110000,
    priceEvening: 190000,
    courtCount: 4,
    type: 'indoor',
    amenities: ['Wifi miễn phí', 'Bãi đỗ ô tô', 'Căng tin / Đồ uống'],
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    description: 'Sân trong nhà mái che kiên cố, mặt sân mới tinh bám chân tốt, phục vụ anh em Kinh Bắc giao lưu.'
  }
];

const TOURNAMENTS_DATA = [
  {
    id: 1,
    title: 'Giải Pickleball Vô Địch Hà Nội Mở Rộng 2026',
    status: 'Đang mở đăng ký',
    date: '15/07/2026 - 18/07/2026',
    location: 'Cụm sân Sammy Pickleball Park, Long Biên',
    prize: '500.000.000 VNĐ',
    categories: 'Đôi Nam, Đôi Nữ, Đôi Nam Nữ (Trình 3.0 & 4.5)',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    description: 'Giải đấu quy tụ hơn 300 VĐV hàng đầu cả nước. Áp dụng công nghệ VAR phân tích trận đấu hiện đại.'
  },
  {
    id: 2,
    title: 'Vietnam Pickleball Summer Cup 2026',
    status: 'Sắp diễn ra',
    date: '05/08/2026 - 08/08/2026',
    location: 'Saigon Pickleball Hub, TP. Thủ Đức',
    prize: '300.000.000 VNĐ',
    categories: 'Đơn Nam, Đơn Nữ, Đôi Lứa Tuổi 35+',
    image: 'https://images.unsplash.com/photo-1542144582-1ba00456b5e3?auto=format&fit=crop&w=800&q=80',
    description: 'Giải đấu mùa hè cuồng nhiệt tại TP.HCM dành cho cả tay vợt chuyên nghiệp và phong trào.'
  }
];

const SHOP_ITEMS = [
  {
    id: 1,
    name: 'Vợt Pickleball Joola Perseus 16mm Pro',
    category: 'Vợt thi đấu',
    price: 4850000,
    originalPrice: 5500000,
    rating: 5.0,
    image: 'assets/shop-joola.png',
    badge: 'HOT SALE'
  },
  {
    id: 2,
    name: 'Vợt Pickleball Franklin Signature Carbon',
    category: 'Vợt cao cấp',
    price: 2950000,
    originalPrice: 3400000,
    rating: 4.9,
    image: 'assets/shop-franklin-paddle.png',
    badge: 'BÁN CHẠY'
  },
  {
    id: 3,
    name: 'Hộp 12 Quả Bóng Pickleball Franklin X-40 (Ngoài trời)',
    category: 'Phụ kiện bóng',
    price: 850000,
    originalPrice: 950000,
    rating: 4.9,
    image: 'assets/shop-ball.png',
    badge: 'CHÍNH HÃNG'
  },
  {
    id: 4,
    name: 'Túi Đựng Vợt & Dụng Cụ Pickleball Pro Tour',
    category: 'Bao vợt / Túi',
    price: 1450000,
    originalPrice: 1800000,
    rating: 4.8,
    image: 'assets/shop-bag.png',
    badge: 'MỚI'
  }
];

const TIME_SLOTS = [
  { time: '06:00 - 07:00', period: 'morning' },
  { time: '07:00 - 08:00', period: 'morning' },
  { time: '08:00 - 09:00', period: 'morning' },
  { time: '09:00 - 10:00', period: 'morning' },
  { time: '10:00 - 11:00', period: 'morning' },
  { time: '11:00 - 12:00', period: 'morning' },
  { time: '12:00 - 13:00', period: 'afternoon' },
  { time: '13:00 - 14:00', period: 'afternoon' },
  { time: '14:00 - 15:00', period: 'afternoon' },
  { time: '15:00 - 16:00', period: 'afternoon' },
  { time: '16:00 - 17:00', period: 'afternoon' },
  { time: '17:00 - 18:00', period: 'evening' },
  { time: '18:00 - 19:00', period: 'evening' },
  { time: '19:00 - 20:00', period: 'evening' },
  { time: '20:00 - 21:00', period: 'evening' },
  { time: '21:00 - 22:00', period: 'evening' }
];

const NEWS_DATA = [
  {
    id: 1,
    title: 'Quy tắc tính điểm cơ bản trong Pickleball cho người mới bắt đầu',
    category: 'Kiến thức cho người mới',
    date: '24/06/2026',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
    summary: 'Tìm hiểu luật giao bóng, khu vực Non-Volley Zone (Kitchen) và cách đếm điểm 3 số chuẩn quốc tế trong môn thể thao Pickleball.'
  },
  {
    id: 2,
    title: 'Bí quyết chọn vợt Pickleball phù hợp với lực tay và lối chơi',
    category: 'Chọn dụng cụ',
    date: '20/06/2026',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80',
    summary: 'Phân tích sự khác biệt giữa vợt lõi Polymer, lõi Nomex, mặt Carbon Graphite và độ dày vợt tối ưu cho cú dink hay dứt điểm thần tốc.'
  },
  {
    id: 3,
    title: 'Giải đấu Hanoi Pickleball Open 2026 - Quy tụ các tay vợt hàng đầu',
    category: 'Tin tức giải đấu',
    date: '18/06/2026',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    summary: 'Thông tin chính thức về giải đấu lớn nhất mùa hè với tổng giá trị giải thưởng lên tới 500 triệu đồng thu hút 300 VĐV.'
  },
  {
    id: 4,
    title: 'Cách thực hiện kỹ thuật Dink thần chưởng khống chế đối thủ',
    category: 'Kỹ thuật nâng cao',
    date: '15/06/2026',
    image: 'https://images.unsplash.com/photo-1542144582-1ba00456b5e3?auto=format&fit=crop&w=800&q=80',
    summary: 'Kỹ thuật đẩy bóng nhẹ nhàng rơi sát mép lưới Kitchen giúp bạn kiểm soát thế trận và bắt đối thủ phạm lỗi gián tiếp.'
  },
  {
    id: 5,
    title: 'Top 5 sân Pickleball mái che đẹp và hiện đại nhất Hà Nội',
    category: 'Review sân tập',
    date: '10/06/2026',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80',
    summary: 'Đánh giá chi tiết các cụm sân có hệ thống đèn LED đạt chuẩn, mặt sân giảm chấn và căng tin phục vụ chu đáo.'
  },
  {
    id: 6,
    title: 'Trải nghiệm dịch vụ quay video VAR phân tích trận đấu tại Sân Nhanh',
    category: 'Công nghệ thể thao',
    date: '05/06/2026',
    image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=800&q=80',
    summary: 'Ứng dụng công nghệ camera góc rộng AI giúp người chơi lưu giữ những khoảnh khắc tuyệt đẹp và tranh chấp bóng công bằng.'
  }
];
