import {
  GOLDEN_RULES,
  HANDBOOK_REFERENCES,
  HANDBOOK_SECTIONS,
  HOTLINE_111,
  SUPPORT_CHANNELS,
} from '../data/handbook';
import { assetUrl } from './assets';

export const BOOK_ASSET_PATHS = [
  'assets/characters/hero_cover.png',
  'assets/events/cg_s2_club_harass.png',
  'assets/events/cg_s1_teasing_window.png',
  'assets/events/cg_s9_family_dinner.png',
  'assets/events/cg_s10_locked_safe.png',
  'assets/events/cg_s8_evidence_mom.png',
  'assets/events/cg_s10_cafe_phone.png',
  'assets/events/cg_s1_teacher_support.png',
] as const;

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function resolveImg(path: string, dataMap?: Record<string, string>): string {
  if (dataMap && dataMap[path]) return dataMap[path];
  return assetUrl(path);
}

export function buildPublishableBookHtml(imageDataMap?: Record<string, string>): string {
  const secIntro = HANDBOOK_SECTIONS[0];
  const secIdentify = HANDBOOK_SECTIONS[1];
  const secBounds = HANDBOOK_SECTIONS[2];
  const secSkills = HANDBOOK_SECTIONS[3];
  const secSupport = HANDBOOK_SECTIONS[4];

  const imgHero = resolveImg('assets/characters/hero_cover.png', imageDataMap);
  const imgCh1 = resolveImg('assets/events/cg_s2_club_harass.png', imageDataMap);
  const imgCh2 = resolveImg('assets/events/cg_s1_teasing_window.png', imageDataMap);
  const imgCh3 = resolveImg('assets/events/cg_s9_family_dinner.png', imageDataMap);
  const imgCh4 = resolveImg('assets/events/cg_s10_locked_safe.png', imageDataMap);
  const imgCh5 = resolveImg('assets/events/cg_s8_evidence_mom.png', imageDataMap);
  const imgCh6 = resolveImg('assets/events/cg_s10_cafe_phone.png', imageDataMap);
  const imgCh7 = resolveImg('assets/events/cg_s1_teacher_support.png', imageDataMap);

  const renderBullets = (items: string[]) =>
    `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;

  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CẨM NANG LĂNG KÍNH AN TOÀN — Ấn Bản Xuất Bản (Nhóm 2)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,700;9..144,800&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 landscape;
      margin: 8mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
      color: #3B2B28;
      background: #EBD2C9;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .export-toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #3B2B28;
      color: #FFFDFB;
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .export-btn {
      border: 2px solid #FFFDFB;
      background: #DF665D;
      color: #FFFFFF;
      font: inherit;
      font-weight: 700;
      padding: 8px 16px;
      border-radius: 9999px;
      cursor: pointer;
    }
    .book-wrapper {
      max-width: 1140px;
      margin: 20px auto;
      display: grid;
      gap: 22px;
      padding: 0 12px 32px;
    }
    .sheet {
      background: #FFFDF8;
      border: 3px solid #3B2B28;
      border-radius: 22px;
      padding: 18px 22px;
      min-height: 670px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 8px 24px rgba(59, 43, 40, 0.16);
      page-break-after: always;
      break-after: page;
    }
    .sheet:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    .cover-sheet {
      background: linear-gradient(155deg, #FFF4F0 0%, #FDF1D6 100%);
      text-align: center;
      justify-content: center;
      align-items: center;
      gap: 14px;
    }
    .cover-art {
      width: min(560px, 90%);
      aspect-ratio: 16 / 9.5;
      border: 3px solid #3B2B28;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 5px 0 #3B2B28;
    }
    .cover-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
    h1, h2, h3 {
      font-family: 'Fraunces', Georgia, serif;
      margin: 0;
      color: #3B2B28;
    }
    .spread {
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
      gap: 18px;
      flex: 1;
      align-items: start;
      margin: 10px 0;
    }
    .art-box {
      border: 2.5px solid #3B2B28;
      border-radius: 16px;
      overflow: hidden;
      aspect-ratio: 16 / 9.5;
      box-shadow: 0 3px 0 #3B2B28;
      margin-bottom: 10px;
    }
    .art-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .card {
      border: 2px solid #3B2B28;
      border-radius: 14px;
      padding: 10px 13px;
      background: #FFF9F3;
      font-size: 13px;
      line-height: 1.48;
      margin-bottom: 9px;
    }
    .callout { background: #E5F1E5; }
    .warn { background: #FCE8EB; }
    .amber { background: #FDF1D6; }
    ul { margin: 5px 0 0; padding-left: 18px; }
    li { margin-bottom: 3px; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; margin-bottom: 9px; }
    th, td { border: 1.5px solid #3B2B28; padding: 5px 8px; text-align: left; }
    th { background: #F9E6DF; }
    .folio {
      display: flex;
      justify-content: space-between;
      font-size: 11.5px;
      font-weight: 700;
      color: #765D57;
      border-top: 1.5px dashed rgba(59, 43, 40, 0.25);
      padding-top: 7px;
    }
    .rules-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    @media print {
      body { background: #FFFFFF; }
      .export-toolbar { display: none !important; }
      .book-wrapper { max-width: none; margin: 0; padding: 0; gap: 0; }
      .sheet {
        border-radius: 14px;
        box-shadow: none;
        min-height: 186mm;
        height: 188mm;
        padding: 10mm 12mm;
      }
    }
  </style>
</head>
<body>
  <div class="export-toolbar">
    <strong>Cẩm Nang Lăng Kính An Toàn — Ấn Bản Xuất Bản (10 Trang A4 Ngang)</strong>
    <button class="export-btn" onclick="window.print()">In / Xuất File PDF</button>
  </div>
  <main class="book-wrapper">
    <section class="sheet cover-sheet">
      <div style="border:2px solid #3B2B28;background:#FFFDFB;padding:5px 14px;border-radius:9999px;font-weight:800;font-size:12px;">
        DỰ ÁN GIÁO DỤC KỸ NĂNG — NHÓM 2 (TDSTKN) • ẤN BẢN XUẤT BẢN 2026
      </div>
      <h1 style="font-size:34px;line-height:1.15;">CẨM NANG LĂNG KÍNH AN TOÀN</h1>
      <p style="margin:0;font-size:16px;font-weight:700;color:#55403B;">
        Nhận diện Quấy rối, Bắt nạt &amp; Bảo vệ Ranh giới Cá nhân dành cho Học sinh THCS &amp; THPT
      </p>
      <div class="cover-art">
        <img src="${imgHero}" alt="Bìa Cẩm Nang Lăng Kính An Toàn" />
      </div>
      <p style="margin:0;max-width:600px;font-size:14px;line-height:1.5;font-weight:600;">
        “Mỗi người đều có quyền được sống, học tập và phát triển trong một môi trường an toàn, được tôn trọng và không có bạo lực.”
      </p>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:10px;">Lời Ngỏ, Thông Tin Xuất Bản &amp; Mục Lục</h2>
        <div class="spread">
          <div>
            <div class="card amber">
              <strong>Lời ngỏ</strong>
              <p style="margin:5px 0 0;">${escapeHtml(secIntro.intro)}</p>
            </div>
            <div class="card callout">
              <strong>Thông điệp cốt lõi</strong>
              <p style="margin:5px 0 0;">${escapeHtml(secIntro.highlightNote ?? '')}</p>
            </div>
            <div class="card">
              <strong>${escapeHtml(secIntro.subsections[0].title)}</strong>
              ${renderBullets(secIntro.subsections[0].bullets)}
            </div>
          </div>
          <div>
            <div class="card">
              <strong>Mục lục cuốn sách (10 trang)</strong>
              <ul>
                <li><strong>Trang 1:</strong> Bìa Trước — Cẩm Nang Lăng Kính An Toàn</li>
                <li><strong>Trang 2:</strong> Lời Ngỏ, Thông Tin Xuất Bản &amp; Mục Lục</li>
                <li><strong>Trang 3 — Chương 1:</strong> Quấy rối là gì? 4 hình thức phổ biến</li>
                <li><strong>Trang 4 — Chương 2:</strong> Bắt nạt (UNICEF), Bảng phân biệt &amp; Cảnh báo</li>
                <li><strong>Trang 5 — Chương 3:</strong> Ranh giới cá nhân &amp; Quyền được nói KHÔNG</li>
                <li><strong>Trang 6 — Chương 4:</strong> Sự đồng thuận &amp; Điều 21 Luật Trẻ em 2016</li>
                <li><strong>Trang 7 — Chương 5:</strong> 5 bước ứng phó &amp; An toàn không gian mạng</li>
                <li><strong>Trang 8 — Chương 6:</strong> Hỗ trợ bạn bè &amp; Tổng đài Quốc gia 111</li>
                <li><strong>Trang 9 — Chương 7:</strong> 10 Nguyên tắc vàng tự bảo vệ bản thân</li>
                <li><strong>Trang 10:</strong> Bìa Sau — Kênh trợ giúp &amp; Tài liệu tham khảo</li>
              </ul>
            </div>
            <div class="card">
              <strong>Thông tin ấn bản giáo dục</strong>
              <p style="margin:5px 0 0;">
                Biên soạn: Nhóm 2 (TDSTKN) • Gắn kết UNESCO SDGs (3, 4, 5, 10, 11, 16) • Đối chiếu ngày 03/12/2026.<br/>
                <em>Lưu ý: Nội dung mang tính giáo dục và nâng cao nhận thức.</em>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Cẩm Nang Lăng Kính An Toàn</span><span>Trang 2 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 1: Nhận Diện Hành Vi Quấy Rối</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh1}" alt="Chương 1" /></div>
            <div class="card amber">
              <strong>${escapeHtml(secIdentify.highlightNote ?? '')}</strong>
            </div>
          </div>
          <div>
            <div class="card"><p style="margin:0;">${escapeHtml(secIdentify.intro)}</p></div>
            <div class="card">
              <strong>${escapeHtml(secIdentify.subsections[0].title)}</strong>
              ${renderBullets(secIdentify.subsections[0].bullets)}
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 1 • Nhận diện quấy rối</span><span>Trang 3 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 2: Bắt Nạt, Bảng Phân Biệt &amp; Cảnh Báo</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh2}" alt="Chương 2" /></div>
            <div class="card">
              <strong>${escapeHtml(secIdentify.subsections[1].title)}</strong>
              ${renderBullets(secIdentify.subsections[1].bullets)}
            </div>
          </div>
          <div>
            <table>
              <thead><tr><th>Tiêu chí</th><th>Quấy rối</th><th>Bắt nạt</th></tr></thead>
              <tbody>
                ${(secIdentify.comparisonRows ?? [])
                  .map(
                    (r) =>
                      `<tr><td><strong>${escapeHtml(r.criteria)}</strong></td><td>${escapeHtml(
                        r.harassment
                      )}</td><td>${escapeHtml(r.bullying)}</td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>
            <div class="card warn">
              <strong>${escapeHtml(secIdentify.subsections[2].title)}</strong>
              ${renderBullets(secIdentify.subsections[2].bullets)}
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 2 • Bắt nạt &amp; Tín hiệu cảnh báo</span><span>Trang 4 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 3: Ranh Giới Cá Nhân &amp; Quyền Nói KHÔNG</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh3}" alt="Chương 3" /></div>
            <div class="card"><p style="margin:0;">${escapeHtml(secBounds.intro)}</p></div>
          </div>
          <div>
            <div class="card">
              <strong>${escapeHtml(secBounds.subsections[0].title)}</strong>
              ${renderBullets(secBounds.subsections[0].bullets)}
            </div>
            <div class="card callout">
              <strong>${escapeHtml(secBounds.subsections[1].title)}</strong>
              ${renderBullets(secBounds.subsections[1].bullets)}
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 3 • Quyền được nói KHÔNG</span><span>Trang 5 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 4: Sự Đồng Thuận &amp; Điều 21 Luật Trẻ Em 2016</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh4}" alt="Chương 4" /></div>
            <div class="card amber">
              <strong>Cơ sở pháp luật</strong>
              <p style="margin:5px 0 0;">${escapeHtml(secBounds.highlightNote ?? '')}</p>
            </div>
          </div>
          <div>
            <div class="card">
              <strong>${escapeHtml(secBounds.subsections[2].title)}</strong>
              ${renderBullets(secBounds.subsections[2].bullets)}
            </div>
            <div class="card">
              <strong>${escapeHtml(secBounds.subsections[3].title)}</strong>
              ${renderBullets(secBounds.subsections[3].bullets)}
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 4 • Luật Trẻ em năm 2016</span><span>Trang 6 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 5: Kỹ Năng Tự Bảo Vệ &amp; An Toàn Mạng</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh5}" alt="Chương 5" /></div>
            <div class="card">
              <strong>${escapeHtml(secSkills.subsections[1].title)}</strong>
              ${renderBullets(secSkills.subsections[1].bullets)}
            </div>
          </div>
          <div>
            <div class="card callout">
              <strong>${escapeHtml(secSkills.subsections[0].title)}</strong>
              ${renderBullets(secSkills.subsections[0].bullets)}
            </div>
            <div class="card">
              <strong>${escapeHtml(secSkills.subsections[2].title)}</strong>
              ${renderBullets(secSkills.subsections[2].bullets)}
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 5 • Tự bảo vệ trực tiếp &amp; trên mạng</span><span>Trang 7 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 6: Hỗ Trợ Bạn Bè &amp; Tổng Đài Quốc Gia 111</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh6}" alt="Chương 6" /></div>
            <div class="card callout">
              <strong>${escapeHtml(HOTLINE_111.title)} — 24/24 Miễn phí</strong>
              <p style="margin:5px 0 0;">${escapeHtml(HOTLINE_111.description)}</p>
            </div>
          </div>
          <div>
            ${secSupport.subsections
              .map(
                (sub) =>
                  `<div class="card"><strong>${escapeHtml(sub.title)}</strong>${renderBullets(
                    sub.bullets
                  )}</div>`
              )
              .join('')}
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 6 • Tổng đài Quốc gia 111</span><span>Trang 8 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:8px;">Chương 7: 10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân</h2>
        <div class="spread">
          <div>
            <div class="art-box"><img src="${imgCh7}" alt="Chương 7" /></div>
            <div class="card amber">
              <strong>Thông điệp nhớ mãi</strong>
              <p style="margin:5px 0 0;">Đừng im lặng trước những hành vi xâm phạm. Đừng thờ ơ trước những người cần giúp đỡ.</p>
            </div>
          </div>
          <div class="rules-grid">
            ${GOLDEN_RULES.map(
              (rule, idx) =>
                `<div class="card" style="margin:0;"><strong>${idx + 1}.</strong> ${escapeHtml(
                  rule
                )}</div>`
            ).join('')}
          </div>
        </div>
      </div>
      <div class="folio"><span>Chương 7 • 10 Nguyên tắc vàng</span><span>Trang 9 / 10</span></div>
    </section>

    <section class="sheet">
      <div>
        <h2 style="font-size:22px;margin-bottom:10px;">Bìa Sau — Kênh Trợ Giúp &amp; Tài Liệu Tham Khảo</h2>
        <div class="spread">
          <div>
            <div class="card callout">
              <strong>Khi nào bạn có thể liên hệ trợ giúp?</strong>
              <ul>
                ${SUPPORT_CHANNELS.map(
                  (c) =>
                    `<li><strong>${escapeHtml(c.source)}:</strong> ${escapeHtml(
                      c.whenToContact
                    )}</li>`
                ).join('')}
              </ul>
            </div>
          </div>
          <div>
            <div class="card">
              <strong>Tài liệu tham khảo tổng hợp</strong>
              ${renderBullets(HANDBOOK_REFERENCES)}
            </div>
            <div class="card amber">
              <strong>Lời kết</strong>
              <p style="margin:5px 0 0;">Cuốn sách thuộc dự án giáo dục kỹ năng <em>Lăng Kính An Toàn</em> (Nhóm 2 — TDSTKN). Chúc bạn luôn vững vàng, tự tin và an toàn!</p>
            </div>
          </div>
        </div>
      </div>
      <div class="folio"><span>Bìa Sau • Ấn bản xuất bản Lăng Kính An Toàn</span><span>Trang 10 / 10</span></div>
    </section>
  </main>
</body>
</html>`;
}

async function fetchAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    if (blob.size === 0) return null;
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function exportPublishableHtmlBook(): Promise<number> {
  const imageDataMap: Record<string, string> = {};
  await Promise.all(
    BOOK_ASSET_PATHS.map(async (relPath) => {
      const dataUrl = await fetchAsDataUrl(assetUrl(relPath));
      if (dataUrl) {
        imageDataMap[relPath] = dataUrl;
      }
    })
  );

  const html = buildPublishableBookHtml(imageDataMap);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  if (blob.size === 0) {
    throw new Error('Không thể tạo nội dung sách để xuất.');
  }

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'Cam_Nang_Lang_Kinh_An_Toan_Xuat_Ban.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  return blob.size;
}
