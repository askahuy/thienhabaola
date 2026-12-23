/**
 * ============================================================================
 * THIÊN HÀ BAO LA — NGUỒN DỮ LIỆU TẬP TRUNG (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Bạn có thể chỉnh sửa trực tiếp chữ, số liệu thống kê, đường dẫn mạng xã hội,
 * danh sách Show (tối đa/mặc định 5 hành tinh 3D) và sản phẩm Merchandise tại đây.
 * Mọi thay đổi sẽ tự động đồng bộ trên Trang chủ (index.html), Merchandise
 * (merchandise.html) và Vũ trụ 3D (universe.html).
 */
window.THBL_DATA = {
  // 1. THÔNG TIN THƯƠNG HIỆU & LIÊN HỆ
  brand: {
    name: 'THIÊN HÀ BAO LA',
    heroTitle: 'THIÊN HÀ BAO LA',
    heroSubtitle: 'KHÔNG GIAN BIỂU DIỄN 360°',
    utilityTagline: 'Thiên Hà Bao La — The First 360° Interactive Show in Vietnam',
    hotline: '02466874816',
    hotlineDisplay: '02466874816',
    email: 'ptkd.thienhabaola@gmail.com',
    companyName: 'CÔNG TY TNHH GIẢI TRÍ SỐ THIÊN HÀ BAO LA',
    address: 'Hà Nội, Việt Nam (Đang cập nhật địa chỉ chi tiết)',
    copyright: '© 2026 CÔNG TY TNHH GIẢI TRÍ SỐ THIÊN HÀ BAO LA. All rights reserved.',
    // Đường dẫn nền tảng bán vé chính thức (1Zone)
    ticketPlatformUrl: 'https://1zone.vn/',
    // Tùy chọn: dán URL Google Apps Script / Webhook để lưu dữ liệu Form Liên hệ vào Google Sheets
    contactWebhookUrl: ''
  },

  // 2. LIÊN KẾT MẠNG XÃ HỘI (Thay link thật của công ty vào đây)
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
    zalo: 'https://zalo.me/02466874816',
    tiktok: 'https://www.tiktok.com/'
  },

  // 3. DOMI TRÊN HERO BANNER (Màn hình đầu tiên)
  domiHero: {
    ctaLabel: 'CHẠM VÀO TÔI',
    quotes: [
      'Domi đưa bạn du hành thiên hà nhé!',
      'Theo chân Domi, khám phá những hành tinh cảm xúc!',
      'Xin chào, nhà du hành! Đi cùng Domi nào!'
    ]
  },

  // 4. PROFILE GIỚI THIỆU DOMI TRONG VŨ TRỤ 3D (Slide 8)
  domiProfile: {
    eyebrow: 'ĐẠI SỨ DU HÀNH // DOMI',
    heading: 'Giới thiệu về Domi',
    bullets: [
      'Domi zai phố - 1 tuổi',
      'HKTT: THBL',
      'Nhóm máu: phiêu lưu',
      'Tính cách: Tò mò, giàu cảm xúc, mê âm nhạc & thích kết nối các nhà du hành'
    ]
  },

  // 5. DANH SÁCH 5 SHOW TƯƠNG ỨNG 5 HÀNH TINH 3D
  //    (Hiện tại: 3 show đang mở bán 'on_sale' + 2 hành tinh sắp công bố 'coming_soon')
  shows: [
    {
      id: 'show-01',
      planetIndex: 0,
      planetCode: 'HÀNH TINH 01 // JUPITER',
      shortName: '01 / Chạm Sao',
      title: 'CHẠM SAO — Đêm Nhạc Tương Tác 360°',
      status: 'on_sale',
      statusLabel: 'Đang mở bán',
      artists: 'Nghệ sĩ khách mời đặc biệt (Công bố sớm)',
      datetime: '20:00 • Thứ Bảy, 15/02/2027',
      venue: 'Không gian Vòm DOME 360°',
      priceFrom: '650.000 VNĐ',
      poster: 'assets/kv-dome-stage.webp',
      ticketUrl: 'https://1zone.vn/',
      excerpt: 'Hành trình âm nhạc mở màn trong vòm cầu LED 360°, nơi khán giả đồng kiến tạo ánh sáng và gửi thông điệp trực tiếp lên bầu trời sao.',
      media: [
        {
          type: 'reel',
          label: 'Trailer Sân Khấu Vòm 360°',
          thumb: 'assets/kv-dome-stage.webp',
          frames: [
            'assets/kv-dome-stage.webp',
            'assets/dome-led-wide.webp',
            'assets/dome-immersive-crowd.webp',
            'assets/concert-crowd-bg.webp'
          ],
          caption: 'Teaser không gian biểu diễn vòm cầu LED 360° — Chạm Sao'
        },
        {
          type: 'image',
          label: 'Key Visual Chạm Sao',
          src: 'assets/kv-dome-stage.webp',
          thumb: 'assets/kv-dome-stage.webp',
          caption: 'Key Visual chính thức của đêm nhạc tương tác Chạm Sao'
        },
        {
          type: 'image',
          label: 'Trần LED Vòm 360°',
          src: 'assets/dome-led-wide.webp',
          thumb: 'assets/dome-led-wide.webp',
          caption: 'Hệ thống trình chiếu vòm cầu 360° bao trọn tầm nhìn khán giả'
        },
        {
          type: 'image',
          label: 'Không Khí Khán Đài',
          src: 'assets/dome-immersive-crowd.webp',
          thumb: 'assets/dome-immersive-crowd.webp',
          caption: 'Trải nghiệm âm thanh & ánh sáng đa giác quan cùng cộng đồng'
        }
      ]
    },
    {
      id: 'show-02',
      planetIndex: 1,
      planetCode: 'HÀNH TINH 02 // NEPTUNE',
      shortName: '02 / Tinh Vân',
      title: 'TINH VÂN THANH XUÂN — Live Acoustic & Visual Art',
      status: 'on_sale',
      statusLabel: 'Đang mở bán',
      artists: 'Live Band & Giọng Ca Ballad Độc Bản',
      datetime: '20:00 • Thứ Bảy, 22/03/2027',
      venue: 'Không gian Vòm DOME 360°',
      priceFrom: '750.000 VNĐ',
      poster: 'assets/dome-immersive-crowd.webp',
      ticketUrl: 'https://1zone.vn/',
      excerpt: 'Đêm nhạc Acoustic & Ballad lắng đọng giữa dải tinh vân lam ngọc chuyển động theo từng nhịp thở của ca khúc.',
      media: [
        {
          type: 'reel',
          label: 'Visual Art Tinh Vân',
          thumb: 'assets/dome-immersive-crowd.webp',
          frames: [
            'assets/dome-immersive-crowd.webp',
            'assets/dome-interior.webp',
            'assets/kv-dome-stage.webp'
          ],
          caption: 'Hiệu ứng tinh vân lam ngọc chuyển động thời gian thực trong vòm'
        },
        {
          type: 'image',
          label: 'Không Gian Thưởng Thức',
          src: 'assets/dome-interior.webp',
          thumb: 'assets/dome-interior.webp',
          caption: 'Bố trí ghế ngồi gần gũi xóa bỏ khoảng cách nghệ sĩ & khán giả'
        },
        {
          type: 'image',
          label: 'Kiến Trúc Ánh Sáng',
          src: 'assets/dome-led-wide.webp',
          thumb: 'assets/dome-led-wide.webp',
          caption: 'Sân khấu vòm cầu kết hợp ánh sáng nghệ thuật'
        }
      ]
    },
    {
      id: 'show-03',
      planetIndex: 2,
      planetCode: 'HÀNH TINH 03 // SUN',
      shortName: '03 / Nhật Thực',
      title: 'NHẬT THỰC ĐỘC BẢN — Immersive Symphony & EDM',
      status: 'on_sale',
      statusLabel: 'Đang mở bán',
      artists: 'DJ / Producer & Dàn Nhạc Giao Hưởng Điện Tử',
      datetime: '19:30 • Thứ Bảy, 19/04/2027',
      venue: 'Không gian Vòm DOME 360°',
      priceFrom: '850.000 VNĐ',
      poster: 'assets/concert-crowd-bg.webp',
      ticketUrl: 'https://1zone.vn/',
      excerpt: 'Bùng nổ năng lượng với sự giao thoa giữa giao hưởng hiện đại, EDM và đại tiệc ánh sáng 360° ngay tại tâm điểm vũ trụ.',
      media: [
        {
          type: 'reel',
          label: 'Aftermovie Concept Nhật Thực',
          thumb: 'assets/concert-crowd-bg.webp',
          frames: [
            'assets/concert-crowd-bg.webp',
            'assets/dome-exterior.webp',
            'assets/dome-led-wide.webp',
            'assets/kv-dome-stage.webp'
          ],
          caption: 'Không khí bùng nổ của chuỗi đêm nhạc điện tử 360°'
        },
        {
          type: 'image',
          label: 'Đại Tiệc Ánh Sáng',
          src: 'assets/concert-crowd-bg.webp',
          thumb: 'assets/concert-crowd-bg.webp',
          caption: 'Hiệu ứng ánh sáng đồng bộ theo nhịp điệu âm nhạc thời gian thực'
        },
        {
          type: 'image',
          label: 'Toàn Cảnh Vòm Ngoài Trời',
          src: 'assets/dome-exterior.webp',
          thumb: 'assets/dome-exterior.webp',
          caption: 'Không gian đón khách & check-in trước giờ mở màn'
        }
      ]
    },
    {
      id: 'show-04',
      planetIndex: 3,
      planetCode: 'HÀNH TINH 04 // MARS',
      shortName: '04 / Sắp Mở Bán',
      title: 'HÀNH TINH BÍ ẨN 04 — Sắp Công Bố',
      status: 'coming_soon',
      statusLabel: 'Sắp mở bán',
      artists: 'Đang cập nhật Line-up',
      datetime: 'Dự kiến Quý II / 2027',
      venue: 'Không gian Vòm DOME 360°',
      priceFrom: 'Đang cập nhật',
      poster: 'assets/dome-concept-art.webp',
      ticketUrl: '',
      excerpt: 'Chương trình tiếp theo đang được đội ngũ sáng tạo Thiên Hà Bao La chuẩn bị. Theo dõi fanpage để nhận thông báo mở bán sớm nhất.',
      media: [
        {
          type: 'image',
          label: 'Concept Art Hành Tinh 04',
          src: 'assets/dome-concept-art.webp',
          thumb: 'assets/dome-concept-art.webp',
          caption: 'Phác thảo không gian nghệ thuật cho show diễn sắp ra mắt'
        },
        {
          type: 'image',
          label: 'Khung Vòm Tương Tác',
          src: 'assets/dome-wireframe-orbit.webp',
          thumb: 'assets/dome-wireframe-orbit.webp',
          caption: 'Cấu trúc không gian 360° linh hoạt theo từng chủ đề'
        }
      ]
    },
    {
      id: 'show-05',
      planetIndex: 4,
      planetCode: 'HÀNH TINH 05 // SATURN',
      shortName: '05 / Sắp Mở Bán',
      title: 'HÀNH TINH BÍ ẨN 05 — Sắp Công Bố',
      status: 'coming_soon',
      statusLabel: 'Sắp mở bán',
      artists: 'Đang cập nhật Line-up',
      datetime: 'Dự kiến Quý III / 2027',
      venue: 'Không gian Vòm DOME 360°',
      priceFrom: 'Đang cập nhật',
      poster: 'assets/dome-sphere-ext.webp',
      ticketUrl: '',
      excerpt: 'Một hành tinh âm nhạc mới với trải nghiệm đồng sáng tạo cùng nghệ sĩ sẽ sớm hạ cánh tại Thiên Hà Bao La.',
      media: [
        {
          type: 'image',
          label: 'Kiến Trúc Vòm Cầu',
          src: 'assets/dome-sphere-ext.webp',
          thumb: 'assets/dome-sphere-ext.webp',
          caption: 'Không gian vòm cầu biểu diễn 360° — điểm hẹn của những hành tinh mới'
        },
        {
          type: 'image',
          label: 'Hậu Trường & Sân Khấu',
          src: 'assets/mic-portal.webp',
          thumb: 'assets/mic-portal.webp',
          caption: 'Chuẩn bị trải nghiệm âm thanh chuẩn nhà hát cho mùa diễn tiếp theo'
        }
      ]
    }
  ],

  // 6. DANH SÁCH MERCHANDISE (Slide 5 — Trang merchandise.html)
  merchandise: [
    {
      id: 'merch-tshirt',
      name: 'ÁO THUN THIÊN HÀ EDITION',
      price: '369.000 vnd',
      material: 'Chất vải: Cotton 2 chiều định lượng 250gsm thoáng mát',
      size: 'Size: M - L - XL - 2XL',
      mainImage: 'assets/domi.webp',
      detailImages: ['assets/merch-card.webp', 'assets/holo-loyalty.webp'],
      facebookUrl: 'https://www.facebook.com/'
    },
    {
      id: 'merch-bandana',
      name: 'KHĂN BANDANA VŨ TRỤ',
      price: '159.000 vnd',
      material: 'Chất vải: Lụa satin cao cấp in chuyển nhiệt sắc nét',
      size: 'Size: 70 × 70 cm',
      mainImage: 'assets/merch-scarf.webp',
      detailImages: ['assets/nebula-violet.webp', 'assets/merch-card.webp'],
      facebookUrl: 'https://www.facebook.com/'
    },
    {
      id: 'merch-lightstick',
      name: 'LIGHTSTICK DOME 360°',
      price: '389.000 vnd',
      material: 'Chất liệu: ABS quang học đồng bộ ánh sáng cảm biến theo nhạc',
      size: 'Kích thước: 24 × 9.5 cm',
      mainImage: 'assets/merch-lightstick.webp',
      detailImages: ['assets/orb-mic.webp', 'assets/holo-live.webp'],
      facebookUrl: 'https://www.facebook.com/'
    },
    {
      id: 'merch-tumbler',
      name: 'BÌNH GIỮ NHIỆT TINH VÂN',
      price: '279.000 vnd',
      material: 'Chất liệu: Inox 304 hai lớp giữ nhiệt 12h phủ nhám chống trầy',
      size: 'Dung tích: 550 ml',
      mainImage: 'assets/merch-tumbler.webp',
      detailImages: ['assets/nebula-cyan.webp', 'assets/holo-gift.webp'],
      facebookUrl: 'https://www.facebook.com/'
    },
    {
      id: 'merch-pillow',
      name: 'GỐI CỔ & BỘ CARD DOMI',
      price: '249.000 vnd',
      material: 'Chất liệu: Nhung mềm cao cấp & Cao su non + Photocard cán hologram',
      size: 'Size: Freesize (30 × 28 cm)',
      mainImage: 'assets/merch-pillow.webp',
      detailImages: ['assets/merch-card.webp', 'assets/domi-side.webp'],
      facebookUrl: 'https://www.facebook.com/'
    }
  ],

  // 7. MỤC VỀ CHÚNG TÔI (Slide 6)
  about: {
    kicker: 'VỀ CHÚNG TÔI',
    intro:
      'Thiên Hà Bao La là chương trình giải trí với định dạng tương tác đầu tiên ở Việt Nam, với định hướng phát triển những sản phẩm giải trí sáng tạo, kết hợp nghệ thuật và công nghệ mang đến những trải nghiệm đồng sáng tạo và độc bản giữa nghệ sĩ và khán giả.',
    highlightsTitle: 'Điểm khác biệt nổi bật',
    highlights: [
      'Không gian biểu diễn 360 độ',
      'Địa điểm biểu diễn linh hoạt',
      'Tương tác thời gian thực',
      'Đồng sáng tạo nội dung'
    ],
    messageLabel: 'Thông điệp',
    message:
      'Mỗi đêm nhạc là một hành tinh cảm xúc độc bản — nơi nghệ sĩ và khán giả cùng chạm vào âm nhạc, ánh sáng và những khoảnh khắc không thể lặp lại.',
    // Thay 4 con số thống kê thực tế tại đây
    stats: [
      { value: '360°', label: 'Không gian biểu diễn vòm cầu' },
      { value: '03+', label: 'Đêm nhạc tương tác đang mở bán' },
      { value: '100%', label: 'Trải nghiệm đồng sáng tạo thời gian thực' },
      { value: '24/7', label: 'Kết nối cộng đồng cư dân Thiên Hà' }
    ]
  }
};
