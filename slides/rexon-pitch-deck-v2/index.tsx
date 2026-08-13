import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import React from 'react';

// Import images from assets directory
import logoPng from './assets/logo.png';
import smartcityPng from './assets/smartcity.png';
import canvaImg1 from './assets/canva_img_1.png';
import canvaImg2 from './assets/canva_img_2.png';
import canvaImg3 from './assets/canva_img_3.jpg';
import canvaImg4 from './assets/canva_img_4.jpg';
import canvaImg6 from './assets/canva_img_6.png';
import operationsPng from './assets/operations.png';
import mockupPng from './assets/mockup.png';
import presalesPng from './assets/presales.png';
import heroBgPng from './assets/hero_bg.png';

export const design: DesignSystem = {
  palette: {
    bg: '#111318', 
    text: '#ffffff',
    accent: '#4aa4ff', 
  },
  fonts: {
    display: '"Inter", sans-serif',
    body: '"Inter", sans-serif',
  },
  typeScale: {
    hero: 110,
    body: 36,
  },
  radius: 16,
};

const palette = {
  ...design.palette,
  surface: '#1e2129',
  surfaceAlt: '#262a35',
  border: 'rgba(255,255,255,0.1)',
  muted: '#a0a6b5',
};

const styles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  .fade-up { animation: fadeUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; }
  .delay-1 { animation-delay: 0.1s; }
  .delay-2 { animation-delay: 0.2s; }
  .delay-3 { animation-delay: 0.3s; }
  .delay-4 { animation-delay: 0.4s; }
  .delay-5 { animation-delay: 0.5s; }
  
  .img-placeholder {
    background: linear-gradient(135deg, rgba(74, 164, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
    border: 1px dashed ${palette.accent};
    border-radius: ${design.radius}px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${palette.accent};
    font-size: 20px;
    font-family: var(--osd-font-display);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    overflow: hidden;
    position: relative;
  }
  
  .img-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .img-contain {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

const Styles = () => <style>{styles}</style>;

const fill = {
  width: '100%',
  height: '100%',
  background: palette.bg,
  color: palette.text,
  fontFamily: 'var(--osd-font-body)',
  position: 'relative' as const,
  display: 'flex',
  flexDirection: 'column' as const,
  padding: '80px 100px',
  boxSizing: 'border-box' as const,
};

const Title = ({ children }: { children: React.ReactNode }) => (
  <div className="fade-up" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
    <div style={{ width: 8, height: 40, background: palette.accent, borderRadius: 4 }} />
    <h2 style={{ fontSize: 36, color: palette.text, textTransform: 'uppercase', margin: 0, fontWeight: 700 }}>
      {children}
    </h2>
  </div>
);

const ImageBox = ({ text = "Image", style, className = "" }: { text?: string, style?: React.CSSProperties, className?: string }) => (
  <div className={`img-placeholder ${className}`} style={style}>
    <span style={{ zIndex: 1 }}>{text}</span>
  </div>
);

// Slide 1
const Slide1: Page = () => (
  <div style={{ ...fill, flexDirection: 'row', padding: 0 }}>
    <Styles />
    <div style={{ flex: 1.2, padding: '100px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'radial-gradient(circle at 0% 50%, #1a2a4f, #111318 80%)' }}>
      <img src={logoPng} className="fade-up" style={{ height: 60, width: 'auto', marginBottom: 40, alignSelf: 'flex-start' }} />
      <h1 className="fade-up delay-1" style={{ fontSize: 130, fontWeight: 800, margin: 0, lineHeight: 1.1 }}>pitch deck<br/>solution</h1>
      <div className="fade-up delay-2" style={{ marginTop: 40, padding: '16px 32px', border: `2px solid ${palette.border}`, borderRadius: 40, width: 'fit-content', fontSize: 32, background: palette.surface }}>
        REXON Technology
      </div>
    </div>
    <div style={{ flex: 1, padding: 60, display: 'flex', flexDirection: 'column' }}>
       <div style={{ flex: 1, borderRadius: 40, overflow: 'hidden', animation: 'float 6s ease-in-out infinite' }}>
         <img src={smartcityPng} className="img-cover" />
       </div>
    </div>
  </div>
);

// Slide 2
const Slide2: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <Title>Nỗi đau thị trường BĐS Việt Nam</Title>
    <div className="fade-up delay-1" style={{ textAlign: 'center', fontSize: 40, fontWeight: 'bold', color: palette.accent, marginBottom: 40 }}>
      GIẢI MÃ ÁP LỰC CỦA DOANH NGHIỆP (CHỦ ĐẦU TƯ)
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40, flex: 1 }}>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-2" style={{ fontSize: 28, textAlign: 'center', marginBottom: 10 }}>Áp lực tài chính, doanh thu</div>
         <div className="fade-up delay-3" style={{ position: 'relative', background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden' }}>
            <div style={{ fontSize: 70, color: palette.accent, fontWeight: 'bold', position: 'relative' }}>33K</div>
            <div style={{ fontSize: 22, position: 'relative' }}>Sản phẩm tồn kho (Q4/2025)</div>
         </div>
         <div className="fade-up delay-4" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 70, color: palette.accent, fontWeight: 'bold' }}>15% - 20%</div>
            <div style={{ fontSize: 22 }}>"Đốt" chi phí tiếp thị</div>
         </div>
       </div>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-2" style={{ fontSize: 28, textAlign: 'center', marginBottom: 10 }}>Rào cản vận hành & Công nghệ</div>
         <div className="fade-up delay-3" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 70, color: palette.accent, fontWeight: 'bold' }}>67%</div>
            <div style={{ fontSize: 22 }}>Thiếu hụt nhân sự kỹ năng số</div>
         </div>
         <div className="fade-up delay-4" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 70, color: palette.accent, fontWeight: 'bold' }}>48.8%</div>
            <div style={{ fontSize: 22 }}>DN từng dừng thử nghiệm công nghệ</div>
         </div>
       </div>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-2" style={{ fontSize: 28, textAlign: 'center', marginBottom: 10 }}>Khủng hoảng "Dữ liệu"</div>
         <div className="fade-up delay-3" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>80-90%</div>
            <div style={{ fontSize: 20 }}>DN chưa đồng bộ dữ liệu</div>
         </div>
         <div className="fade-up delay-4" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>60%</div>
            <div style={{ fontSize: 20 }}>Không đo được hiệu quả số</div>
         </div>
         <div className="fade-up delay-5" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>47%</div>
            <div style={{ fontSize: 20 }}>Chưa theo dõi tương tác KH</div>
         </div>
       </div>
    </div>
  </div>
);

