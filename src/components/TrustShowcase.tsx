/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, CheckCircle2, Clock3, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Star, X } from 'lucide-react';

interface TrustShowcaseProps {
  onOpenBooking: (type: 'spa' | 'hotel') => void;
  onViewPricing: () => void;
}

const MAPS_URL = 'https://www.google.com/maps/place/?q=place_id:ChIJQQ1vLgApdTERzUEEgAktmsg';

const TEN_STEPS = [
  { step: '01', title: 'Làm quen tâm lý', desc: 'Vuốt ve nhẹ nhàng 3–5 phút để bé quen mùi và bớt lo lắng.' },
  { step: '02', title: 'Kiểm tra da & lông', desc: 'Soi tình trạng rối, da nhạy cảm để chọn dòng sữa tắm phù hợp.' },
  { step: '03', title: 'Chải lông chết & mắt', desc: 'Tách lông rụng sơ bộ, lau sạch ghèn mắt và vùng quanh miệng.' },
  { step: '04', title: 'Cắt & mài tròn móng', desc: 'Bấm chuẩn không phạm tủy, dũa bo tròn không cào xước (0đ).' },
  { step: '05', title: 'Nhổ lông & vệ sinh tai', desc: 'Làm sạch ống tai và khử mùi hôi tai nhẹ nhàng (0đ).' },
  { step: '06', title: 'Cạo bàn chân & bụng', desc: 'Cạo gọn đệm chân chống trượt, bụng dưới & hậu môn (0đ).' },
  { step: '07', title: 'Vắt tuyến hôi sạch sâu', desc: 'Xử lý tuyến hôi phòng viêm và khử mùi đặc trưng ở chó (0đ).' },
  { step: '08', title: 'Tắm xả 2 lần thảo dược', desc: 'Nước ấm 37–39°C, sữa tắm pH cân bằng kèm massage thư giãn.' },
  { step: '09', title: 'Thợ sấy tay 100%', desc: 'Máy sấy ion giảm ồn kết hợp chải bông tơi tận chân lông.' },
  { step: '10', title: 'Xịt dưỡng & bàn giao', desc: 'Xịt dưỡng mượt lông và trao đổi tình trạng da lông với ba mẹ.' },
];

const COMPARISON_ROWS = [
  {
    criteria: 'Công nghệ sấy khô',
    lumi: '100% thợ sấy tay máy ion giảm ồn — an toàn cho mèo & giống mũi ngắn',
    other: 'Nhốt lồng sấy nhiệt kín dễ gây hoảng loạn, sốc nhiệt',
  },
  {
    criteria: 'Khử khuẩn dụng cụ',
    lumi: 'Sát khuẩn lược, kéo, tông đơ bằng tia UV giữa mỗi ca · khăn riêng từng bé',
    other: 'Dùng nối tiếp giữa nhiều bé, nguy cơ lây chéo nấm/ve',
  },
  {
    criteria: 'Chi phí cắt móng, tai, tuyến hôi',
    lumi: 'Đã bao gồm 0đ trọn gói · Báo trước 100% nếu có phụ thu gỡ rối',
    other: 'Tính lẻ từng mục thêm 150k–190k khi thanh toán',
  },
  {
    criteria: 'Không gian cho mèo',
    lumi: 'Khu tắm & phòng Hotel riêng tách biệt hoàn toàn tiếng chó sủa',
    other: 'Tắm và nhốt chuồng sát khu chó làm mèo bỏ ăn, stress',
  },
  {
    criteria: 'Chăm sóc Hotel qua đêm',
    lumi: 'Nhân viên trực 24/7, máy lạnh 24/24, quay video Zalo gửi mỗi ngày',
    other: 'Khóa cửa bỏ trống ban đêm hoặc chỉ gửi 1 ảnh ngày đầu',
  },
  {
    criteria: 'Kiểm chứng trước khi gửi',
    lumi: 'Mời ba mẹ ghé 27 Võ Trường Toản tham quan trực tiếp 08:00–21:00',
    other: 'Đóng kín khu làm việc, không cho khách xem không gian thực',
  },
];

