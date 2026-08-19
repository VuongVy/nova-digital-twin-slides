import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import React from 'react';

// Frame imports — mapped by actual content
import frame003 from './assets/frame_003.jpg';
import frame004 from './assets/frame_004.jpg';
import frame005 from './assets/frame_005.jpg';
import frame006 from './assets/frame_006.jpg';
import frame008 from './assets/frame_008.jpg';
import frame009 from './assets/frame_009.jpg';
import frame010 from './assets/frame_010.jpg';
import frame011 from './assets/frame_011.jpg';
import frame012 from './assets/frame_012.jpg';
import frame013 from './assets/frame_013.jpg';
import frame014 from './assets/frame_014.jpg';
import frame017 from './assets/frame_017.jpg';
import frame018 from './assets/frame_018.jpg';
import frame019 from './assets/frame_019.jpg';
import novaFilter from './assets/nova_filter.jpg';
import novaWalkthrough from './assets/nova_walkthrough.jpg';
import hatang from './assets/HaTang.png';
import logoNova from './assets/logo-nova.svg';

// ─── NOVALAND BRAND DESIGN SYSTEM ───
export const design: DesignSystem = {
  palette: {
    bg: '#0A0F1A',
    text: '#E2E8F0',
    accent: '#8DC63F',
  },
  fonts: {
    display: '"Space Grotesk", "Inter", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
  },
  typeScale: {
    hero: 96,
    body: 32,
  },
  radius: 16,
};

// ─── TOKEN PALETTE ───
const c = {
  bg: '#0A0F1A',
  surface: '#111827',
  surfaceContainer: '#1A2236',
  surfaceHigh: '#1F2A40',
  novaBlue: '#354772',
  novaBlueLight: '#4A6399',
  novaBlueBright: '#6B8DD4',
  novaGreen: '#8DC63F',
  novaGreenLight: '#A5D862',
  novaGold: '#C8A951',
  novaGoldLight: '#DFC577',
  text: '#E2E8F0',
  textMuted: '#94A3B8',
  outline: '#334155',
  outlineSubtle: 'rgba(51, 65, 85, 0.4)',
  success: '#8DC63F',
  warning: '#C8A951',
  error: '#E5534B',
  info: '#4A6399',
};

// ─── SHARED STYLES ───
const page: React.CSSProperties = {
  width: '100%',
  height: '100%',
  background: c.bg,
  color: c.text,
  fontFamily: 'var(--osd-font-body)',
  letterSpacing: '-0.01em',
  overflow: 'hidden',
  position: 'relative',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
};

const Brand: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <img src={logoNova} alt="Novaland" style={{ height: 28, width: 'auto' }} />
    <div style={{ width: 1, height: 20, background: c.outline }} />
    <span style={{ color: c.novaGold, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
      {label}
    </span>
  </div>
);

const Card: React.FC<{ title: string; desc: string; accent?: string }> = ({ title, desc, accent = c.novaBlueBright }) => (
  <div
    style={{
      padding: '14px 16px',
      borderRadius: 10,
      background: c.surfaceContainer,
      border: `1px solid ${c.outlineSubtle}`,
      borderLeft: `3px solid ${accent}`,
    }}
  >
    <h4 style={{ margin: '0 0 3px 0', fontSize: 18, color: c.text, fontWeight: 600, fontFamily: 'var(--osd-font-display)' }}>
      {title}
    </h4>
    <p style={{ margin: 0, fontSize: 15, color: c.textMuted, lineHeight: 1.45 }}>{desc}</p>
  </div>
);

const PageNum: React.FC<{ n: number; total: number }> = ({ n, total }) => (
  <span style={{ fontSize: 18, color: c.textMuted, fontFamily: 'var(--osd-font-display)', fontWeight: 500 }}>
    {String(n).padStart(2, '0')} / {String(total).padStart(2, '0')}
  </span>
);

const TOTAL = 18;

// ─── GALLERY SLIDE (Full-screen single image) ───
const GallerySlide: React.FC<{
  src: string;
  alt: string;
  featureLabel: string;
  pageNum: number;
  objectFit?: 'cover' | 'contain';
}> = ({ src, alt, featureLabel, pageNum, objectFit = 'contain' }) => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label={featureLabel} />
      <PageNum n={pageNum} total={TOTAL} />
    </div>

    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflow: 'hidden',
        lineHeight: 0,
        background: c.surface,
      }}
    >
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit, display: 'block' }} />
    </div>
  </div>
);

