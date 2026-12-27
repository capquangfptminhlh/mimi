/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, SpaService, HotelRoom, Review } from './types';

export const SPA_SERVICES: SpaService[] = [
  {
    id: 'spa-tam-say',
    name: 'Combo Tắm Vệ Sinh Toàn Diện',
    description: 'Quy trình vệ sinh sạch sẽ, nhẹ nhàng bao gồm kiểm tra lông da, chải lông, cạo vệ sinh bàn chân/bụng/hậu môn, vệ sinh tai mắt, cắt mài móng, vắt tuyến hôi, tắm xả sạch sẽ 2 lần và sấy chải bông mượt.',
    duration: '60 - 90 phút',
    price: 140000,
    benefits: [
      'Làm sạch sâu và khử mùi hôi bằng sản phẩm sữa tắm cao cấp dịu nhẹ',
      'Vắt tuyến hôi sạch sẽ, hạn chế mùi khó chịu và viêm tuyến bã',
      'Cắt và mài bo tròn móng chân an toàn, không làm đau bé',
      'Vệ sinh tai, mắt, cạo gọn lông bàn chân, bụng và hậu môn',
      'Thợ sấy tay nhẹ nhàng kết hợp chải bông lông, không gây stress cho boss'
    ],
    iconName: 'Sparkles'
  },
  {
    id: 'spa-cacao',
    name: 'Combo Tắm Cạo Lông Sạch Mát',
    description: 'Bao gồm trọn bộ quy trình tắm vệ sinh sạch sẽ kết hợp cạo lông gọn gàng, thoáng mát cho chó và mèo, phù hợp mùa nóng hoặc xử lý lông bết rối nặng.',
    duration: '60 - 90 phút',
    price: 200000,
    benefits: [
      'Gồm đầy đủ quy trình tắm vệ sinh, cắt móng, vệ sinh tai và vắt tuyến hôi',
      'Cạo lông gọn gàng, an toàn giúp da bé thông thoáng và dễ vệ sinh',
      'Dụng cụ lưỡi tông đơ được vệ sinh, khử khuẩn sạch sẽ giữa các bé',
      'Tắm xả dịu nhẹ giúp da bé dễ chịu, hạn chế ngứa rát sau khi cạo',
      'Tư vấn giữ độ dài phù hợp với từng giống chó mèo'
    ],
    iconName: 'Scissors'
  },
  {
    id: 'spa-grooming',
    name: 'Combo Tắm Cắt Tỉa Tạo Kiểu (Grooming)',
    description: 'Gói chăm sóc toàn diện kết hợp tắm vệ sinh và cắt tỉa tạo dáng theo từng giống chó (Poodle, Corgi, Pomeranian, Bichon, Shih Tzu...) giúp boss xinh rạng rỡ.',
    duration: '90 - 150 phút',
    price: 290000,
    benefits: [
      'Bao gồm trọn bộ tắm vệ sinh sạch sẽ, cắt mài móng và vắt tuyến hôi',
      'Groomer tỉa kéo gọn gàng, cân đối gương mặt, tai, thân và chân',
      'Tư vấn kiểu lông dễ chăm sóc tại nhà và phù hợp chất lông của bé',
      'Sấy chải duỗi tơi từng lớp lông trước khi tỉa để form lên đều đẹp',
      'Chăm sóc nhẹ nhàng, kiên nhẫn để bé luôn thoải mái trong suốt buổi làm'
    ],
    iconName: 'Sparkles'
  }
];

