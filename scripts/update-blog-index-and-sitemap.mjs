import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve('public');
const BLOG_INDEX = path.join(PUBLIC_DIR, 'bai-viet', 'index.html');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');
const ORIGIN = 'https://lumipet.vn';
const TODAY = '2026-12-27';

// 1. Update public/bai-viet/index.html (CollectionPage + ItemList + feature new AEO/GEO articles)
let html = fs.readFileSync(BLOG_INDEX, 'utf8').replace(/\r\n/g, '\n');

const newSchema = `<script type="application/ld+json">\n${JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${ORIGIN}/bai-viet/#collection`,
    name: 'Kiến thức chăm sóc chó mèo | Lumi Pet Bình Thạnh',
    description:
      'Cẩm nang chuyên sâu về tắm vệ sinh, cắt tỉa lông grooming, khảo sát giá 2026 và lưu trú khách sạn thú cưng an toàn.',
    url: `${ORIGIN}/bai-viet/`,
    publisher: { '@id': `${ORIGIN}/#business` },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Bài viết nổi bật về Spa, Grooming & Pet Hotel Bình Thạnh',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Cắt tỉa lông Poodle Bình Thạnh: Kiểu Teddy & Giá 2026', url: `${ORIGIN}/bai-viet/cat-tia-long-poodle-binh-thanh-gia-bao-nhieu/` },
        { '@type': 'ListItem', position: 2, name: 'Gỡ rối lông chó mèo bị bết sát da: Khi nào gỡ, khi nào cạo?', url: `${ORIGIN}/bai-viet/go-roi-long-cho-meo-bi-bet-sat-da-binh-thanh/` },
        { '@type': 'ListItem', position: 3, name: 'Tắm chó bị nấm, ve rận & viêm da nhẹ: Lưu ý an toàn', url: `${ORIGIN}/bai-viet/tam-cho-bi-nam-ve-ran-viem-da-luu-y-an-toan/` },
        { '@type': 'ListItem', position: 4, name: 'Chó mèo con mấy tháng đi Spa được & bao lâu tắm 1 lần?', url: `${ORIGIN}/bai-viet/cho-meo-con-may-thang-di-spa-duoc-bao-lau-tam-1-lan/` },
        { '@type': 'ListItem', position: 5, name: 'Tắm & Cắt tỉa Bichon, Shih Tzu, Maltese Bình Thạnh', url: `${ORIGIN}/bai-viet/tam-cat-tia-cho-bichon-shih-tzu-maltese-binh-thanh/` },
        { '@type': 'ListItem', position: 6, name: 'Đặt lịch tắm & cắt tỉa chó mèo cận Tết tại Bình Thạnh', url: `${ORIGIN}/bai-viet/dat-lich-spa-cat-tia-cho-meo-can-tet-binh-thanh/` },
        { '@type': 'ListItem', position: 7, name: 'Gửi chó mèo dịp Noel & Tết Dương lịch Bình Thạnh', url: `${ORIGIN}/bai-viet/gui-cho-meo-dip-noel-tet-duong-lich-binh-thanh/` },
        { '@type': 'ListItem', position: 8, name: 'Khảo sát bảng giá Spa thú cưng Bình Thạnh 2026', url: `${ORIGIN}/bai-viet/khao-sat-bang-gia-spa-thu-cung-binh-thanh-2026/` },
        { '@type': 'ListItem', position: 9, name: 'Spa chó mèo mở cửa tối đến 21h tại Bình Thạnh', url: `${ORIGIN}/bai-viet/spa-cho-meo-mo-cua-toi-binh-thanh/` },
        { '@type': 'ListItem', position: 10, name: 'Spa mèo không dùng lồng sấy tại Bình Thạnh', url: `${ORIGIN}/bai-viet/spa-meo-khong-dung-long-say-binh-thanh/` },
        { '@type': 'ListItem', position: 11, name: 'Gửi mèo chó dịp Tết Bình Thạnh: Kinh nghiệm & Đặt phòng', url: `${ORIGIN}/bai-viet/gui-meo-cho-dip-tet-binh-thanh/` },
        { '@type': 'ListItem', position: 12, name: 'Cắt tỉa lông Corgi mông đào Bình Thạnh giá bao nhiêu?', url: `${ORIGIN}/bai-viet/cat-tia-long-corgi-mong-dao-binh-thanh/` },
        { '@type': 'ListItem', position: 13, name: 'Cắt tỉa lông Phốc sóc (Pomeranian) Bình Thạnh', url: `${ORIGIN}/bai-viet/cat-tia-long-phoc-soc-pomeranian-binh-thanh/` },
        { '@type': 'ListItem', position: 14, name: 'Tắm chó lớn Husky, Golden, Samoyed Bình Thạnh (15–25kg)', url: `${ORIGIN}/bai-viet/tam-cho-lon-husky-golden-samoyed-binh-thanh/` },
        { '@type': 'ListItem', position: 15, name: 'Cạo lông mèo Bình Thạnh giá bao nhiêu?', url: `${ORIGIN}/bai-viet/cao-long-meo-binh-thanh-gia-bao-nhieu/` },
        { '@type': 'ListItem', position: 16, name: 'Tắm mèo Anh lông ngắn, lông dài sạch nhờn đuôi', url: `${ORIGIN}/bai-viet/tam-meo-anh-long-ngan-long-dai-het-nhon-duoi/` },
        { '@type': 'ListItem', position: 17, name: 'Vắt tuyến hôi cho chó: khi nào cần & giá tại Bình Thạnh', url: `${ORIGIN}/bai-viet/vat-tuyen-hoi-cho-khi-nao-can/` },
        { '@type': 'ListItem', position: 18, name: 'Expat Guide: Dog & Cat Grooming, Hotel Near Vinhomes & Thao Dien', url: `${ORIGIN}/bai-viet/expat-pet-care-vinhomes-saigon-pearl-thao-dien-guide/` },
        { '@type': 'ListItem', position: 19, name: 'Stress-Free Hand-Dried Cat Grooming & Quiet Cat Hotel HCMC', url: `${ORIGIN}/bai-viet/hand-dried-cat-grooming-separate-cat-hotel-saigon/` },
        { '@type': 'ListItem', position: 20, name: 'Pet Shop Ho Chi Minh: Royal Canin, SmartHeart, Whiskas & Delivery', url: `${ORIGIN}/bai-viet/pet-shop-food-accessories-delivery-binh-thanh-thao-dien/` },
        { '@type': 'ListItem', position: 21, name: 'Cửa hàng thú cưng & Pet Shop Bình Thạnh mở đến 21h', url: `${ORIGIN}/bai-viet/cua-hang-thu-cung-pet-shop-binh-thanh-thuc-an-phu-kien/` },
        { '@type': 'ListItem', position: 22, name: '6 Tiêu chuẩn chọn Khách sạn thú cưng Bình Thạnh an toàn', url: `${ORIGIN}/bai-viet/tieu-chuan-chon-khach-san-thu-cung-binh-thanh-an-toan/` },
        { '@type': 'ListItem', position: 23, name: 'Đánh Giá Thực Tế Lumi Pet Bình Thạnh (4,9★ · 187 Review)', url: `${ORIGIN}/bai-viet/danh-gia-thuc-te-khach-hang-lumi-pet-binh-thanh/` },
        { '@type': 'ListItem', position: 24, name: 'Quy Chuẩn Khử Khuẩn UV & Sấy Tay 100% Tại Lumi Pet', url: `${ORIGIN}/bai-viet/quy-chuan-ve-sinh-khu-khuan-uv-say-tay-lumi-pet/` },
        { '@type': 'ListItem', position: 25, name: 'Một Ngày Thực Tế Tại Khách Sạn Thú Cưng Lumi Pet 24/7', url: `${ORIGIN}/bai-viet/mot-ngay-thuc-te-tai-khach-san-thu-cung-lumi-pet-24-7/` },
      ],
    },
  },
  null,
  2
)}\n</script>`;

html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, newSchema);

const newCards = `<section><h2>Mới cập nhật (Thực Chứng E-E-A-T · Tuyến Đường · Noel/Tết 2027 &amp; Giống Chó Mèo)</h2><div class="blog-grid">
<a class="blog-card" href="./danh-gia-thuc-te-khach-hang-lumi-pet-binh-thanh/"><img src="../images/pet-real-80.jpg" alt="Tổng hợp 187 đánh giá thực tế 4,9 sao Google Maps về Lumi Pet Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Thực Chứng · 4,9★ (187 Review)</span><h2>Khách Hàng Bình Thạnh Nói Gì Qua 187 Đánh Giá 4,9★ Lumi Pet?</h2><p>Trích nguyên văn nhận xét khách hàng thật trên Google Maps về Spa tắm mèo, cắt tỉa &amp; Pet Hotel 24/7.</p></div></a>
<a class="blog-card" href="./quy-chuan-ve-sinh-khu-khuan-uv-say-tay-lumi-pet/"><img src="../images/pet-real-81.jpg" alt="Quy chuẩn vệ sinh khử khuẩn UV mỗi ca và sấy tay 100 phần trăm tại Lumi Pet" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">E-E-A-T · Quy Chuẩn An Toàn</span><h2>Quy Chuẩn Vệ Sinh, Khử Khuẩn UV &amp; Sấy Tay 100% Tại Lumi Pet</h2><p>Chi tiết khử khuẩn dụng cụ tia UV giữa mỗi ca, tách khu mèo yên tĩnh &amp; sấy tay ion không dùng lồng sấy.</p></div></a>
<a class="blog-card" href="./mot-ngay-thuc-te-tai-khach-san-thu-cung-lumi-pet-24-7/"><img src="../images/pet-real-82.jpg" alt="Một ngày thực tế tại Khách sạn thú cưng Lumi Pet 24/7 Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Pet Hotel 24/7 · Nhật Ký Thực Tế</span><h2>Một Ngày Thực Tế Tại Khách Sạn Thú Cưng Lumi Pet 24/7</h2><p>Lịch chăm bé theo 5 khung giờ, ca trực đêm 24/7, máy lạnh 24/24 và gửi video Zalo thực tế mỗi ngày.</p></div></a>
<a class="blog-card" href="./spa-tam-cho-meo-truc-phan-dang-luu-bach-dang-le-van-duyet/"><img src="../images/bai-truc-phan-dang-luu.jpg" alt="Tắm chó mèo trục Phan Đăng Lưu Bạch Đằng Lê Văn Duyệt" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Tuyến Đường · Lõi 1–3p</span><h2>Tắm Chó Mèo Trục Phan Đăng Lưu, Bạch Đằng, Lê Văn Duyệt</h2><p>Lộ trình 1–3 phút quanh Chợ Bà Chiểu, BV Gia Định, Lăng Ông sang Lumi Pet 27 Võ Trường Toản.</p></div></a>
<a class="blog-card" href="./spa-gui-cho-meo-truc-dinh-bo-linh-xo-viet-nghe-tinh-chu-van-an/"><img src="../images/bai-truc-dinh-bo-linh.jpg" alt="Spa và gửi chó mèo trục Đinh Bộ Lĩnh Chu Văn An Nguyễn Xí" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Tuyến Đường · Bình Thạnh</span><h2>Spa &amp; Gửi Chó Mèo Trục Đinh Bộ Lĩnh, Chu Văn An, Nguyễn Xí</h2><p>Hướng dẫn tránh kẹt xe giờ tan tầm &amp; gợi ý tắm ca tối tới 21h cho cư dân Phường Bình Thạnh.</p></div></a>
<a class="blog-card" href="./tam-cho-meo-truc-no-trang-long-le-quang-dinh-phan-van-tri/"><img src="../images/bai-truc-no-trang-long.jpg" alt="Tắm chó mèo trục Nơ Trang Long Lê Quang Định Phan Văn Trị" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Tuyến Đường · Bình Lợi Trung – Gò Vấp</span><h2>Tắm Chó Mèo Trục Nơ Trang Long, Lê Quang Định, Phan Văn Trị</h2><p>Lộ trình 1 trục thẳng 5–12 phút từ Bình Lợi Trung, Phạm Văn Đồng, CityLand sang Lumi Pet.</p></div></a>
<a class="blog-card" href="./spa-khach-san-cho-meo-nguyen-huu-canh-dien-bien-phu-vinhomes/"><img src="../images/bai-truc-vinhomes.jpg" alt="Spa và Hotel chó mèo Nguyễn Hữu Cảnh Điện Biên Phủ Vinhomes" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Tuyến Đường · Vinhomes – Hàng Xanh</span><h2>Spa &amp; Hotel Chó Mèo Nguyễn Hữu Cảnh, Điện Biên Phủ, D2</h2><p>Giải pháp tắm sấy tay 100% &amp; Pet Hotel 24/7 giá minh bạch cách Vinhomes, Saigon Pearl 6–9 phút.</p></div></a>
<a class="blog-card" href="./spa-cho-meo-phan-xich-long-hai-ba-trung-dinh-tien-hoang/"><img src="../images/bai-truc-phan-xich-long.jpg" alt="Spa chó mèo trục Phan Xích Long Đinh Tiên Hoàng Cầu Bông" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Tuyến Đường · Phú Nhuận – Q.1</span><h2>Spa Chó Mèo Trục Phan Xích Long, Đinh Tiên Hoàng, Cầu Bông</h2><p>Chỉ 4–8 phút qua Cầu Bông hoặc Phan Đăng Lưu từ Phú Nhuận &amp; Quận 1 sang 27 Võ Trường Toản.</p></div></a>
<a class="blog-card" href="./cat-tia-long-poodle-binh-thanh-gia-bao-nhieu/"><img src="../images/bai-cat-tia-poodle.jpg" alt="Cắt tỉa lông Poodle kiểu Teddy tại Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Grooming · Poodle</span><h2>Cắt tỉa lông Poodle Bình Thạnh: Kiểu Teddy &amp; Giá 2026</h2><p>Bảng giá cắt tỉa Poodle 290k–520k theo cân nặng, 4 kiểu đẹp bền phom và chu kỳ chăm sóc không rối lông.</p></div></a>
<a class="blog-card" href="./go-roi-long-cho-meo-bi-bet-sat-da-binh-thanh/"><img src="../images/bai-go-roi-long.jpg" alt="Gỡ rối lông chó mèo bị bết sát da Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Grooming · Xử Lý Lông Bết</span><h2>Gỡ rối lông chó mèo bị bết: Khi nào gỡ, khi nào cạo?</h2><p>Phân biệt 3 mức độ rối lông, tránh cắt phạm da tại nhà và bảng phụ thu gỡ rối minh bạch 50k–500k.</p></div></a>
<a class="blog-card" href="./tam-cho-bi-nam-ve-ran-viem-da-luu-y-an-toan/"><img src="../images/bai-tam-nam-ve-ran.jpg" alt="Tắm chó bị nấm ve rận viêm da nhẹ an toàn" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chăm Sóc Da · E-E-A-T</span><h2>Tắm chó bị nấm, ve rận &amp; viêm da nhẹ: Lưu ý an toàn</h2><p>Phân định rõ ranh giới Spa hỗ trợ tắm sấy khô 100% vs trường hợp bắt buộc thăm khám bác sĩ thú y.</p></div></a>
<a class="blog-card" href="./cho-meo-con-may-thang-di-spa-duoc-bao-lau-tam-1-lan/"><img src="../images/bai-cho-meo-con-spa.jpg" alt="Chó mèo con mấy tháng đi Spa được" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">AEO · Chăm Sóc Cơ Bản</span><h2>Chó mèo con mấy tháng đi Spa được &amp; bao lâu tắm 1 lần?</h2><p>Mốc tiêm đủ mũi vắc-xin an toàn (3–3,5 tháng), tần suất tắm chuẩn cho chó 7–14 ngày và mèo 3–6 tuần.</p></div></a>
<a class="blog-card" href="./tam-cat-tia-cho-bichon-shih-tzu-maltese-binh-thanh/"><img src="../images/bai-bichon-shih-tzu.jpg" alt="Tắm và cắt tỉa Bichon Shih Tzu Maltese Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Grooming · Chó Lông Trắng</span><h2>Tắm &amp; Cắt tỉa Bichon, Shih Tzu, Maltese Bình Thạnh</h2><p>Xử lý ố mắt, sấy bông tròn đầu Bichon và bảng giá cắt tỉa 2026 từ 290k–430k tại Lumi Pet.</p></div></a>
<a class="blog-card" href="./dat-lich-spa-cat-tia-cho-meo-can-tet-binh-thanh/"><img src="../images/bai-dat-lich-can-tet.jpg" alt="Đặt lịch tắm và cắt tỉa chó mèo cận Tết Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Mùa Lễ · Spa Tết 2027</span><h2>Đặt lịch tắm &amp; cắt tỉa chó mèo cận Tết: Nên đặt khi nào?</h2><p>Mốc đặt trước 7–14 ngày cho cắt tỉa Poodle/Corgi và 3–5 ngày cho tắm vệ sinh, tránh chờ lâu dịp cao điểm Noel &amp; Tết.</p></div></a>
<a class="blog-card" href="./gui-cho-meo-dip-noel-tet-duong-lich-binh-thanh/"><img src="../images/bai-gui-noel-tet-tay.jpg" alt="Gửi chó mèo dịp Noel và Tết Dương lịch Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Pet Hotel · Noel &amp; Tết Tây</span><h2>Gửi chó mèo dịp Noel &amp; Tết Dương lịch Bình Thạnh</h2><p>Phòng riêng máy lạnh 24/24, trực trông giữ 24/7 và quay video Zalo mỗi ngày khi ba mẹ đi chơi Giáng Sinh, nghỉ lễ.</p></div></a>
<a class="blog-card" href="./khao-sat-bang-gia-spa-thu-cung-binh-thanh-2026/"><img src="../images/bang-gia-spa-grooming-lumi-pet.jpg" alt="Khảo sát bảng giá Spa thú cưng Bình Thạnh 2026" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Báo cáo 2026 · Dữ liệu Giá</span><h2>Khảo sát bảng giá Spa thú cưng Bình Thạnh 2026</h2><p>Phân tích 8 phân khúc cân nặng chó (140k–850k), 3 phân khúc mèo (160k–380k) và bóc tách 5 khoản phụ phí phổ biến.</p></div></a>
<a class="blog-card" href="./spa-cho-meo-mo-cua-toi-binh-thanh/"><img src="../images/bai-spa-mo-cua-toi.jpg" alt="Spa chó mèo mở cửa tối đến 21h tại Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Spa Bình Thạnh · Khung giờ tối</span><h2>Spa chó mèo mở cửa tối đến 21h tại Bình Thạnh</h2><p>Hướng dẫn đặt ca tắm sau giờ tan làm, không phụ thu giờ tối và cam kết sấy tay khô 100% tránh cảm lạnh.</p></div></a>
<a class="blog-card" href="./spa-meo-khong-dung-long-say-binh-thanh/"><img src="../images/bai-spa-meo-khong-long-say.jpg" alt="Spa mèo không dùng lồng sấy tại Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Spa Mèo · An toàn</span><h2>Spa mèo không dùng lồng sấy tại Bình Thạnh</h2><p>Vì sao sấy tay bằng máy ion giảm ồn ở khu riêng giúp mèo tránh stress và sốc nhiệt so với lồng sấy kín.</p></div></a>
<a class="blog-card" href="./gui-meo-cho-dip-tet-binh-thanh/"><img src="../images/bai-gui-meo-cho-tet.jpg" alt="Gửi mèo chó dịp Tết Bình Thạnh 24/7" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Pet Hotel 24/7 · Lễ Tết</span><h2>Gửi mèo chó dịp Tết Bình Thạnh: 5 kinh nghiệm cần biết</h2><p>Nên chốt phòng trước bao lâu, checklist tiêm ngừa, đồ mang theo và cam kết trực 24/7 gửi video mỗi ngày.</p></div></a>
<a class="blog-card" href="./cat-tia-long-corgi-mong-dao-binh-thanh/"><img src="../images/bai-corgi-mong-dao.jpg" alt="Cắt tỉa lông Corgi mông đào Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Grooming · Corgi</span><h2>Cắt tỉa lông Corgi mông đào Bình Thạnh giá bao nhiêu?</h2><p>Bảng giá 2026 (360k–600k) và lưu ý tỉa kéo chuẩn giữ lớp lông kép bảo vệ da cho Corgi.</p></div></a>
<a class="blog-card" href="./cat-tia-long-phoc-soc-pomeranian-binh-thanh/"><img src="../images/bai-phoc-soc-boo.jpg" alt="Cắt tỉa lông Phốc sóc Pomeranian Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Grooming · Phốc Sóc</span><h2>Cắt tỉa lông Phốc sóc (Pomeranian) Bình Thạnh</h2><p>Tỉa kiểu gấu Boo từ 290k–360k và cảnh báo tránh cạo sát da 0mm gây rụng lông Alopecia.</p></div></a>
<a class="blog-card" href="./tam-cho-lon-husky-golden-samoyed-binh-thanh/"><img src="../images/bai-tam-cho-lon-husky.jpg" alt="Tắm chó lớn Husky Golden Samoyed Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Spa Chó Lớn · 15–25kg</span><h2>Tắm chó lớn Husky, Golden, Samoyed Bình Thạnh</h2><p>Bảng giá 8 mốc tới 25kg (430k–550k), sấy tay khô tận chân lông kép tránh hôi ẩm.</p></div></a>
<a class="blog-card" href="./cao-long-meo-binh-thanh-gia-bao-nhieu/"><img src="../images/bai-cao-long-meo.jpg" alt="Cạo lông mèo Bình Thạnh giá bao nhiêu" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Spa Mèo · Cạo Lông</span><h2>Cạo lông mèo Bình Thạnh giá bao nhiêu?</h2><p>Combo tắm + cạo mèo 250k–380k tại khu riêng yên tĩnh, tông đơ êm giữ độ dài an toàn.</p></div></a>
<a class="blog-card" href="./tam-meo-anh-long-ngan-long-dai-het-nhon-duoi/"><img src="../images/bai-tam-meo-anh-nhon-duoi.jpg" alt="Tắm mèo Anh lông ngắn lông dài sạch nhờn đuôi" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Spa Mèo · ALN / ALD</span><h2>Tắm mèo Anh lông ngắn, lông dài sạch nhờn đuôi</h2><p>Xử lý bết dầu gốc đuôi, giảm rụng lông và sấy tay 100% không stress từ 160k–270k.</p></div></a>
<a class="blog-card" href="./vat-tuyen-hoi-cho-khi-nao-can/"><img src="../images/bai-vat-tuyen-hoi-cho.jpg" alt="Vắt tuyến hôi cho chó tại Bình Thạnh" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chăm Sóc Chó · Vệ Sinh</span><h2>Vắt tuyến hôi cho chó: khi nào cần &amp; lưu ý an toàn</h2><p>4 dấu hiệu chó đầy tuyến hôi và lưu ý bước vắt tuyến hôi đã bao gồm sẵn trong gói tắm.</p></div></a>
<a class="blog-card" href="./cua-hang-thu-cung-pet-shop-binh-thanh-thuc-an-phu-kien/"><img src="../images/pet-real-77.jpg" alt="Cửa hàng thú cưng Pet Shop Bình Thạnh mở đến 21h" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Pet Shop · Bình Thạnh</span><h2>Cửa hàng thú cưng &amp; Pet Shop Bình Thạnh mở đến 21h</h2><p>Bảng giá công khai 10 món thiết yếu: Royal Canin 185k, SmartHeart 240k, Whiskas 32k, SOS 195k.</p></div></a>
<a class="blog-card" href="./tieu-chuan-chon-khach-san-thu-cung-binh-thanh-an-toan/"><img src="../images/pet-real-78.jpg" alt="6 Tiêu chuẩn chọn Khách sạn thú cưng Bình Thạnh an toàn" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Pet Hotel 24/7 · Tiêu chuẩn</span><h2>6 Tiêu chuẩn chọn Khách sạn thú cưng Bình Thạnh an toàn</h2><p>Phòng riêng tách mèo, máy lạnh 24/24, trực đêm 24/7 và quay video Zalo mỗi ngày từ 100k.</p></div></a>
</div></section>
<section id="chung-cu"><h2>Cẩm Nang Riêng Cho Cư Dân Chung Cư Bình Thạnh &amp; Phú Nhuận (4–9 Phút)</h2><div class="blog-grid">
<a class="blog-card" href="./tam-cho-meo-cu-dan-vinhomes-central-park-landmark-81/"><img src="../images/bai-condo-vinhomes.jpg" alt="Tắm chó mèo cư dân Vinhomes Central Park Landmark 81" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chung Cư · Vinhomes Central Park</span><h2>Tắm Chó Mèo Cư Dân Vinhomes Central Park &amp; Landmark 81</h2><p>Lộ trình 7–9 phút dễ dừng ô tô đón trả chó lớn tới 25kg, sấy tay 100% và Pet Hotel 24/7.</p></div></a>
<a class="blog-card" href="./spa-tam-cho-meo-saigon-pearl-the-manor-sunwah-pearl/"><img src="../images/bai-condo-saigon-pearl.jpg" alt="Spa tắm chó mèo Saigon Pearl The Manor Sunwah Pearl" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chung Cư · Nguyễn Hữu Cảnh</span><h2>Spa Tắm Chó Mèo Saigon Pearl, The Manor &amp; Sunwah Pearl</h2><p>Khu tắm mèo sấy tay ion riêng biệt không lồng sấy từ 160k, chỉ 6–8 phút qua Ngô Tất Tố – Bạch Đằng.</p></div></a>
<a class="blog-card" href="./tam-cat-tia-cho-meo-city-garden-soho-premier-wilton-tower/"><img src="../images/bai-condo-city-garden.jpg" alt="Tắm và cắt tỉa chó mèo City Garden Wilton Tower Soho Premier" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chung Cư · Hàng Xanh – D1</span><h2>Tắm &amp; Cắt Tỉa Chó Mèo City Garden, Wilton Tower, Soho</h2><p>Chỉ 5–6 phút sang 27 Võ Trường Toản, giá cắt tỉa 2026 minh bạch 290k–850k theo cân nặng.</p></div></a>
<a class="blog-card" href="./spa-gui-cho-meo-richmond-city-saigonres-plaza-nguyen-xi/"><img src="../images/bai-condo-richmond.jpg" alt="Spa và gửi chó mèo Richmond City Saigonres Plaza Nguyễn Xí" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chung Cư · Nguyễn Xí – Chu Văn An</span><h2>Spa &amp; Gửi Chó Mèo Richmond City, Saigonres Plaza Nguyễn Xí</h2><p>Hướng dẫn đi nhánh Chu Văn An tránh kẹt Đinh Bộ Lĩnh, tắm tới 21h và Hotel gửi dài ngày giảm 5–8%.</p></div></a>
<a class="blog-card" href="./spa-tam-cho-meo-botanic-towers-orchard-garden-phan-xich-long/"><img src="../images/bai-condo-botanic.jpg" alt="Spa tắm chó mèo Botanic Towers Orchard Garden Miếu Nổi" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Chung Cư · Phú Nhuận – Miếu Nổi</span><h2>Spa Tắm Chó Mèo Botanic Towers, Orchard Garden, Miếu Nổi</h2><p>Chỉ 1 trục thẳng Phan Đăng Lưu 4–6 phút sang Lumi Pet: tắm chó 140k, tắm mèo 160k, cắt tỉa 290k.</p></div></a>
</div></section>
<section id="english-expat"><h2>Expat Pet Care Guides (English · Binh Thanh · Thao Dien · HCMC)</h2><div class="blog-grid">
<a class="blog-card" href="./pet-shop-food-accessories-delivery-binh-thanh-thao-dien/"><img src="../images/pet-real-72.jpg" alt="Expat pet shop Ho Chi Minh City kibble pate shampoo and accessories" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Expat EN · Pet Shop</span><h2>Pet Shop Ho Chi Minh: Royal Canin, SmartHeart &amp; Delivery</h2><p>In-stock dog/cat kibble, Whiskas pate, Keratin SOS shampoo &amp; harnesses open daily until 21:00 near Thao Dien.</p></div></a>
<a class="blog-card" href="./expat-pet-care-vinhomes-saigon-pearl-thao-dien-guide/"><img src="../images/pet-real-73.jpg" alt="Expat pet grooming and 24/7 hotel near Vinhomes Central Park Saigon Pearl Thao Dien" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Expat EN · Vinhomes &amp; Thao Dien</span><h2>Expat Guide: Grooming &amp; Hotel Near Vinhomes &amp; Thao Dien</h2><p>Grab routes (5–12 mins), transparent VND pricing without markups &amp; 100% hand-dried coat safety.</p></div></a>
<a class="blog-card" href="./hand-dried-cat-grooming-separate-cat-hotel-saigon/"><img src="../images/pet-real-74.jpg" alt="Stress-free cat grooming and separate quiet cat hotel in Ho Chi Minh City" loading="lazy"><div class="blog-card-body"><span class="blog-card-tag">Expat EN · Cat Care</span><h2>Cat Grooming (100% Hand-Dried) &amp; Separate Cat Hotel HCMC</h2><p>Quiet dog-free wing, zero cage dryers, tail-grease wash from 160k &amp; private A/C cat cabins from 100k/day.</p></div></a>
</div></section>`;

html = html.replace(/<section><h2>Mới cập nhật[\s\S]*?<\/div><\/section>(?:\s*<section id="chung-cu">[\s\S]*?<\/div><\/section>)?(?:\s*<section id="english-expat">[\s\S]*?<\/div><\/section>)?/, newCards);
fs.writeFileSync(BLOG_INDEX, html, 'utf8');
console.log('Updated public/bai-viet/index.html');

// 2. Rebuild public/sitemap.xml cleanly (only indexable URLs, real lastmod, zero noindex scaled pages)
const coreUrls = [
  { loc: `${ORIGIN}/`, priority: '1.0', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/tam-meo-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/grooming-cho-meo-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/khach-san-thu-cung-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/gui-cho-meo-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/khach-san-cho-meo-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/pet-shop-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/khach-san-thu-cung-tet-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-cho-meo-don-noel-tet-binh-thanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/bang-gia-spa-thu-cung/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-gia-dinh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/tam-cho-phuong-gia-dinh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/tam-meo-phuong-gia-dinh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/cat-tia-long-cho-phuong-gia-dinh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/khach-san-thu-cung-phuong-gia-dinh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-binh-thanh/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-binh-loi-trung/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-thanh-my-tay/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-binh-quoi/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-cau-kieu-phu-nhuan/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-duc-nhuan-phu-nhuan/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-phu-nhuan/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-tan-dinh-quan-1/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-sai-gon-quan-1/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-hanh-thong-go-vap/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-an-nhon-go-vap/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-phuong-an-khanh-thao-dien/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-quan-phu-nhuan/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-quan-1/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-quan-go-vap/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-quan-2-thao-dien/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-gan-cho-ba-chieu-vo-truong-toan/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/tam-cho-meo-gan-cho-ba-chieu/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/tam-cho-meo-gan-phan-xich-long-mieu-noi/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/tam-cho-meo-gan-vinhomes-hang-xanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-gan-cho-thi-nghe-van-thanh-thanh-da/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/spa-thu-cung-xo-viet-nghe-tinh-hutech-hang-xanh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/dat-lich/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/dat-phong/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${ORIGIN}/gioi-thieu/`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${ORIGIN}/lien-he/`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${ORIGIN}/bai-viet/`, priority: '0.85', changefreq: 'weekly' },
  { loc: `${ORIGIN}/en/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/pet-grooming-binh-thanh-thao-dien/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/pet-hotel-saigon-ho-chi-minh/`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${ORIGIN}/pet-shop-ho-chi-minh/`, priority: '0.95', changefreq: 'weekly' },
];

const blogDir = path.join(PUBLIC_DIR, 'bai-viet');
const blogSlugs = fs
  .readdirSync(blogDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

const blogUrls = [];
let excludedNoindex = 0;

for (const slug of blogSlugs) {
  const indexPath = path.join(blogDir, slug, 'index.html');
  if (!fs.existsSync(indexPath)) continue;
  const content = fs.readFileSync(indexPath, 'utf8');
  if (content.includes('content="noindex')) {
    excludedNoindex++;
    continue;
  }
  const isNewFlagship = [
    'spa-tam-cho-meo-truc-phan-dang-luu-bach-dang-le-van-duyet',
    'spa-gui-cho-meo-truc-dinh-bo-linh-xo-viet-nghe-tinh-chu-van-an',
    'tam-cho-meo-truc-no-trang-long-le-quang-dinh-phan-van-tri',
    'spa-khach-san-cho-meo-nguyen-huu-canh-dien-bien-phu-vinhomes',
    'spa-cho-meo-phan-xich-long-hai-ba-trung-dinh-tien-hoang',
    'cat-tia-long-poodle-binh-thanh-gia-bao-nhieu',
    'go-roi-long-cho-meo-bi-bet-sat-da-binh-thanh',
    'tam-cho-bi-nam-ve-ran-viem-da-luu-y-an-toan',
    'cho-meo-con-may-thang-di-spa-duoc-bao-lau-tam-1-lan',
    'tam-cat-tia-cho-bichon-shih-tzu-maltese-binh-thanh',
    'dat-lich-spa-cat-tia-cho-meo-can-tet-binh-thanh',
    'gui-cho-meo-dip-noel-tet-duong-lich-binh-thanh',
    'khao-sat-bang-gia-spa-thu-cung-binh-thanh-2026',
    'spa-cho-meo-mo-cua-toi-binh-thanh',
    'spa-meo-khong-dung-long-say-binh-thanh',
    'gui-meo-cho-dip-tet-binh-thanh',
    'cat-tia-long-corgi-mong-dao-binh-thanh',
    'cat-tia-long-phoc-soc-pomeranian-binh-thanh',
    'tam-cho-lon-husky-golden-samoyed-binh-thanh',
    'cao-long-meo-binh-thanh-gia-bao-nhieu',
    'tam-meo-anh-long-ngan-long-dai-het-nhon-duoi',
    'vat-tuyen-hoi-cho-khi-nao-can',
    'tam-cho-meo-cu-dan-vinhomes-central-park-landmark-81',
    'spa-tam-cho-meo-saigon-pearl-the-manor-sunwah-pearl',
    'tam-cat-tia-cho-meo-city-garden-soho-premier-wilton-tower',
    'spa-gui-cho-meo-richmond-city-saigonres-plaza-nguyen-xi',
    'spa-tam-cho-meo-botanic-towers-orchard-garden-phan-xich-long',
    'pet-shop-food-accessories-delivery-binh-thanh-thao-dien',
    'expat-pet-care-vinhomes-saigon-pearl-thao-dien-guide',
    'hand-dried-cat-grooming-separate-cat-hotel-saigon',
    'cua-hang-thu-cung-pet-shop-binh-thanh-thuc-an-phu-kien',
    'tieu-chuan-chon-khach-san-thu-cung-binh-thanh-an-toan',
    'danh-gia-thuc-te-khach-hang-lumi-pet-binh-thanh',
    'quy-chuan-ve-sinh-khu-khuan-uv-say-tay-lumi-pet',
    'mot-ngay-thuc-te-tai-khach-san-thu-cung-lumi-pet-24-7',
  ].includes(slug);

  blogUrls.push({
    loc: `${ORIGIN}/bai-viet/${slug}/`,
    priority: isNewFlagship ? '0.85' : '0.7',
    changefreq: 'monthly',
  });
}

const allUrls = [...coreUrls, ...blogUrls];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
  .map(
    (u) =>
      `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  )
  .join('\n')}\n</urlset>\n`;

fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
console.log(`Rebuilt public/sitemap.xml: ${allUrls.length} indexable URLs (${excludedNoindex} consolidated noindex scaled pages cleanly excluded).`);
