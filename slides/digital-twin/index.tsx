import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';

export const design: DesignSystem = {
  palette: {
    bg: '#0f1115', // Dark, sleek theme for Unreal Engine vibe
    text: '#ffffff',
    accent: '#0e9c56', // Unreal Engine green
  },
  fonts: {
    display: '"Inter", "SF Pro Display", system-ui, sans-serif',
    body: '"Inter", "SF Pro Display", system-ui, sans-serif',
  },
  typeScale: {
    hero: 110,
    body: 36,
  },
  radius: 16,
};

const palette = {
  bg: design.palette.bg,
  text: design.palette.text,
  accent: design.palette.accent,
  surface: '#181a20',
  border: 'rgba(255, 255, 255, 0.1)',
  muted: '#8b92a5',
};

const fill = {
  width: '100%',
  height: '100%',
  background: palette.bg,
  color: palette.text,
  fontFamily: 'var(--osd-font-body)',
  letterSpacing: '-0.015em',
  overflow: 'hidden',
  position: 'relative' as const,
};

const Cover: Page = () => (
  <div style={fill}>
    {/* Background Glow */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(ellipse at 80% 20%, rgba(14, 156, 86, 0.2), transparent 60%)',
      }}
    />
    
    <div
      style={{
        padding: '100px 140px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxSizing: 'border-box',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div 
        style={{ 
          fontFamily: 'var(--osd-font-display)', 
          color: palette.accent, 
          fontSize: 24, 
          textTransform: 'uppercase', 
          letterSpacing: '0.25em', 
          fontWeight: 600, 
          marginBottom: 32,
          display: 'flex',
          alignItems: 'center',
          gap: 16
        }}
      >
        <div style={{ width: 40, height: 2, background: palette.accent }} />
        Sales Gallery Showroom
      </div>
      
      <h1 
        style={{ 
          fontFamily: 'var(--osd-font-display)', 
          fontSize: 'var(--osd-size-hero)', 
          fontWeight: 700, 
          margin: '0 0 32px 0', 
          lineHeight: 1.05, 
          letterSpacing: '-0.03em' 
        }}
      >
        Digital Twin <br/>
        <span style={{ color: palette.muted }}>Real Estate Solution</span>
      </h1>
      
      <p 
        style={{ 
          fontSize: 38, 
          color: palette.text, 
          maxWidth: 1100, 
          lineHeight: 1.5, 
          margin: '0 0 60px 0',
          fontWeight: 300
        }}
      >
        Trải nghiệm không gian sống tương lai với công nghệ <strong>Unreal Engine 5</strong>. Tương tác trực tiếp trên sa bàn ảo ngay tại Sales Gallery.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32, marginTop: 'auto' }}>
        {[
          { 
            title: 'Interactive 3D Walkthrough', 
            desc: 'Khám phá mọi góc độ của dự án với đồ họa chân thực, di chuyển tự do trong không gian ảo.' 
          },
          { 
            title: 'Real-time Ray Tracing', 
            desc: 'Mô phỏng ánh sáng tự nhiên và vật liệu cao cấp chuẩn xác 100% theo thời gian thực (Lumen).' 
          },
          { 
            title: 'Touchscreen Integration', 
            desc: 'Điều khiển mượt mà qua màn hình cảm ứng cỡ lớn hoặc iPad kết nối với sa bàn tại showroom.' 
          },
          { 
            title: 'Dynamic Data & Availability', 
            desc: 'Cập nhật tình trạng giỏ hàng, bảng giá và các thông tin căn hộ real-time từ hệ thống CRM.' 
          },
        ].map((feature, i) => (
          <div 
            key={i} 
            style={{ 
              background: palette.surface, 
              border: `1px solid ${palette.border}`, 
              borderRadius: design.radius, 
              padding: 40,
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}
          >
            <h3 
              style={{ 
                fontFamily: 'var(--osd-font-display)', 
                fontSize: 32, 
                fontWeight: 600, 
                color: palette.accent, 
                margin: '0 0 16px 0' 
              }}
            >
              {feature.title}
            </h3>
            <p 
              style={{ 
                margin: 0, 
                fontSize: 24, 
                color: palette.muted, 
                lineHeight: 1.6 
              }}
            >
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const meta: SlideMeta = {
  title: 'Real Estate Digital Twin (Unreal Engine)',
};

export default [Cover] satisfies Page[];