export const HOTEL_ROOMS: HotelRoom[] = [
  {
    id: 'hotel-standard',
    name: 'Phòng Tiêu Chuẩn (Dưới 6kg)',
    description: 'Không gian phòng kính riêng sạch sẽ cho cún hoặc mèo cỡ nhỏ dưới 6kg. Phòng luôn khô thoáng, khử khuẩn hằng ngày và bật máy lạnh mát mẻ 24/24.',
    pricePerNight: 100000,
    capacity: 'Chó/Mèo dưới 6kg (100k – 120k/ngày)',
    amenities: [
      'Không gian riêng mỗi bé, đảm bảo vệ sinh sạch sẽ',
      'Máy lạnh mát mẻ ổn định 24/24',
      'Bữa ăn đầy đủ theo menu (hoặc theo khẩu phần chủ gửi)',
      'Quay video tương tác gửi Zalo cho ba mẹ mỗi ngày',
      'Ưu đãi dài ngày: Trên 5 ngày giảm 5% · Trên 10 ngày giảm 8%'
    ],
    image: '/images/vn-hotel-cabins.jpg',
    rating: 4.9
  },
  {
    id: 'hotel-deluxe',
    name: 'Phòng Riêng Cho Mèo (Khu Yên Tĩnh)',
    description: 'Khu lưu trú riêng tách biệt dành cho mèo giúp bé giảm căng thẳng, có bệ nằm sạch sẽ, khay cát riêng và không gian yên tĩnh thoáng mát 24/24.',
    pricePerNight: 120000,
    capacity: 'Mèo mọi giống (100k – 160k/ngày)',
    amenities: [
      'Không gian riêng tư tách biệt khu chó, hạn chế tiếng ồn',
      'Dọn vệ sinh khay cát và thay nước sạch hằng ngày',
      'Máy lạnh mát mẻ 24/24, khử mùi sạch sẽ',
      'Ăn theo menu hoặc thức ăn quen bụng chủ mang theo',
      'Quay video tương tác cập nhật tình hình bé mỗi ngày'
    ],
    image: '/images/vn-hotel-cat-vip.jpg',
    rating: 4.9
  },
  {
    id: 'hotel-penthouse',
    name: 'Phòng Rộng Cho Bé Cỡ Vừa & Lớn',
    description: 'Không gian phòng rộng rãi dành cho các bé từ 6kg đến 15kg (hoặc 2 bé cùng nhà muốn ở chung) thoải mái xoay trở, nghỉ ngơi và vận động.',
    pricePerNight: 160000,
    capacity: 'Chó 6 – 15kg (160k – 250k/ngày)',
    amenities: [
      'Diện tích phòng rộng rãi, sàn vệ sinh khử khuẩn hằng ngày',
      'Máy lạnh 24/24 thoáng mát cho giống lông dày',
      'Bữa ăn đầy đủ theo menu và lịch sinh hoạt riêng',
      'Quay video tương tác mỗi ngày gửi trực tiếp cho chủ',
      'Bé trên 15kg vui lòng liên hệ shop để bố trí phòng và báo giá'
    ],
    image: '/images/vn-bath-dog.jpg',
    rating: 5.0
  }
];