// Slide 3
const Slide3: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <Title>Rào cản người mua</Title>
    <div style={{ display: 'flex', flex: 1, gap: 60, marginTop: 20 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 40 }}>
         <div className="fade-up delay-1" style={{ display: 'flex', gap: 30, background: palette.surface, padding: 40, borderRadius: 24, alignItems: 'center' }}>
            <div style={{ width: 100, height: 100, borderRadius: 20, flexShrink: 0, overflow: 'hidden' }}><img src={canvaImg1} className="img-cover" /></div>
            <div>
               <div style={{ fontSize: 28, marginBottom: 16 }}>Nỗi sợ hình ảnh "minh họa"</div>
               <div style={{ fontSize: 48, color: palette.accent, fontWeight: 'bold', marginBottom: 8 }}>70% & -50%</div>
               <div style={{ fontSize: 20, color: palette.muted }}>Kéo dài thời gian tìm hiểu. Giảm 50% hiệu quả chốt deal do mất niềm tin vào phối cảnh tĩnh.</div>
            </div>
         </div>
         <div className="fade-up delay-2" style={{ display: 'flex', gap: 30, background: palette.surface, padding: 40, borderRadius: 24, alignItems: 'center' }}>
            <div style={{ width: 100, height: 100, borderRadius: 20, flexShrink: 0, overflow: 'hidden' }}><img src={canvaImg2} className="img-cover" /></div>
            <div>
               <div style={{ fontSize: 28, marginBottom: 16 }}>Rào cản địa lý & kỹ thuật</div>
               <div style={{ fontSize: 48, color: palette.accent, fontWeight: 'bold', marginBottom: 8 }}>3-6th & 70%</div>
               <div style={{ fontSize: 20, color: palette.muted }}>Mất 3-6 tháng kiểm tra thực tế. 70% KH không hiểu bản vẽ kỹ thuật.</div>
            </div>
         </div>
         <div className="fade-up delay-3" style={{ display: 'flex', gap: 30, background: palette.surface, padding: 40, borderRadius: 24, alignItems: 'center' }}>
            <div style={{ width: 100, height: 100, borderRadius: 20, flexShrink: 0, overflow: 'hidden' }}><img src={canvaImg6} className="img-cover" /></div>
            <div>
               <div style={{ fontSize: 28, marginBottom: 16 }}>Thiếu công cụ tương tác</div>
               <div style={{ fontSize: 48, color: palette.accent, fontWeight: 'bold', marginBottom: 8 }}>85% & 65%</div>
               <div style={{ fontSize: 20, color: palette.muted }}>Dự án chỉ có ảnh tĩnh. Khó hình dung hướng nắng, tầm nhìn thực tế.</div>
            </div>
         </div>
      </div>
      <div className="fade-up delay-4" style={{ flex: 0.6, display: 'flex', flexDirection: 'column', borderRadius: 32, overflow: 'hidden' }}>
         <img src={operationsPng} className="img-cover" />
      </div>
    </div>
  </div>
);