// ═══════════════════════════════════════════════
// SLIDE 1 — BÌA
// ═══════════════════════════════════════════════
const CoverSlide: Page = () => (
  <div style={{ ...page, padding: '36px 60px' }}>
    {/* Ambient glow */}
    <div style={{ position: 'absolute', top: -120, right: -80, width: 750, height: 750, borderRadius: '50%', background: 'radial-gradient(circle, rgba(53,71,114,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', bottom: -180, left: -120, width: 650, height: 650, borderRadius: '50%', background: 'radial-gradient(circle, rgba(141,198,63,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, flex: 1, minHeight: 0, alignItems: 'center', position: 'relative', zIndex: 1 }}>
      {/* Trái */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 32 }}>
          <img src={logoNova} alt="Novaland" style={{ height: 90, width: 'auto' }} />
          <div style={{ width: 2, height: 50, background: c.outline }} />
          <span style={{ color: c.novaGold, fontSize: 20, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--osd-font-display)' }}>Sa Bàn Ảo Tương Tác</span>
        </div>

        <h1 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 84, fontWeight: 800, lineHeight: 1.05, margin: '0 0 24px 0', letterSpacing: '-0.03em' }}>
          <span style={{ color: c.text }}>Sa Bàn Ảo</span>
          <br />
          <span style={{ background: `linear-gradient(135deg, ${c.novaBlueBright} 0%, ${c.novaGreen} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Tương Tác
          </span>
        </h1>

        <p style={{ fontSize: 24, color: c.textMuted, lineHeight: 1.55, marginBottom: 32, maxWidth: 600 }}>
          Sa bàn số thời gian thực tại Sales Gallery — xoay, zoom, lọc căn, xem nắng, walkthrough —
          tất cả trên một nền tảng duy nhất.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {[
            { t: 'Sa bàn 3D', c: c.novaBlueBright },
            { t: 'Lọc căn hộ', c: c.novaGreen },
            { t: 'Mô phỏng nắng', c: c.novaGold },
            { t: 'Tham quan ảo', c: c.novaBlueLight },
            { t: 'Đồng bộ CRM', c: c.novaGreenLight },
          ].map((tag, i) => (
            <div key={i} style={{ padding: '9px 18px', borderRadius: 8, background: c.surfaceContainer, border: `1px solid ${c.outline}`, color: tag.c, fontSize: 18, fontWeight: 600 }}>
              {tag.t}
            </div>
          ))}
        </div>
      </div>

      {/* Phải — Hình full height */}
      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, minHeight: 0, borderRadius: 14, overflow: 'hidden', border: `1px solid ${c.outline}`, boxShadow: '0 16px 48px rgba(0,0,0,0.5)', lineHeight: 0 }}>
          <img src={frame005} alt="Sa bàn 3D" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>

        <div style={{ position: 'absolute', bottom: 16, left: -20, width: 220, borderRadius: 10, overflow: 'hidden', border: `2px solid ${c.novaGreen}`, boxShadow: '0 12px 28px rgba(0,0,0,0.7)', lineHeight: 0 }}>
          <img src={frame012} alt="Chi tiết căn hộ" style={{ width: '100%', height: 130, objectFit: 'cover', display: 'block' }} />
        </div>

        <div style={{ position: 'absolute', top: 10, right: 10, padding: '7px 16px', borderRadius: 8, background: 'rgba(10,15,26,0.88)', backdropFilter: 'blur(14px)', border: `1px solid ${c.novaGold}`, color: c.novaGold, fontWeight: 700, fontSize: 14, fontFamily: 'var(--osd-font-display)' }}>
          Unreal Engine 5
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════
// SLIDE 2 — TÍNH NĂNG 01: ĐIỀU HƯỚNG SA BÀN 3D (Intro)
// ═══════════════════════════════════════════════
const MasterplanIntro: Page = () => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label="Tính năng 01" />
      <PageNum n={2} total={TOTAL} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.5fr', gap: 32, flex: 1, minHeight: 0 }}>
      {/* Hình hero — 1 ảnh full */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: 14,
          overflow: 'hidden',
          border: `1px solid ${c.outline}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          background: c.surface,
          lineHeight: 0,
        }}
      >
        <img src={frame006} alt="Sa bàn toàn cảnh ven biển" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>

      {/* Nội dung */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <h2 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.15, fontFamily: 'var(--osd-font-display)' }}>
          Điều Hướng
          <br />
          <span style={{ color: c.novaGreen }}>Sa Bàn 3D</span>
        </h2>
        <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.5, margin: 0 }}>
          Xoay, zoom, nghiêng tự do toàn cảnh dự án. Nhấn vào từng tòa để xem chi tiết phân khu.
        </p>
        <Card title="Thao tác mượt mà" desc="Hỗ trợ cảm ứng Kiosk hoặc chuột. Xoay, zoom real-time không lag." accent={c.novaBlueBright} />
        <Card title="Nhận diện phân khu" desc="Tự động gắn nhãn từng tòa, khu tiện ích và giai đoạn phát triển." accent={c.novaGreen} />
        <Card title="Chuyển đổi dự án nhanh" desc="Nhảy giữa nhiều dự án trong cùng hệ sinh thái Novaland." accent={c.novaGold} />
      </div>
    </div>
  </div>
);