export const SHOP_PRODUCTS: Product[] = [
  // Thức ăn (food)
  {
    id: 'prod-rc-adult',
    name: 'Thức Ăn Hạt Royal Canin Fit32 Cho Mèo Trưởng Thành',
    price: 185000,
    originalPrice: 210000,
    rating: 4.9,
    reviewsCount: 164,
    category: 'food',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&auto=format&fit=crop&q=80',
    description: 'Hạt dinh dưỡng cân bằng tối ưu cho mèo trưởng thành từ 1-10 tuổi, hỗ trợ tiêu hóa tốt, giảm tình trạng búi lông dạ dày hiệu quả và duy trì vóc dáng săn chắc.',
    isAvailable: true,
    breedTarget: 'Mèo mọi giống',
    weightTarget: 'Gói 1kg - 2kg'
  },
  {
    id: 'prod-pate-whiskas',
    name: 'Pate Whiskas Vị Cá Thu & Cá Ngừ Hộp Thượng Hạng',
    price: 32000,
    originalPrice: 38000,
    rating: 4.7,
    reviewsCount: 312,
    category: 'food',
    image: 'https://images.unsplash.com/photo-1535268647977-a403b69fc756?w=400&auto=format&fit=crop&q=80',
    description: 'Pate dạng thạch sánh mịn chứa nhiều DHA, Omega-3 và vitamin thiết yếu tốt cho thị lực, hệ tim mạch và tạo vẻ bóng mượt vượt trội cho bộ lông xù của bé.',
    isAvailable: true,
    breedTarget: 'Mèo từ 1 tuổi',
    weightTarget: 'Hộp 400g'
  },
  {
    id: 'prod-smartheart-gold',
    name: 'Hạt Cao Cấp SmartHeart Gold Cho Chó Nhỏ',
    price: 240000,
    originalPrice: 280000,
    rating: 4.8,
    reviewsCount: 95,
    category: 'food',
    image: 'https://images.unsplash.com/photo-1568640347023-a61bd950be45?w=400&auto=format&fit=crop&q=80',
    description: 'Công thức độc quyền từ cừu và gạo lứt ít gây dị ứng cho da nhạy cảm. Giàu Prebiotics tự nhiên củng cố hệ tiêu hóa của chó con và chó giống có trọng lượng nhỏ.',
    isAvailable: true,
    breedTarget: 'Chó cỡ nhỏ (Poodle, Pomeranian...)',
    weightTarget: 'Bao 1.5kg'
  },
  
  // Đồ chơi (toy)
  {
    id: 'prod-can-cau-long-ga',
    name: 'Cần Câu Đồ Chơi Lông Gà Gắn Chuông Cho Mèo',
    price: 19000,
    rating: 4.6,
    reviewsCount: 520,
    category: 'toy',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80',
    description: 'Cán nhựa dẻo đàn hồi cao cấp kết hợp sợi lông gà nhuộm hữu cơ màu sắc bắt mắt và quả chuông mini kích thích bản năng săn mồi, vận động liên tục của mèo yêu.',
    isAvailable: true,
    breedTarget: 'Mèo mọi lứa tuổi',
    weightTarget: 'Dài 50cm'
  },
  {
    id: 'prod-xuong-gam-canxi',
    name: 'Đồ Chơi Xương Gặm Cao Su Giảm Ngứa Răng Cho Chó',
    price: 45000,
    originalPrice: 55000,
    rating: 4.8,
    reviewsCount: 204,
    category: 'toy',
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&auto=format&fit=crop&q=80',
    description: 'Chất liệu cao su tự nhiên siêu bền, an toàn tuyệt đối khi vô tình mài nhai nuốt nhỏ. Gai xoa bóp nướu giúp loại bỏ cao răng, giảm thói quen cắn phá đồ gỗ trong phòng của cún.',
    isAvailable: true,
    breedTarget: 'Chó cỡ nhỏ & trung bình',
    weightTarget: '12cm - Chống cắn'
  },
  {
    id: 'prod-chuot-giat-day',
    name: 'Đồ Chơi Chuột Lông Nhại Giật Dây Cót Chạy Tự Động',
    price: 25000,
    rating: 4.5,
    reviewsCount: 88,
    category: 'toy',
    image: 'https://images.unsplash.com/photo-1472491235688-bdc81a63246e?w=400&auto=format&fit=crop&q=80',
    description: 'Chuột nhắt kích thước nhỏ chạy bằng dây cót cơ học, không cần pin. Cực kỳ an toàn, di chuyển nhanh thu hút sự tập trung rèn luyện phản xạ chạy nhảy cho boss.',
    isAvailable: true,
    breedTarget: 'Mèo con & mèo lớn',
    weightTarget: 'Phổ thông'
  },

  // Phụ kiện (accessory)
  {
    id: 'prod-vong-co-bell',
    name: 'Vòng Cổ Chuông Hoạt Hình Cute Cho Thú Cưng',
    price: 35000,
    rating: 4.9,
    reviewsCount: 412,
    category: 'accessory',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&auto=format&fit=crop&q=80',
    description: 'Vòng cổ thời trang thêu hoạ tiết sắc nét kết hợp chuông đồng rủng rỉnh giúp ba mẹ dễ dàng định vị cún mèo cưng quanh phòng.',
    isAvailable: true,
    breedTarget: 'Mèo con, Chó nhỏ',
    weightTarget: 'Chu vi cổ 15-32cm'
  },
  {
    id: 'prod-day-dat-yem',
    name: 'Yếm Dây Dắt Đi Dạo Bản Lớn Êm Ái Cho Cún',
    price: 85000,
    rating: 4.8,
    reviewsCount: 180,
    category: 'accessory',
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=400&auto=format&fit=crop&q=80',
    description: 'Thiết kế chữ H lực phân bổ đều ngực trước không siết mỏi cổ họng cún cưng khi chạy kéo. Vải lưới tổ ong lót đệm siêu thoáng mát, kèm dải phản quang an toàn khi đi dạo vào ban đêm.',
    isAvailable: true,
    breedTarget: 'Chó Pug, Poodle, Phốc...',
    weightTarget: 'Ngực 35-50cm'
  },
  {
    id: 'prod-shampoo-luxury',
    name: 'Sữa Tắm Keratin SOS Trắng Sáng Dưỡng Lông Hư Tổn',
    price: 195000,
    originalPrice: 220000,
    rating: 5.0,
    reviewsCount: 78,
    category: 'grooming',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&auto=format&fit=crop&q=80',
    description: 'Dầu gội xả chuyên sủi bọt cao cấp chiết xuất từ hoa trà hoang dã. Làm sạch sâu lớp bụi bẩn gốc biểu bì da, giữ hương thơm mát kéo dài đến 7 ngày, phục hồi sắc tố lông sáng bóng tự nhiên.',
    isAvailable: true,
    breedTarget: 'Chó mèo lông sáng/ trắng',
    weightTarget: 'Chai 500ml'
  },
  {
    id: 'prod-luoc-mat-quy',
    name: 'Lược Chải Lông Rối Tự Động Đẩy Lông Rụng Bấm Nút',
    price: 65000,
    rating: 4.7,
    reviewsCount: 345,
    category: 'grooming',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&auto=format&fit=crop&q=80',
    description: 'Đầu kim thép không gỉ bọc nhựa tròn mài mịn không gây trầy xước đau rát da. Nút bấm sụt tự đẩy cả vầng lông rụng quấn bám ra ngoài cực kỳ sạch sẽ và nhanh gọn chỉ sau 1 giây click.',
    isAvailable: true,
    breedTarget: 'Chó lông dài & mèo rụng lông nhiều',
    weightTarget: 'Bản to tròn'
  }
];