const GALLERY_ITEMS = [
  { src: '/images/vn-bath-dog.jpg', tag: 'Spa 10 bước · 140k', title: 'Tắm xả thảo dược & sấy tay 100%', sub: 'Sạch sâu tận chân lông, thơm lâu' },
  { src: '/images/vn-spa-cat.jpg', tag: 'Khu mèo riêng · 160k', title: 'Tắm mèo khu yên tĩnh tách chó', sub: 'Máy sấy ion êm, hạn chế stress' },
  { src: '/images/bai-cat-tia-poodle.jpg', tag: 'Grooming · 290k', title: 'Cắt tỉa Poodle phom Teddy tròn xinh', sub: 'Chải bông đều, giữ dáng 4–5 tuần' },
  { src: '/images/bai-corgi-mong-dao.jpg', tag: 'Tạo kiểu · 360k', title: 'Tỉa kéo giữ lớp lông kép Corgi', sub: 'Mông đào gọn gàng, bảo vệ da' },
  { src: '/images/vn-hotel-cabins.jpg', tag: 'Hotel 24/7 · 100k', title: 'Phòng kính riêng máy lạnh 24/24', sub: 'Khử khuẩn mỗi ngày · Video Zalo' },
  { src: '/images/pet-real-80.jpg', tag: 'Mèo Anh · 4,9★', title: 'Mèo sạch nhờn đuôi, lông mượt bồng', sub: 'Khách Bình Thạnh tắm định kỳ' },
  { src: '/images/pet-real-82.jpg', tag: 'Cat Hotel 24/7', title: 'Cabin mèo riêng khay cát sạch sẽ', sub: 'Yên tĩnh tuyệt đối cho hoàng thượng' },
  { src: '/images/vn-pet-shop.jpg', tag: 'Pet Shop · Từ 19k', title: 'Hạt Royal Canin, Pate & Phụ kiện', sub: 'Mở tới 21:00 · Giá niêm yết công khai' },
];

const TRAVEL_TIMES = [
  { area: 'Chợ Bà Chiểu / ĐH Mỹ Thuật', time: '2 phút (~300m)' },
  { area: 'Phan Xích Long / KDC Miếu Nổi', time: '4 – 5 phút' },
  { area: 'Cầu Bông / Đa Kao / Tân Định (Q.1)', time: '5 – 6 phút' },
  { area: 'Saigon Pearl / The Manor / Sunwah', time: '6 – 8 phút' },
  { area: 'Vinhomes Central Park / Landmark 81', time: '7 – 9 phút' },
  { area: 'Thảo Điền (Q.2 / TP. Thủ Đức)', time: '10 – 12 phút' },
];

export function TrustStandardsStrip({ onViewPricing }: { onViewPricing: () => void }) {
  return (
    <section aria-label="5 Cam kết uy tín đã kiểm chứng tại Lumi Pet" className="bg-white border-b border-orange-100 py-7 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-50/90 hover:bg-amber-100/70 border border-amber-200 rounded-2xl p-3.5 text-center transition-all hover:-translate-y-0.5 block"
          >
            <div className="text-sm font-black text-amber-800">⭐ 4,9★ · 187 Đánh giá</div>
            <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">181 lượt 5★ thật trên Google Maps</div>
          </a>
          <div className="bg-orange-50/80 border border-orange-200/80 rounded-2xl p-3.5 text-center">
            <div className="text-sm font-black text-orange-800">🌬️ 100% Thợ Sấy Tay</div>
            <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">Tuyệt đối không dùng lồng sấy nhiệt</div>
          </div>
          <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-3.5 text-center">
            <div className="text-sm font-black text-emerald-800">🧼 Khử Khuẩn UV Mỗi Ca</div>
            <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">Tiệt trùng kéo, tông đơ &amp; cabin</div>
          </div>
          <div className="bg-sky-50/80 border border-sky-200/80 rounded-2xl p-3.5 text-center">
            <div className="text-sm font-black text-sky-800">🐱 Khu Mèo Tách Chó</div>
            <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">Tắm &amp; Hotel yên tĩnh, giảm stress</div>
          </div>
          <button
            type="button"
            onClick={onViewPricing}
            className="bg-teal-50/80 hover:bg-teal-100/70 border border-teal-200/80 rounded-2xl p-3.5 text-center col-span-2 sm:col-span-1 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="text-sm font-black text-teal-800">💎 Giá Trọn Gói 0đ Phí Ẩn</div>
            <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">Gồm móng, tai, tuyến hôi · Xem giá →</div>
          </button>
        </div>
      </div>
    </section>
  );
}