// Slide 4
const Slide4: Page = () => (
  <div style={{...fill, flexDirection: 'row', gap: 60}}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="fade-up" style={{ fontSize: 32, color: palette.muted, marginBottom: 20 }}>GIẢI PHÁP</div>
      <div className="fade-up delay-1" style={{ fontSize: 56, color: palette.accent, fontWeight: 'bold', marginBottom: 20 }}>REXON DIGITAL TWIN</div>
      <div className="fade-up delay-2" style={{ fontSize: 36, fontStyle: 'italic', marginBottom: 50, borderLeft: `4px solid ${palette.accent}`, paddingLeft: 24 }}>
        "Một nền tảng cho toàn bộ vòng đời bất động sản"
      </div>
      
      <div className="fade-up delay-3" style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 10 }}>REXON EXPERIENCE GALLERY</div>
      <div className="fade-up delay-3" style={{ fontSize: 24, color: palette.muted, marginBottom: 40 }}>Ba Trụ Cột Công Nghệ Cốt Lõi</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="fade-up delay-4" style={{ display: 'flex', gap: 24, alignItems: 'center', background: palette.surface, padding: 24, borderRadius: 20 }}>
          <div style={{ fontSize: 40, fontWeight: 'bold', color: palette.accent }}>01</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 8 }}>SPACE (Real-time Interactive 3D)</div>
            <div style={{ fontSize: 20, color: palette.muted }}>Số hóa dự án thành bản sao số. Trực quan hóa quy hoạch, tiện ích.</div>
          </div>
        </div>
        <div className="fade-up delay-4" style={{ display: 'flex', gap: 24, alignItems: 'center', background: palette.surface, padding: 24, borderRadius: 20 }}>
          <div style={{ fontSize: 40, fontWeight: 'bold', color: palette.accent }}>02</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 8 }}>INTERACTION (IoT Interactive)</div>
            <div style={{ fontSize: 20, color: palette.muted }}>Đồng bộ trải nghiệm. Kết nối trực tiếp sa bàn vật lý, Kiosk, LED Wall.</div>
          </div>
        </div>
        <div className="fade-up delay-4" style={{ display: 'flex', gap: 24, alignItems: 'center', background: palette.surface, padding: 24, borderRadius: 20 }}>
          <div style={{ fontSize: 40, fontWeight: 'bold', color: palette.accent }}>03</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 8 }}>DATA (Business Intelligence)</div>
            <div style={{ fontSize: 20, color: palette.muted }}>Smart Inventory đồng bộ CRM real-time. Phân tích Heatmap.</div>
          </div>
        </div>
      </div>
    </div>
    <div className="fade-up delay-5" style={{ flex: 0.8, display: 'flex', flexDirection: 'column', borderRadius: 40, overflow: 'hidden' }}>
       <img src={mockupPng} className="img-contain" style={{ width: '100%' }} />
    </div>
  </div>
);