export const CLIENT_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Bui Quoc Huy',
    petName: 'Khách hàng xác thực',
    petBreed: 'Google Maps · Tắm mèo',
    avatar: 'BH',
    rating: 5,
    text: 'Bé Mèo của mình vừa được tắm, cắt móng ở đây. Lông mượt, thơm và được các bạn chăm rất cẩn thận. Một nơi đáng tin cậy để chăm sóc các Bé Mèo, Cún cưng.',
    serviceType: 'Spa',
    date: '12/2026'
  },
  {
    id: 'rev-2',
    author: 'Con Heo',
    petName: 'Khách hàng xác thực',
    petBreed: 'Google Maps · Tắm cạo & Shop',
    avatar: 'CH',
    rating: 5,
    text: 'Dịch vụ tắm cạo 10 điểm tốt đồ ăn cho pet đa dạng mua đồ còn có cơ hội được tặng quà xuất sắc lun nha các mom',
    serviceType: 'Shop',
    date: '12/2026'
  },
  {
    id: 'rev-3',
    author: 'Ty Ny',
    petName: 'Khách hàng xác thực',
    petBreed: 'Google Maps · Grooming',
    avatar: 'TN',
    rating: 5,
    text: 'Bé được grooming rất kỹ và sạch sẽ, nhìn yêu hẳn ra luôn 🥰 Nhân viên nhẹ nhàng, chăm bé cẩn thận, tư vấn cũng rất nhiệt tình. Bé nhà mình hơi quậy mà các bạn vẫn kiên nhẫn và làm rất tốt. Sau khi grooming lông mềm, thơm và form rất đẹp. Sẽ tiếp tục ủng hộ shop lâu dài ❤️🐶',
    serviceType: 'Spa',
    date: '08/2026'
  },
  {
    id: 'rev-4',
    author: 'Phuong Thao',
    petName: 'Khách hàng xác thực',
    petBreed: 'Google Maps · Spa định kỳ',
    avatar: 'PT',
    rating: 5,
    text: 'Bé nhà mình đã tắm ở Lumi được 3 tháng liên tục, mỗi tháng 2 lần. Mình rất yên tâm khi đưa bé đến Lumi vì bé không sợ tắm kể từ khi tắm ở Lumi. Tắm về bé rất thơm và lông cũng rất mượt. Dịch vụ của các anh chị nhân viên cũng rất tuyệt vời, rất thân thiện và liên tục cập nhật tình hình của bé cho mình.',
    serviceType: 'Spa',
    date: '08/2026'
  },
  {
    id: 'rev-5',
    author: 'Anh Thư Đặng Ngọc',
    petName: 'Khách hàng xác thực',
    petBreed: 'Google Maps · Spa & Hotel',
    avatar: 'AT',
    rating: 5,
    text: 'Tình cờ tìm được spa này gần nhà, kể từ đó trở thành mối ruột cho cục zàng. Mỗi tháng cứ chở qua tắm 2 cữ cho đã ghiền. Spa rất nhiệt tình, tắm xong về cục zàng của mình thơm phức, mê lắm 😍😍😍. Mấy bữa qua đón trễ thấy được mấy bạn nhân viên cho ngồi trong lòng, được gãi gãi cho nữa. Giá cả cũng rất hạt dẻ nha!',
    serviceType: 'Hotel',
    date: '08/2026'
  },
  {
    id: 'rev-6',
    author: 'Nhât Lương',
    petName: 'Khách hàng xác thực',
    petBreed: 'Google Maps · Hotel 24/7',
    avatar: 'NL',
    rating: 5,
    text: 'Chị chủ dễ thương, mấy bạn nhân viên rất nhiệt tình. Bé nhà mình siêu dữ nhưng mà mấy bạn nhân viên vẫn rất nhẹ nhàng. Recommend mấy bạn gửi các bé nếu vắng nhà nhiều ngày hoặc đi du lịch. 5 saoo',
    serviceType: 'Hotel',
    date: '08/2026'
  }
];