export function TrustShowcase({ onOpenBooking, onViewPricing }: TrustShowcaseProps) {
  return (
    <>
      {/* 10-Step Transparent Spa Process + Real Comparison Table */}
      <section className="py-16 bg-gradient-to-b from-white via-[#fffaf3] to-white px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* 10-Step Process */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full mb-2.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Minh bạch từng thao tác · Không phát sinh phí lẻ
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display leading-tight">
                  Quy Trình Spa 10 Bước Chuẩn An Toàn <span className="text-orange-500">Tại Lumi Pet</span>
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Mọi gói tắm từ <strong>140.000đ (chó)</strong> và <strong>160.000đ (mèo)</strong> đều thực hiện trọn vẹn 10 bước dưới đây — các hạng mục thường bị tính lẻ (~190.000đ ngoài thị trường) đều đã bao gồm <strong>0đ</strong>.
                </p>
              </div>
              <a
                href="/bai-viet/quy-chuan-ve-sinh-khu-khuan-uv-say-tay-lumi-pet/"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 hover:text-orange-700 bg-orange-50 border border-orange-200 px-4 py-2.5 rounded-xl shrink-0 w-fit"
              >
                Xem chi tiết quy chuẩn UV &amp; Sấy tay →
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {TEN_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl border border-orange-100 p-4 shadow-xs hover:shadow-md hover:border-orange-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white text-xs font-black shadow-xs">
                      {item.step}
                    </span>
                    {['04', '05', '06', '07'].includes(item.step) && (
                      <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        Đã gồm 0đ
                      </span>
                    )}
                    {item.step === '09' && (
                      <span className="text-[10px] font-black text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">
                        Không lồng sấy
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Side-by-Side Comparison Card */}
          <div className="rounded-[32px] bg-white border border-orange-200/80 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 text-white px-6 py-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block text-[11px] font-black uppercase tracking-widest text-amber-300 mb-1">
                  So sánh thực tế để ba mẹ an tâm chọn đúng nơi
                </span>
                <h2 className="text-xl sm:text-3xl font-black font-display">
                  Khác Biệt Của Lumi Pet So Với Tiệm Tự Phát Giá Rẻ
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking('spa')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-colors cursor-pointer shrink-0 w-fit"
              >
                Đặt lịch trải nghiệm ngay →
              </button>
            </div>

            <div className="divide-y divide-orange-100">
              <div className="hidden md:grid grid-cols-12 bg-orange-50/70 px-8 py-3 text-xs font-black uppercase tracking-wider text-slate-600">
                <div className="col-span-3">Tiêu chí kiểm tra</div>
                <div className="col-span-5 text-emerald-700">✓ Tiêu chuẩn bắt buộc tại Lumi Pet (27 Võ Trường Toản)</div>
                <div className="col-span-4 text-rose-600">✕ Tiệm tự phát / làm nhanh giá rẻ</div>
              </div>
              {COMPARISON_ROWS.map((row, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 sm:px-8 items-center text-xs sm:text-sm">
                  <div className="md:col-span-3 font-extrabold text-slate-900">{row.criteria}</div>
                  <div className="md:col-span-5 flex items-start gap-2 text-slate-700 font-semibold bg-emerald-50/60 md:bg-transparent p-2.5 md:p-0 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{row.lumi}</span>
                  </div>
                  <div className="md:col-span-4 flex items-start gap-2 text-slate-500 bg-rose-50/40 md:bg-transparent p-2.5 md:p-0 rounded-xl">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.other}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rich 8-Photo Showcase Gallery */}
      <section className="py-14 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-orange-500 text-xs font-black uppercase tracking-widest block mb-1.5">
                Không gian &amp; Dịch vụ tại 27 Võ Trường Toản
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
                Boss Sạch Thơm &amp; Thư Giãn Tại <span className="text-orange-500">Lumi Pet</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onViewPricing}
                className="px-4 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-extrabold cursor-pointer transition-colors"
              >
                Xem full bảng giá 2026–2027
              </button>
              <a
                href="/bai-viet/mot-ngay-thuc-te-tai-khach-san-thu-cung-lumi-pet-24-7/"
                className="px-4 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 text-xs font-extrabold transition-colors"
              >
                Nhật ký 1 ngày tại Hotel 24/7 →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {GALLERY_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-orange-100 bg-white transition-all"
              >
                <div className="relative h-40 sm:h-52 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/15 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[10px] font-black shadow-xs">
                    {item.tag}
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <div className="text-xs sm:text-sm font-black leading-snug">{item.title}</div>
                    <div className="text-[10px] sm:text-xs text-orange-200 font-semibold mt-0.5">{item.sub}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function VerifiedVisitUsSection({ onOpenBooking }: { onOpenBooking: (type: 'spa' | 'hotel') => void }) {
  return (
    <section className="py-16 bg-gradient-to-b from-[#fffaf3] to-white px-4 border-t border-orange-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Store Verification Card */}
          <div className="lg:col-span-6 bg-white rounded-[32px] border border-orange-200/80 p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-black uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Cửa hàng thực tế · Mời ghé xem trước khi gửi
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display leading-tight">
                Ghé Tham Quan Trực Tiếp Lumi Pet Tại 27 Võ Trường Toản
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Ba mẹ hoàn toàn có thể ghé trực tiếp cửa hàng để xem khu tắm sấy tay 100%, tủ khử khuẩn UV và phòng kính Khách sạn tách riêng mèo trước khi quyết định đặt lịch cho bé.
              </p>

              <div className="mt-5 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-slate-700">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span><strong>Địa chỉ:</strong> 27 Võ Trường Toản, Phường Gia Định (Phường 2, Bình Thạnh cũ), TP.HCM · Có chỗ đậu xe máy &amp; dừng ô tô tiện lợi.</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-700">
                  <Clock3 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span><strong>Giờ mở cửa:</strong> Quầy Spa &amp; Pet Shop <strong>08:00 – 21:00</strong> hằng ngày (kể cả T7, CN · nhận ca tắm cuối 19:30). Khu Pet Hotel có nhân viên <strong>trực 24/7</strong>.</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Ranh giới chuyên môn minh bạch:</strong> Lumi Pet là trung tâm Spa, Grooming, Khách sạn thú cưng 24/7 và Pet Shop — <em>không phải phòng khám hay bệnh viện thú y</em>.</span>
                </div>
              </div>

              {/* Quick Travel Time Pills */}
              <div className="mt-5 pt-4 border-t border-orange-100">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2.5">
                  Thời gian di chuyển thực tế từ các khu vực lân cận:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {TRAVEL_TIMES.map((t, idx) => (
                    <div key={idx} className="bg-orange-50/60 border border-orange-100 rounded-xl px-3 py-2 text-[11px]">
                      <span className="block font-extrabold text-slate-800 truncate">{t.area}</span>
                      <span className="block text-orange-600 font-bold">{t.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking('spa')}
                className="flex-1 min-w-[150px] bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md transition-colors cursor-pointer text-center"
              >
                Đặt lịch ngay
              </button>
              <a
                href="https://zalo.me/0989979675"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-black text-xs sm:text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Zalo 0989 979 675
              </a>
              <a
                href="tel:0989979675"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white hover:bg-orange-50 text-slate-800 border border-orange-200 font-black text-xs sm:text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-orange-500" /> Gọi tiệm
              </a>
            </div>
          </div>

          {/* Right Live Interactive Google Maps Card */}
          <div className="lg:col-span-6 bg-white rounded-[32px] border border-orange-200/80 p-3 shadow-md flex flex-col">
            <div className="flex items-center justify-between px-3 py-2.5 mb-2">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span className="text-xs sm:text-sm font-black text-slate-900">Lumi Pet Shop – 27 Võ Trường Toản (4,9★ · 187 đánh giá)</span>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-extrabold text-orange-600 hover:underline shrink-0"
              >
                Mở bản đồ →
              </a>
            </div>
            <div className="flex-1 min-h-[320px] sm:min-h-[380px] rounded-[24px] overflow-hidden border border-slate-100 bg-slate-50">
              <iframe
                title="Bản đồ chỉ đường Lumi Pet 27 Võ Trường Toản, Phường Gia Định, Bình Thạnh"
                src="https://maps.google.com/maps?q=Lumi%20Pet%2027%20V%C3%B5%20Tr%C6%B0%E1%BB%9Dng%20To%E1%BA%A3n%20B%C3%ACnh%20Th%E1%BA%A1nh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