// Slide 5
const Slide5: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <Title>PRODUCT CAPABILITY</Title>
    <div className="fade-up delay-1" style={{ fontSize: 28, color: palette.muted, marginBottom: 40 }}>Các năng lực cốt lõi đã được phát triển và sẵn sàng thương mại hóa.</div>
    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24 }}>
      {[
        { img: canvaImg1, title: 'Trải nghiệm 3D Tương tác', desc: ['Multi-platform: PC, Touchscreen.', 'Tái hiện 100% dự án.'] },
        { img: canvaImg2, title: 'Quản lý Giỏ hàng', desc: ['Đồng bộ trạng thái CRM.', 'Tư vấn trực quan.'] },
        { img: canvaImg3, title: 'Phân tích Khách hàng', desc: ['Heatmap tương tác.', 'Dashboard quan tâm.'] },
        { img: canvaImg4, title: 'Tương tác Vật lý - Số', desc: ['Kết nối Digital Twin với sa bàn.', 'Điều khiển ánh sáng.'] },
        { img: canvaImg6, title: 'Không gian Đa giác quan', desc: ['Thị giác, Thính giác.', 'Tăng mức độ nhập vai.'] }
      ].map((item, i) => (
        <div key={i} className={`fade-up delay-${(i%5)+2}`} style={{ border: `1px solid ${palette.border}`, borderRadius: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 180, borderBottom: `1px solid ${palette.border}`, overflow: 'hidden' }}>
             <img src={item.img} className="img-cover" />
          </div>
          <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 20, lineHeight: 1.2 }}>{item.title}</div>
            <ul style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 18, color: palette.muted }}>
              {item.desc.map((d, j) => <li key={j}>{d}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Slide 6
const Slide6: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <Title>MÔ HÌNH & CẤU TRÚC DOANH THU</Title>
    </div>
    
    <div className="fade-up delay-2" style={{ background: palette.surface, borderRadius: 24, overflow: 'hidden', marginBottom: 40, marginTop: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', background: palette.surfaceAlt, borderBottom: `2px solid ${palette.border}`, padding: '24px 32px', fontSize: 24, fontWeight: 'bold' }}>
        <div style={{ color: palette.accent }}>Phân Khúc Giải Pháp</div>
        <div>Gói Nhỏ<br/><span style={{fontSize: 18, color: palette.muted, fontWeight: 'normal'}}>(250tr - 500tr)</span></div>
        <div>Gói Trung<br/><span style={{fontSize: 18, color: palette.muted, fontWeight: 'normal'}}>(700tr - 1.5 tỷ)</span></div>
        <div>Gói Lớn<br/><span style={{fontSize: 18, color: palette.muted, fontWeight: 'normal'}}>(2 tỷ - 5 tỷ)</span></div>
      </div>
      <div style={{ padding: '0 32px' }}>
        {[
          { a: 'Quy mô dự án', b: '1-2 Block / 0.5 - 2ha', c: 'Khu đô thị 1.5 - 3ha', d: 'Đại đô thị >200ha' },
          { a: 'Không gian 3D', b: 'Mô hình 3D cụm tòa nhà', c: 'Số hóa toàn bộ khu đô thị', d: 'Digital Twin hệ sinh thái' },
          { a: 'Trải nghiệm', b: 'Touch Kiosk cơ bản', c: 'Đồng bộ Sa bàn IoT & LED', d: 'Tùy biến phần cứng' },
          { a: 'Phân tích & CRM', b: 'Đồng bộ giỏ hàng cơ bản', c: 'CRM 2 chiều & Heatmap', d: 'Advanced Data Platform' }
        ].map((row, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', borderBottom: i === 3 ? 'none' : `1px solid ${palette.border}`, padding: '24px 0', fontSize: 20, gap: 20 }}>
            <div style={{ fontWeight: row.a === 'Quy mô dự án' ? 'bold' : 'normal' }}>{row.a}</div>
            <div style={{ color: row.a === 'Quy mô dự án' ? palette.text : palette.muted }}>{row.b}</div>
            <div style={{ color: row.a === 'Quy mô dự án' ? palette.text : palette.muted }}>{row.c}</div>
            <div style={{ color: row.a === 'Quy mô dự án' ? palette.text : palette.muted }}>{row.d}</div>
          </div>
        ))}
      </div>
    </div>
    
    <div style={{ display: 'flex', gap: 30 }}>
       {[
         { t: 'Doanh thu theo dự án', d: 'Phí khởi tạo nền tảng và Phí tùy biến.' },
         { t: 'Doanh Thu Định Kỳ', d: 'Phí bảo trì, vận hành định kỳ.' },
         { t: 'Doanh Thu Mở Rộng', d: 'Phí phân tích dữ liệu và module mới.' }
       ].map((item, i) => (
         <div key={i} className={`fade-up delay-${i+3}`} style={{ border: `1px solid ${palette.border}`, background: i === 1 ? palette.surfaceAlt : palette.bg, borderRadius: 20, padding: 32, flex: 1, display: 'flex', alignItems: 'center', gap: 20 }}>
           <div>
             <div style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 8 }}>{item.t}</div>
             <div style={{ fontSize: 18, color: palette.muted }}>{item.d}</div>
           </div>
         </div>
       ))}
    </div>
  </div>
);

// Slide 7
const Slide7: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <Title>MỨC ĐỘ HOÀN THIỆN VÀ LỘ TRÌNH</Title>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 100 }}>
      <div className="fade-up delay-1" style={{ position: 'relative', height: 4, background: palette.border }}>
        {[
          { t: 'Q1-Q2 / 2026', desc: ['Nghiên cứu & phát triển (R&D).', 'Tối ưu hóa kiến trúc lõi Unreal Engine và IoT.'], pos: '15%', top: true, active: true, img: canvaImg1 },
          { t: 'Q3 / 2026', desc: ['Hoàn thiện bản thương mại (MVP)', 'Triển khai dự án Pilot đầu tiên', 'Ghi nhận doanh thu'], pos: '38%', top: false, active: true, img: canvaImg2 },
          { t: 'Năm 2027', desc: ['Thương mại hóa diện rộng.', 'Tiếp cận mục tiêu 30 khách hàng.', 'Đạt điểm hòa vốn.'], pos: '62%', top: true, active: false, img: canvaImg3 },
          { t: 'Năm 2028+', desc: ['Mở rộng nền tảng sang các lĩnh vực Smart Building, Campus, City.'], pos: '85%', top: false, active: false, img: canvaImg6 }
        ].map((milestone, i) => (
          <div key={i} className={`fade-up delay-${(i%4)+2}`} style={{ position: 'absolute', left: milestone.pos, top: milestone.top ? 30 : -320, width: 350, transform: 'translateX(-50%)', textAlign: 'center' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: palette.bg, border: `4px solid ${milestone.active ? palette.accent : palette.muted}`, position: 'absolute', top: milestone.top ? -47 : 302, left: '50%', transform: 'translateX(-50%)' }} />
            
            <div style={{ height: 100, borderRadius: 16, marginBottom: 20, overflow: 'hidden' }}>
               <img src={milestone.img} className="img-cover" />
            </div>
            
            <div style={{ fontSize: 28, fontWeight: 'bold', color: milestone.active ? palette.accent : palette.text, marginBottom: 16 }}>{milestone.t}</div>
            <div style={{ fontSize: 20, color: palette.muted, lineHeight: 1.5 }}>
              {milestone.desc.map((d, j) => <div key={j}>{d}</div>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Slide 8
const Slide8: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <Title>MÔ HÌNH TRIỂN KHAI & HỆ SINH THÁI</Title>
    <div style={{ display: 'flex', gap: 24, marginTop: 20 }}>
      {[
        { t: 'Data Gathering', d: '(Tiếp nhận dữ liệu)', desc: 'Bản vẽ, BIM/3D, quy hoạch.', img: canvaImg1 },
        { t: 'Digital Twin', d: '(Khởi tạo bản sao số)', desc: 'Chuyển đổi dữ liệu thành 3D.', img: canvaImg2 },
        { t: 'Integration', d: '(Tích hợp hệ thống)', desc: 'Kết nối sa bàn, LED, IoT.', img: operationsPng },
        { t: 'Operation', d: '(Bàn giao & Vận hành)', desc: 'Bàn giao, đào tạo người dùng.', img: presalesPng },
        { t: 'Data Analytics', d: '(Thu thập & Phân tích)', desc: 'Đồng bộ CRM, phân tích.', img: canvaImg3 }
      ].map((step, i) => (
        <div key={i} className={`fade-up delay-${(i%5)+1}`} style={{ flex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 120, borderRadius: 24, marginBottom: 20, overflow: 'hidden' }}>
             <img src={step.img} className="img-cover" />
          </div>
          <div style={{ background: palette.surface, padding: '24px 20px', borderRadius: 24, flex: 1 }}>
            <div style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 8, color: palette.accent }}>{step.t}</div>
            <div style={{ fontSize: 16, marginBottom: 16 }}>{step.d}</div>
            <div style={{ fontSize: 18, color: palette.muted, lineHeight: 1.5 }}>{step.desc}</div>
          </div>
        </div>
      ))}
    </div>
    
    <div className="fade-up delay-5" style={{ borderTop: `2px solid ${palette.border}`, marginTop: 60, paddingTop: 40, position: 'relative' }}>
       <div style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', background: palette.bg, padding: '0 20px', fontSize: 28, fontWeight: 'bold' }}>Partners Ecosystem</div>
       <div style={{ display: 'flex', justifyContent: 'center', gap: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, background: palette.surface, padding: '20px 40px', borderRadius: 24 }}>
             <div>
               <div style={{ fontSize: 28, fontWeight: 'bold' }}>PHƯƠNG NAM MODEL</div>
               <div style={{ fontSize: 20, color: palette.muted }}>Sản xuất sa bàn vật lý</div>
             </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, background: palette.surface, padding: '20px 40px', borderRadius: 24 }}>
             <div>
               <div style={{ fontSize: 28, fontWeight: 'bold' }}>DEZOOR VISUALIZATION</div>
               <div style={{ fontSize: 20, color: palette.muted }}>Diễn hoạ 3D</div>
             </div>
          </div>
       </div>
    </div>
  </div>
);