// SLIDE 3 — F01 Gallery: Hạ tầng giao thông
const MasterplanGallery1: Page = () => (
  <GallerySlide
    src={hatang}
    alt="Hạ tầng giao thông"
    featureLabel="Tính năng 01"
    pageNum={3}
  />
);

// SLIDE 4 — F01 Gallery: Nhãn từng tòa
const MasterplanGallery2: Page = () => (
  <GallerySlide
    src={frame005}
    alt="Nhãn từng tòa"
    featureLabel="Tính năng 01"
    pageNum={4}
  />
);

// ═══════════════════════════════════════════════
// SLIDE 5 — TÍNH NĂNG 02: QUẢN LÝ LỚP & TIỆN ÍCH (Intro)
// ═══════════════════════════════════════════════
const LayerIntro: Page = () => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label="Tính năng 02" />
      <PageNum n={5} total={TOTAL} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '0.5fr 1.5fr', gap: 32, flex: 1, minHeight: 0 }}>
      {/* Nội dung */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <h2 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.15, fontFamily: 'var(--osd-font-display)' }}>
          Quản Lý Lớp
          <br />
          <span style={{ color: c.novaBlueBright }}>&amp; Tiện Ích Xung Quanh</span>
        </h2>
        <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.5, margin: 0 }}>
          Bật/tắt lớp hạ tầng, trường học, bệnh viện, trung tâm thương mại.
          Tự động tính khoảng cách di chuyển đến từng điểm.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { name: 'Y tế', color: c.error },
            { name: 'Thương mại', color: c.novaGold },
            { name: 'Giáo dục', color: c.novaBlueBright },
            { name: 'Giao thông', color: c.novaGreen },
          ].map((cat, i) => (
            <div key={i} style={{ padding: '10px 12px', borderRadius: 8, background: c.surfaceContainer, border: `1px solid ${c.outline}`, display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
              <span style={{ fontSize: 15, fontWeight: 600, color: c.text }}>{cat.name}</span>
            </div>
          ))}
        </div>
        <Card title="Bán kính di chuyển" desc="Hiển thị vùng 5-10-15 phút đến sân bay, metro, trường quốc tế, bệnh viện." accent={c.novaGreen} />
      </div>

      {/* Hình hero — 1 ảnh full */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: 14,
          overflow: 'hidden',
          border: `1px solid ${c.outline}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          background: c.surface,
          lineHeight: 0,
        }}
      >
        <img src={frame008} alt="Tuyến giao thông + tiện ích" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </div>
  </div>
);

// SLIDE 6 — F02 Gallery: Phân khu với nhãn dự án
const LayerGallery1: Page = () => (
  <GallerySlide
    src={frame009}
    alt="Điều hướng phân khu với nhãn dự án"
    featureLabel="Tính năng 02"
    pageNum={6}
  />
);

// ═══════════════════════════════════════════════
// SLIDE 7 — TÍNH NĂNG 03: LỌC CĂN HỘ & GIỎ HÀNG (Intro)
// ═══════════════════════════════════════════════
const FilterIntro: Page = () => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label="Tính năng 03" />
      <PageNum n={7} total={TOTAL} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.5fr', gap: 32, flex: 1, minHeight: 0 }}>
      {/* Hình hero — 1 ảnh full */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: 14,
          overflow: 'hidden',
          border: `1px solid ${c.outline}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          background: c.surface,
          lineHeight: 0,
        }}
      >
        <img src={novaFilter} alt="Bộ lọc mặt bằng Novaland" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>

      {/* Nội dung */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <h2 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.15, fontFamily: 'var(--osd-font-display)' }}>
          Lọc Căn Hộ &amp;
          <br />
          <span style={{ color: c.novaGreen }}>Đồng Bộ Giỏ Hàng</span>
        </h2>
        <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.5, margin: 0 }}>
          Lọc theo diện tích, giá, loại căn, hướng, tầng. Click trực tiếp trên model 3D để xem chi tiết.
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { label: 'Còn trống', color: c.success },
            { label: 'Đã giữ', color: c.warning },
            { label: 'Đã bán', color: c.error },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '8px 4px', borderRadius: 8, background: `${s.color}15`, border: `1px solid ${s.color}`, textAlign: 'center' as const, fontSize: 13, fontWeight: 700, color: s.color }}>
              {s.label}
            </div>
          ))}
        </div>
        <Card title="Chi tiết từng căn" desc="Giá, diện tích, loại căn, tình trạng, nút xem mặt bằng và ảnh panorama." accent={c.novaGreen} />
        <Card title="So sánh song song" desc="Chọn nhiều căn để so sánh: giá, diện tích, tầng, hướng nhìn." accent={c.novaBlueBright} />
      </div>
    </div>
  </div>
);

