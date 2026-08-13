import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import React from 'react';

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
  border: 'rgba(255,255,255,0.1)',
  muted: '#a0a6b5',
};

const styles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; }
  .delay-1 { animation-delay: 0.1s; }
  .delay-2 { animation-delay: 0.2s; }
  .delay-3 { animation-delay: 0.3s; }
  .delay-4 { animation-delay: 0.4s; }
  .delay-5 { animation-delay: 0.5s; }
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
  <h2 className="fade-up" style={{ fontSize: 36, color: palette.muted, textTransform: 'uppercase', marginBottom: 40, fontWeight: 500 }}>
    {children}
  </h2>
);

// Slide 1
const Slide1: Page = () => (
  <div style={{ ...fill, justifyContent: 'center', background: 'radial-gradient(circle at 80% 50%, #1a2a4f, #111318 60%)' }}>
    <Styles />
    <div className="fade-up" style={{ fontSize: 48, fontWeight: 'bold', marginBottom: 40 }}>REXON</div>
    <h1 className="fade-up delay-1" style={{ fontSize: 140, fontWeight: 800, margin: 0, lineHeight: 1.1 }}>pitch deck<br/>solution</h1>
    <div className="fade-up delay-2" style={{ marginTop: 40, padding: '16px 32px', border: `2px solid ${palette.border}`, borderRadius: 40, width: 'fit-content', fontSize: 32 }}>
      REXON Technology
    </div>
  </div>
);