// Slide 9
const Slide9: Page = () => (
  <div style={fill}>
    <Styles />
    <div style={{ position: 'absolute', top: 40, right: 60, opacity: 0.5 }}><img src={logoPng} style={{ height: 40 }} /></div>
    <Title>ĐỘI NGŨ SÁNG LẬP</Title>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 60, flex: 1, justifyContent: 'center' }}>
      <div className="fade-up delay-1" style={{ display: 'flex', alignItems: 'center', gap: 40, background: palette.surface, border: `1px solid ${palette.accent}`, borderRadius: 40, padding: '40px 60px', width: 700 }}>
         <ImageBox text="Photo" style={{ width: 160, height: 160, borderRadius: '50%', flexShrink: 0 }} />
         <div>
           <div style={{ fontSize: 32, fontWeight: 'bold', color: palette.text, marginBottom: 8 }}>Ths. NCS NGUYỄN VĂN TÙNG</div>
           <div style={{ fontSize: 22, color: palette.accent }}>MENTOR</div>
         </div>
      </div>
      <div className="fade-up delay-2" style={{ display: 'flex', gap: 40, width: '100%', justifyContent: 'center' }}>
         {[
           { n: 'NGUYỄN KIM XUÂN MI', r: 'Founder' },
           { n: 'VƯƠNG QUỐC VỸ', r: 'Co-Founder / CTO' },
           { n: 'TRƯƠNG GIA LUẬT', r: 'Kỹ sư Hệ thống & Lập trình' }
         ].map((p, i) => (
           <div key={i} className={`fade-up delay-${(i%3)+3}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: palette.surface, borderRadius: 32, padding: 40, flex: 1, maxWidth: 400 }}>
             <ImageBox text="Photo" style={{ width: 140, height: 140, borderRadius: '50%', marginBottom: 30 }} />
             <div style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>{p.n}</div>
             <div style={{ fontSize: 20, color: palette.muted, textAlign: 'center' }}>{p.r}</div>
           </div>
         ))}
      </div>
    </div>
  </div>
);

// Slide 10
const Slide10: Page = () => (
  <div style={{ ...fill, flexDirection: 'row', alignItems: 'center', padding: 0 }}>
    <Styles />
    <div style={{ flex: 1.2, padding: '100px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <img src={logoPng} className="fade-up" style={{ height: 60, width: 'auto', marginBottom: 40, alignSelf: 'flex-start' }} />
      <div className="fade-up delay-1" style={{ fontSize: 140, fontWeight: 800, lineHeight: 1 }}>thank you</div>
      <div className="fade-up delay-2" style={{ fontSize: 28, color: palette.muted, marginTop: 40, borderTop: `1px solid ${palette.border}`, paddingTop: 40 }}>
        "Một nền tảng cho toàn bộ vòng đời bất động sản"
      </div>
    </div>
    <div className="fade-up delay-3" style={{ flex: 1, padding: 60, display: 'flex', flexDirection: 'column', height: '100%' }}>
       <div style={{ flex: 1, borderRadius: 40, overflow: 'hidden' }}>
         <img src={heroBgPng} className="img-cover" />
       </div>
    </div>
  </div>
);

export const meta: SlideMeta = {
  title: 'REXON Pitch Deck (With Assets)',
};

export default [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10] satisfies Page[];