// SLIDE 8 — F03 Gallery: Lọc căn hộ + chọn tầng
const FilterGallery1: Page = () => (
  <GallerySlide
    src={frame011}
    alt="Lọc căn hộ + chọn tầng"
    featureLabel="Tính năng 03"
    pageNum={8}
  />
);

// SLIDE 9 — F03 Gallery: Popup chi tiết căn 421
const FilterGallery2: Page = () => (
  <GallerySlide
    src={frame012}
    alt="Popup chi tiết căn 421"
    featureLabel="Tính năng 03"
    pageNum={9}
  />
);

// SLIDE 10 — F03 Gallery: So sánh 2 căn hộ
const FilterGallery3: Page = () => (
  <GallerySlide
    src={frame013}
    alt="So sánh 2 căn hộ"
    featureLabel="Tính năng 03"
    pageNum={10}
  />
);

// SLIDE 11 — F03 Gallery: Lớp phủ phân lô
const FilterGallery4: Page = () => (
  <GallerySlide
    src={frame014}
    alt="Lớp phủ phân lô theo màu"
    featureLabel="Tính năng 03"
    pageNum={11}
  />
);

// ═══════════════════════════════════════════════
// SLIDE 12 — TÍNH NĂNG 04: MÔ PHỎNG HƯỚNG NẮNG (Intro)
// ═══════════════════════════════════════════════
const SunlightIntro: Page = () => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label="Tính năng 04" />
      <PageNum n={12} total={TOTAL} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '0.5fr 1.5fr', gap: 32, flex: 1, minHeight: 0 }}>
      {/* Nội dung */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <h2 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.15, fontFamily: 'var(--osd-font-display)' }}>
          Mô Phỏng
          <br />
          <span style={{ color: c.novaGold }}>Hướng Nắng 24h</span>
        </h2>
        <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.5, margin: 0 }}>
          Kéo thanh trượt từ Sáng → Chiều tối để xem bóng đổ và ánh sáng tại mọi thời điểm.
        </p>
        {/* Thanh gradient */}
        <div style={{ padding: '12px 16px', borderRadius: 10, background: c.surfaceContainer, border: `1px solid ${c.outline}` }}>
          <div style={{ fontSize: 12, color: c.textMuted, marginBottom: 6, display: 'flex', justifyContent: 'space-between' }}>
            <span>SÁNG</span><span>TRƯA</span><span>CHIỀU TỐI</span>
          </div>
          <div style={{ height: 5, borderRadius: 3, background: `linear-gradient(90deg, ${c.novaBlue} 0%, ${c.novaGold} 45%, #E2E8F0 50%, ${c.novaGold} 65%, ${c.novaBlue} 100%)` }} />
        </div>
        <Card title="Bóng đổ chân thực" desc="Dựa trên vị trí địa lý thực tế, giúp khách đánh giá hướng nhà chính xác." accent={c.novaGold} />
        <Card title="Hiệu ứng thời tiết" desc="Chuyển đổi ngày nắng, hoàng hôn, ban đêm — trải nghiệm cinematic khi tư vấn." accent={c.novaGreenLight} />
      </div>

      {/* Hình hero — 1 ảnh full */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          borderRadius: 14,
          overflow: 'hidden',
          border: `1px solid ${c.outline}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          background: c.surface,
          lineHeight: 0,
        }}
      >
        <img src={frame017} alt="Toàn cảnh ban ngày" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </div>
  </div>
);

// SLIDE 13 — F04 Gallery: Buổi chiều 19:00
const SunlightGallery1: Page = () => (
  <GallerySlide
    src={frame018}
    alt="Buổi chiều 19:00"
    featureLabel="Tính năng 04"
    pageNum={13}
  />
);

// SLIDE 14 — F04 Gallery: Hoàng hôn
const SunlightGallery2: Page = () => (
  <GallerySlide
    src={frame019}
    alt="Hoàng hôn"
    featureLabel="Tính năng 04"
    pageNum={14}
  />
);

// ═══════════════════════════════════════════════
// SLIDE 15 — TÍNH NĂNG 05: THAM QUAN ẢO & BÓC MÁI (Intro)
// ═══════════════════════════════════════════════
const WalkthroughIntro: Page = () => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label="Tính năng 05" />
      <PageNum n={15} total={TOTAL} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.5fr', gap: 32, flex: 1, minHeight: 0 }}>
      {/* Hình hero — 1 ảnh full */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: 14,
          overflow: 'hidden',
          border: `1px solid ${c.outline}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          background: c.surface,
          lineHeight: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img src={novaWalkthrough} alt="Tham quan ảo Novaland" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
      </div>

      {/* Nội dung */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <h2 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.15, fontFamily: 'var(--osd-font-display)' }}>
          Tham Quan Ảo &amp;
          <br />
          <span style={{ color: c.novaBlueBright }}>Bóc Mái Tiện Ích</span>
        </h2>
        <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.5, margin: 0 }}>
          Bóc mái tòa nhà xem tiện ích từng tầng, hoặc bước vào walkthrough 3D như đang đứng tại dự án.
        </p>
        <Card title="Mổ xẻ tiện ích nội khu" desc="Gym, Pool, Sky Lounge, Terrace, Garden — bóc từng tầng cho khách thấy rõ bố trí." accent={c.novaBlueBright} />
        <Card title="Mặt cắt 3D chi tiết" desc="Xem bố trí phòng: Reading Area, Meeting Room, Whisky Bar — có nhãn ghi chú trực tiếp." accent={c.novaGreen} />
        <Card title="Tour tự động dẫn đường" desc="Kịch bản tour dẫn qua các highlight cho khách VIP, có thể tự do đi bất cứ lúc nào." accent={c.novaGold} />
      </div>
    </div>
  </div>
);