export const FAQS = [
  {
    q: 'Thời gian lý tưởng để em sấy tắm và cắt tỉa lông định kỳ cho pet là bao lâu?',
    a: 'Đối với các bé cún lông dài hoặc có phom lông tạo kiểu (Poodle, Pomeranian, Maltese...), thời gian tắm vệ sinh lý tưởng là 1 lần/tuần và cắt tỉa sấy phồng định hình từ 4 - 6 tuần/lần. Đối với mèo, do mèo biết tự chải liếm sạch lông nên chu kỳ thích hợp là tắm 1 tháng/lần.'
  },
  {
    q: 'Khi gửi pet ở khách sạn Hotel thú cưng, tôi cần lưu ý chuẩn bị những giấy tờ, đồ dùng gì?',
    a: 'Để đảm bảo sức khỏe an toàn chung, Lumi Pet yêu cầu các bé đã được chích ngừa đầy đủ tối thiểu 2 mũi vắc-xin và tẩy giun định kỳ. Thú cưng không mang mầm bệnh truyền nhiễm hay ve rận rệp. Bạn có thể mang kèm chén ăn yêu thích, đồ chơi có mùi nhà quen thuộc giúp pet nhanh chóng thích nghi phòng mới.'
  },
  {
    q: 'Bé mèo của tôi cực kỳ khó tính và kén đồ ăn, khách sạn có đổi thực đơn linh hoạt được không?',
    a: 'Hoàn toàn được! Lumi Pet có kho thực phẩm ẩm thực phong phú từ pate nắp hồng, hạt hữu cơ Hàn Quốc tới súp bento nóng hổi tự làm tại bếp khách sạn. Quý khách chỉ cần thông báo thói quen ăn uống của bé khi hoàn tất thủ tục check-in tại quầy nhận phòng.'
  },
  {
    q: 'Quy trình khử khuẩn và đặt lịch vệ sinh phòng khách sạn thế nào?',
    a: 'Mỗi phòng/chuồng lưu trú riêng đều được dọn dẹp, lau rửa và khử khuẩn sạch sẽ bằng dung dịch chuyên dụng an toàn cho thú cưng hằng ngày và sau mỗi lượt khách.'
  }
];