// Slide 2
const Slide2: Page = () => (
  <div style={fill}>
    <Styles />
    <Title>Nỗi đau thị trường BĐS Việt Nam</Title>
    <div className="fade-up delay-1" style={{ textAlign: 'center', fontSize: 40, fontWeight: 'bold', color: palette.accent, marginBottom: 50 }}>
      GIẢI MÃ ÁP LỰC CỦA DOANH NGHIỆP (CHỦ ĐẦU TƯ)
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40, flex: 1 }}>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-2" style={{ fontSize: 28, textAlign: 'center', marginBottom: 10 }}>Áp lực tài chính, doanh thu</div>
         <div className="fade-up delay-3" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 70, color: palette.accent, fontWeight: 'bold' }}>33K</div>
            <div style={{ fontSize: 22 }}>Sản phẩm tồn kho (Q4/2025)</div>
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
            <div style={{ fontSize: 22 }}>Thiếu hụt năng lực nhân sự có kỹ năng số</div>
         </div>
         <div className="fade-up delay-4" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 70, color: palette.accent, fontWeight: 'bold' }}>48.8%</div>
            <div style={{ fontSize: 22 }}>DN từng dùng dừng thử nghiệm công nghệ do thiếu chiến lược</div>
         </div>
       </div>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-2" style={{ fontSize: 28, textAlign: 'center', marginBottom: 10 }}>Khủng hoảng "Dữ liệu"</div>
         <div className="fade-up delay-3" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>80% - 90%</div>
            <div style={{ fontSize: 20 }}>DN chưa đồng bộ dữ liệu</div>
         </div>
         <div className="fade-up delay-4" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>60%</div>
            <div style={{ fontSize: 20 }}>DN không đo được hiệu quả trải nghiệm số</div>
         </div>
         <div className="fade-up delay-5" style={{ background: palette.surface, padding: 30, borderRadius: 24, textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>47%</div>
            <div style={{ fontSize: 20 }}>DN chưa theo dõi được tương tác khách hàng</div>
         </div>
       </div>
    </div>
  </div>
);

// Slide 3
const Slide3: Page = () => (
  <div style={fill}>
    <Styles />
    <Title>Rào cản người mua</Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40, flex: 1, marginTop: 40 }}>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-1" style={{ fontSize: 32, textAlign: 'center', marginBottom: 20 }}>Nỗi sợ hình ảnh "minh họa"</div>
         <div className="fade-up delay-2" style={{ border: `1px solid ${palette.border}`, padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>70%</div>
            <div style={{ fontSize: 22 }}>KH kéo dài thời gian tìm hiểu thay vì tin phối cảnh 3D</div>
         </div>
         <div className="fade-up delay-3" style={{ border: `1px solid ${palette.border}`, padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>Giảm 50%</div>
            <div style={{ fontSize: 22 }}>Hiệu quả chốt deal do mất niềm tin</div>
         </div>
       </div>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-1" style={{ fontSize: 32, textAlign: 'center', marginBottom: 20 }}>Rào cản địa lý & kỹ thuật</div>
         <div className="fade-up delay-2" style={{ border: `1px solid ${palette.border}`, padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>3 - 6 tháng</div>
            <div style={{ fontSize: 22 }}>Để di chuyển và kiểm tra tiến độ thực tế</div>
         </div>
         <div className="fade-up delay-3" style={{ border: `1px solid ${palette.border}`, padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>70%</div>
            <div style={{ fontSize: 22 }}>KH khó khăn hiểu các thông số kỹ thuật, bản vẽ</div>
         </div>
       </div>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
         <div className="fade-up delay-1" style={{ fontSize: 32, textAlign: 'center', marginBottom: 20 }}>Thiếu công cụ tương tác</div>
         <div className="fade-up delay-2" style={{ border: `1px solid ${palette.border}`, padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>85%</div>
            <div style={{ fontSize: 22 }}>Dự án vẫn chỉ cung cấp hình ảnh 3D tĩnh</div>
         </div>
         <div className="fade-up delay-3" style={{ border: `1px solid ${palette.border}`, padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 60, color: palette.accent, fontWeight: 'bold' }}>65%</div>
            <div style={{ fontSize: 22 }}>KH khó hình dung hướng nắng, tầm nhìn, tiện ích</div>
         </div>
       </div>
    </div>
  </div>
);

// Slide 4
const Slide4: Page = () => (
  <div style={{...fill, flexDirection: 'row'}}>
    <Styles />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: 80 }}>
      <div className="fade-up" style={{ fontSize: 32, color: palette.muted, marginBottom: 20 }}>GIẢI PHÁP</div>
      <div className="fade-up delay-1" style={{ fontSize: 56, color: palette.accent, fontWeight: 'bold', marginBottom: 20 }}>GIẢI PHÁP REXON DIGITAL TWIN</div>
      <div className="fade-up delay-2" style={{ fontSize: 40, fontStyle: 'italic', marginBottom: 60 }}>"Một nền tảng cho toàn bộ vòng đời bất động sản"</div>
      
      <div className="fade-up delay-3" style={{ fontSize: 40, color: palette.accent, fontWeight: 'bold', marginBottom: 10 }}>REXON EXPERIENCE GALLERY</div>
      <div className="fade-up delay-3" style={{ fontSize: 28, color: palette.muted, marginBottom: 40 }}>Ba Trụ Cột Công Nghệ Cốt Lõi</div>

      <div style={{ display: 'flex', gap: 20 }}>
        <div className="fade-up delay-4" style={{ border: `1px solid ${palette.border}`, padding: 32, borderRadius: 20, flex: 1 }}>
          <div style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 16 }}>1. SPACE</div>
          <div style={{ fontSize: 22, lineHeight: 1.5 }}><b>Real-time Interactive 3D:</b> Số hóa dự án thành bản sao số. Trực quan hóa quy hoạch, tiện ích, giả lập ánh sáng.</div>
        </div>
        <div className="fade-up delay-4" style={{ border: `1px solid ${palette.border}`, padding: 32, borderRadius: 20, flex: 1 }}>
          <div style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 16 }}>2. INTERACTION</div>
          <div style={{ fontSize: 22, lineHeight: 1.5 }}><b>IoT Interactive:</b> Đồng bộ trải nghiệm. Kết nối trực tiếp bản sao số với sa bàn vật lý (IoT), Kiosk, LED Wall.</div>
        </div>
        <div className="fade-up delay-4" style={{ border: `1px solid ${palette.border}`, padding: 32, borderRadius: 20, flex: 1 }}>
          <div style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 16 }}>3. DATA</div>
          <div style={{ fontSize: 22, lineHeight: 1.5 }}><b>Business Intelligence:</b> Smart Inventory đồng bộ CRM real-time. Phân tích Heatmap hành vi khách hàng.</div>
        </div>
      </div>
    </div>
  </div>
);

// Slide 5
const Slide5: Page = () => (
  <div style={fill}>
    <Styles />
    <Title>PRODUCT CAPABILITY - Các năng lực cốt lõi</Title>
    <div style={{ flex: 1, display: 'flex', gap: 20, alignItems: 'center' }}>
      {[
        { title: 'Trải nghiệm 3D Tương tác', desc: ['Multi-platform: PC, Touchscreen, Tablet.', 'Tái hiện 100% tổng thể dự án.'] },
        { title: 'Quản lý Giỏ hàng', desc: ['Đồng bộ trạng thái sản phẩm CRM.', 'Hỗ trợ đội ngũ Sales tư vấn trực quan.'] },
        { title: 'Phân tích Khách hàng', desc: ['Heatmap ghi nhận tương tác.', 'Dashboard theo dõi mức độ quan tâm.'] },
        { title: 'Tương tác Vật lý - Số', desc: ['Kết nối Digital Twin với sa bàn IoT.', 'Điều khiển ánh sáng thực tế.'] },
        { title: 'Không gian Đa giác quan', desc: ['Trải nghiệm Thị giác, Thính giác, Khứu giác.', 'Tăng mức độ tương tác tại Sales Gallery.'] }
      ].map((item, i) => (
        <div key={i} className={`fade-up delay-${(i%5)+1}`} style={{ border: `1px solid ${palette.border}`, borderRadius: 24, padding: 32, flex: 1, height: '400px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 30, fontWeight: 'bold', marginBottom: 24, lineHeight: 1.2 }}>{item.title}</div>
          <ul style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 16, fontSize: 20, color: palette.muted }}>
            {item.desc.map((d, j) => <li key={j}>{d}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

// Slide 6
const Slide6: Page = () => (
  <div style={fill}>
    <Styles />
    <Title>MÔ HÌNH & CẤU TRÚC DOANH THU</Title>
    <div className="fade-up delay-1" style={{ background: palette.surface, borderRadius: 24, overflow: 'hidden', marginBottom: 40 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', background: palette.accent, color: '#fff', padding: '24px 32px', fontSize: 26, fontWeight: 'bold' }}>
        <div>Phân Khúc Giải Pháp</div>
        <div>Gói Nhỏ<br/><span style={{fontSize: 20, fontWeight: 'normal'}}>(250tr - 500tr)</span></div>
        <div>Gói Trung<br/><span style={{fontSize: 20, fontWeight: 'normal'}}>(700tr - 1.5 tỷ)</span></div>
        <div>Gói Lớn<br/><span style={{fontSize: 20, fontWeight: 'normal'}}>(2 tỷ - 5 tỷ)</span></div>
      </div>
      <div style={{ padding: '0 32px' }}>
        {[
          { a: 'Quy mô dự án', b: '1-2 Block / 0.5 - 2ha', c: '1.5 - 3ha', d: '200ha - >1000ha' },
          { a: 'Không gian 3D', b: 'Mô hình 3D cụm tòa nhà', c: 'Số hóa toàn bộ khu đô thị', d: 'Digital Twin hệ sinh thái đô thị' },
          { a: 'Trải nghiệm', b: 'Touch Kiosk cơ bản', c: 'Đồng bộ Sa bàn IoT & LED Wall', d: 'Tùy biến phần cứng đặc thù' },
          { a: 'Phân tích & CRM', b: 'Đồng bộ giỏ hàng cơ bản', c: 'CRM 2 chiều & Heatmap', d: 'Advanced Data Platform' }
        ].map((row, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', borderBottom: `1px solid ${palette.border}`, padding: '24px 0', fontSize: 22, gap: 20 }}>
            <div style={{ fontWeight: row.a === 'Quy mô dự án' ? 'bold' : 'normal' }}>{row.a}</div>
            <div style={{ color: palette.muted, fontWeight: row.a === 'Quy mô dự án' ? 'bold' : 'normal' }}>{row.b}</div>
            <div style={{ color: palette.muted, fontWeight: row.a === 'Quy mô dự án' ? 'bold' : 'normal' }}>{row.c}</div>
            <div style={{ color: palette.muted, fontWeight: row.a === 'Quy mô dự án' ? 'bold' : 'normal' }}>{row.d}</div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ display: 'flex', gap: 30 }}>
       <div className="fade-up delay-2" style={{ border: `1px solid ${palette.border}`, borderRadius: 20, padding: 32, flex: 1, textAlign: 'center' }}>
         <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 16 }}>Doanh thu theo giai đoạn</div>
         <div style={{ fontSize: 20, color: palette.muted }}>Phí khởi tạo nền tảng và Phí tùy biến dự án.</div>
       </div>
       <div className="fade-up delay-3" style={{ background: palette.surface, borderRadius: 20, padding: 32, flex: 1, textAlign: 'center' }}>
         <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 16 }}>Doanh Thu Định Kỳ</div>
         <div style={{ fontSize: 20, color: palette.muted }}>Phí bảo trì, vận hành định kỳ.</div>
       </div>
       <div className="fade-up delay-4" style={{ border: `1px solid ${palette.border}`, borderRadius: 20, padding: 32, flex: 1, textAlign: 'center' }}>
         <div style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 16 }}>Doanh Thu Mở Rộng</div>
         <div style={{ fontSize: 20, color: palette.muted }}>Phí phân tích dữ liệu và module mới.</div>
       </div>
    </div>
  </div>
);

// Slide 7
const Slide7: Page = () => (
  <div style={fill}>
    <Styles />
    <Title>MỨC ĐỘ HOÀN THIỆN VÀ LỘ TRÌNH</Title>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 100 }}>
      <div className="fade-up delay-1" style={{ position: 'relative', height: 4, background: `linear-gradient(90deg, #111318, ${palette.accent}, #111318)` }}>
        {[
          { t: 'Q1-Q2 / 2026', desc: ['Nghiên cứu & phát triển (R&D).', 'Tối ưu hóa kiến trúc lõi Unreal Engine và IoT.'], pos: '15%', top: true },
          { t: 'Q3 / 2026', desc: ['Hoàn thiện bản thương mại (MVP)', 'Triển khai dự án Pilot đầu tiên', 'Ghi nhận doanh thu'], pos: '38%', top: false },
          { t: 'Năm 2027', desc: ['Thương mại hóa diện rộng.', 'Tiếp cận mục tiêu 30 khách hàng.', 'Đạt điểm hòa vốn.'], pos: '62%', top: true },
          { t: 'Năm 2028+', desc: ['Mở rộng nền tảng sang các lĩnh vực Smart Building, Campus, City.'], pos: '85%', top: false }
        ].map((milestone, i) => (
          <div key={i} className={`fade-up delay-${(i%5)+2}`} style={{ position: 'absolute', left: milestone.pos, top: milestone.top ? 30 : -220, width: 350, transform: 'translateX(-50%)', textAlign: 'center' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: palette.bg, border: `4px solid ${palette.accent}`, position: 'absolute', top: milestone.top ? -47 : 202, left: '50%', transform: 'translateX(-50%)' }} />
            <div style={{ fontSize: 32, fontWeight: 'bold', color: palette.accent, marginBottom: 16 }}>{milestone.t}</div>
            <div style={{ fontSize: 22, color: palette.muted, lineHeight: 1.5 }}>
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
    <Title>MÔ HÌNH TRIỂN KHAI & HỆ SINH THÁI</Title>
    <div style={{ display: 'flex', gap: 20, marginTop: 40 }}>
      {[
        { t: 'Data Gathering', d: '(Tiếp nhận dữ liệu)', desc: 'Tiếp nhận bản vẽ, BIM/3D, quy hoạch và dữ liệu dự án.' },
        { t: 'Digital Twin Creation', d: '(Khởi tạo bản sao số)', desc: 'Chuyển đổi dữ liệu thành mô hình 3D tương tác.' },
        { t: 'System Integration', d: '(Tích hợp hệ thống)', desc: 'Kết nối Digital Twin với sa bàn, LED Wall, IoT.' },
        { t: 'Deployment & Operation', d: '(Bàn giao & Vận hành)', desc: 'Bàn giao hệ thống, đào tạo người dùng.' },
        { t: 'Data Analytics', d: '(Thu thập & Phân tích)', desc: 'Đồng bộ CRM, phân tích Heatmap tối ưu kinh doanh.' }
      ].map((step, i) => (
        <div key={i} className={`fade-up delay-${(i%5)+1}`} style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ background: '#1c6670', color: '#fff', padding: '30px 20px', borderRadius: 40, height: 160, display: 'flex', flexDirection: 'column', justifyContent: 'center', marginBottom: 30 }}>
            <div style={{ fontSize: 24, fontWeight: 'bold' }}>{step.t}</div>
            <div style={{ fontSize: 18 }}>{step.d}</div>
          </div>
          <div style={{ fontSize: 20, color: palette.muted, lineHeight: 1.5 }}>{step.desc}</div>
        </div>
      ))}
    </div>
    <div className="fade-up delay-5" style={{ borderTop: `2px solid ${palette.border}`, marginTop: 60, paddingTop: 40, position: 'relative' }}>
       <div style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', background: palette.bg, padding: '0 20px', fontSize: 28, fontWeight: 'bold' }}>Partners</div>
       <div style={{ display: 'flex', justifyContent: 'center', gap: 100 }}>
          <div style={{ textAlign: 'center' }}>
             <div style={{ fontSize: 30, fontWeight: 'bold' }}>PHƯƠNG NAM MODEL</div>
             <div style={{ fontSize: 22, color: palette.muted }}>Sản xuất sa bàn vật lý</div>
          </div>
          <div style={{ textAlign: 'center' }}>
             <div style={{ fontSize: 30, fontWeight: 'bold' }}>DEZOOR VISUALIZATION</div>
             <div style={{ fontSize: 22, color: palette.muted }}>Diễn hoạ</div>
          </div>
       </div>
    </div>
  </div>
);

// Slide 9
const Slide9: Page = () => (
  <div style={fill}>
    <Styles />
    <Title>ĐỘI NGŨ SÁNG LẬP</Title>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 60, flex: 1, justifyContent: 'center' }}>
      <div className="fade-up delay-1" style={{ background: 'linear-gradient(45deg, #12828b, #2ccbc0)', borderRadius: 40, padding: 40, textAlign: 'center', width: 500 }}>
         <div style={{ width: 160, height: 160, borderRadius: '50%', background: '#fff', margin: '0 auto 24px' }} />
         <div style={{ fontSize: 28, fontWeight: 'bold', color: '#fff' }}>Ths. NCS NGUYỄN VĂN TÙNG</div>
         <div style={{ fontSize: 24, color: '#fff' }}>MENTOR</div>
      </div>
      <div className="fade-up delay-2" style={{ display: 'flex', gap: 100, background: palette.surface, padding: 60, borderRadius: 40, width: '100%', justifyContent: 'center' }}>
         {[
           { n: 'NGUYỄN KIM XUÂN MI', r: 'Founder' },
           { n: 'VƯƠNG QUỐC VỸ', r: 'Co-Founder / CTO' },
           { n: 'TRƯƠNG GIA LUẬT', r: 'Kỹ sư Hệ thống & Lập trình' }
         ].map((p, i) => (
           <div key={i} className={`fade-up delay-${(i%5)+3}`} style={{ textAlign: 'center', flex: 1 }}>
             <div style={{ width: 180, height: 180, borderRadius: '50%', background: palette.border, margin: '0 auto 30px' }} />
             <div style={{ fontSize: 24, fontWeight: 'bold' }}>{p.n}</div>
             <div style={{ fontSize: 20, color: palette.accent, marginTop: 10 }}>{p.r}</div>
           </div>
         ))}
      </div>
    </div>
  </div>
);

// Slide 10
const Slide10: Page = () => (
  <div style={{ ...fill, justifyContent: 'center', alignItems: 'center' }}>
    <Styles />
    <div className="fade-up" style={{ fontSize: 56, fontWeight: 'bold', marginBottom: 20 }}>REXON</div>
    <div className="fade-up delay-1" style={{ fontSize: 140, fontWeight: 800 }}>thank you</div>
  </div>
);

export const meta: SlideMeta = {
  title: 'REXON Pitch Deck',
};

export default [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10] satisfies Page[];