// SLIDE 16 — F05 Gallery: Bóc mái tiện ích rooftop
const WalkthroughGallery1: Page = () => (
  <GallerySlide
    src={frame003}
    alt="Bóc mái tiện ích rooftop"
    featureLabel="Tính năng 05"
    pageNum={16}
  />
);

// SLIDE 17 — F05 Gallery: Mặt cắt tầng 21
const WalkthroughGallery2: Page = () => (
  <GallerySlide
    src={frame004}
    alt="Mặt cắt tầng 21"
    featureLabel="Tính năng 05"
    pageNum={17}
  />
);

// ═══════════════════════════════════════════════
// SLIDE 18 — TÍNH NĂNG 06: NHÀ MẪU ẢO (Coming Soon)
// ═══════════════════════════════════════════════
const NhaMauIntro: Page = () => (
  <div style={{ ...page, padding: '28px 52px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <Brand label="Tính năng 06" />
      <PageNum n={18} total={TOTAL} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '0.5fr 1.5fr', gap: 32, flex: 1, minHeight: 0 }}>
      {/* Nội dung */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <h2 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.15, fontFamily: 'var(--osd-font-display)' }}>
          Nhà Mẫu
          <br />
          <span style={{ color: c.novaGold }}>Ảo Tương Tác</span>
        </h2>
        <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.5, margin: 0 }}>
          Bước vào nhà mẫu 3D ngay trên sa bàn — khách hàng trải nghiệm không gian sống thực tế
          mà không cần xây dựng nhà mẫu vật lý.
        </p>
        <Card title="Tham quan nội thất 3D" desc="Di chuyển tự do trong căn hộ: phòng khách, bếp, phòng ngủ — render chất lượng cinematic." accent={c.novaGold} />
        <Card title="Tuỳ chỉnh nội thất" desc="Thay đổi vật liệu, màu sơn, nội thất — giúp khách hình dung không gian theo ý thích." accent={c.novaGreen} />
        <Card title="Nhiều loại căn hộ" desc="Hỗ trợ nhiều layout: 1PN, 2PN, 3PN, Penthouse — chuyển đổi nhanh khi tư vấn." accent={c.novaBlueBright} />
      </div>

      {/* Hình hero — Coming Soon placeholder */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          borderRadius: 14,
          overflow: 'hidden',
          border: `1px solid ${c.outline}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          background: c.surface,
          lineHeight: 0,
        }}
      >
        <img src={frame010} alt="Nhà mẫu ảo" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.4) blur(2px)' }} />
        {/* Coming Soon overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              padding: '12px 32px',
              borderRadius: 12,
              background: 'rgba(10,15,26,0.7)',
              backdropFilter: 'blur(20px)',
              border: `2px solid ${c.novaGold}`,
              boxShadow: `0 0 40px rgba(200,169,81,0.2)`,
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 800, color: c.novaGold, fontFamily: 'var(--osd-font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Sắp Ra Mắt
            </span>
          </div>
          <span style={{ fontSize: 16, color: c.textMuted, fontWeight: 500 }}>
            Đang phát triển — cập nhật trong phiên bản tiếp theo
          </span>
        </div>
      </div>
    </div>
  </div>
);

// ─── EXPORT ───
export const meta: SlideMeta = {
  title: 'Novaland — Sa Bàn Ảo Tương Tác',
};

export default [
  CoverSlide,
  // Feature 01: Điều hướng Sa Bàn 3D
  MasterplanIntro,
  MasterplanGallery1,
  MasterplanGallery2,
  // Feature 02: Quản Lý Lớp & Tiện Ích
  LayerIntro,
  LayerGallery1,
  // Feature 03: Lọc Căn Hộ & Giỏ Hàng
  FilterIntro,
  FilterGallery1,
  FilterGallery2,
  FilterGallery3,
  FilterGallery4,
  // Feature 04: Mô Phỏng Hướng Nắng
  SunlightIntro,
  SunlightGallery1,
  SunlightGallery2,
  // Feature 05: Tham Quan Ảo & Bóc Mái
  WalkthroughIntro,
  WalkthroughGallery1,
  WalkthroughGallery2,
  // Feature 06: Nhà Mẫu Ảo (Coming Soon)
  NhaMauIntro,
] satisfies Page[];
