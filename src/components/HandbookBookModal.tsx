import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  HeartHandshake,
  PhoneCall,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  GOLDEN_RULES,
  HANDBOOK_REFERENCES,
  HANDBOOK_SECTIONS,
  HOTLINE_111,
  SUPPORT_CHANNELS,
} from '../data/handbook';
import { AvatarId, CharacterSpriteId } from '../types/game';
import { assetUrl } from '../utils/assets';
import { exportPublishableHtmlBook } from '../utils/bookExport';
import { soundEngine } from '../utils/sound';
import { CharacterAvatar } from './CharacterAvatar';

interface HandbookBookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface StorybookPageSpec {
  id: string;
  pageNumber: number;
  tabLabel: string;
  chapterBadge: string;
  title: string;
  subtitle: string;
  illustration: string;
  mascotAvatar: AvatarId;
  mascotSprite: CharacterSpriteId;
  mascotQuote: string;
  accentBg: string;
  accentColor: string;
  renderRightPage: () => React.ReactNode;
}

const RULE_PASTEL_COLORS = [
  '#FDE8E6',
  '#FDF1D6',
  '#E5F1E5',
  '#E8F1F7',
  '#F9E6DF',
];

export const HandbookBookModal: React.FC<HandbookBookModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDir, setFlipDir] = useState<'next' | 'prev'>('next');
  const [viewMode, setViewMode] = useState<'book' | 'print'>('book');
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handlePrintPdf = () => {
    soundEngine.playTap();
    window.print();
  };

  const handleExportHtml = async () => {
    soundEngine.playTap();
    setIsExporting(true);
    setExportStatus(null);
    try {
      const bytes = await exportPublishableHtmlBook();
      setExportStatus(`Đã xuất E-Book HTML (${Math.round(bytes / 1024)} KB)`);
    } catch {
      setExportStatus('Không thể tải file E-Book, hãy thử In / Xuất PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  const pages: StorybookPageSpec[] = [
    {
      id: 'cover',
      pageNumber: 1,
      tabLabel: 'Mở đầu',
      chapterBadge: 'Trang Bìa • Lời Ngỏ',
      title: 'Cuốn Sách Cẩm Nang Lăng Kính An Toàn',
      subtitle: 'Người bạn nhỏ đồng hành bảo vệ quyền riêng tư & ranh giới cá nhân',
      illustration: 'assets/characters/hero_cover.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'minhanh_relieved',
      mascotQuote:
        '“Bạn có quyền được tôn trọng, được an toàn và được lên tiếng!”',
      accentBg: '#FDE8E6',
      accentColor: '#C85047',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[0];
        return (
          <div style={{ display: 'grid', gap: 12 }}>
            <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
              <strong>Lời ngỏ dành cho bạn nhỏ</strong>
              <p style={{ margin: '6px 0 0', lineHeight: 1.55 }}>{sec.intro}</p>
            </div>
            {sec.highlightNote && (
              <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
                <strong style={{ color: '#2C7354' }}>Thông điệp cốt lõi</strong>
                <p style={{ margin: '5px 0 0', lineHeight: 1.5 }}>{sec.highlightNote}</p>
              </div>
            )}
            <div className="storybook-card">
              <strong style={{ fontSize: '0.94rem' }}>{sec.subsections[0].title}</strong>
              <ul className="storybook-list">
                {sec.subsections[0].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      },
    },
    {
      id: 'harassment',
      pageNumber: 2,
      tabLabel: 'Quấy rối',
      chapterBadge: 'Chương 1 • Nhận Diện',
      title: 'Quấy Rối Là Gì? 4 Dạng Thường Gặp',
      subtitle: 'Nhận ra sớm những lời nói, cử chỉ hay tin nhắn khiến bạn bất an',
      illustration: 'assets/events/cg_s2_club_harass.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'havy_determined',
      mascotQuote:
        '“Đùa thôi mà không phải lý do để làm bạn khó chịu hay sợ hãi!”',
      accentBg: '#FDF1D6',
      accentColor: '#9E600A',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[1];
        return (
          <div style={{ display: 'grid', gap: 10 }}>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
              {sec.intro}
            </p>
            <div className="storybook-card">
              <strong style={{ fontSize: '0.93rem' }}>{sec.subsections[0].title}</strong>
              <ul className="storybook-list">
                {sec.subsections[0].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            {sec.highlightNote && (
              <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
                <strong>Ghi nhớ nhỏ</strong>
                <p style={{ margin: '4px 0 0', lineHeight: 1.5 }}>{sec.highlightNote}</p>
              </div>
            )}
          </div>
        );
      },
    },
    {
      id: 'bullying',
      pageNumber: 3,
      tabLabel: 'Bắt nạt',
      chapterBadge: 'Chương 2 • UNICEF',
      title: 'Phân Biệt Quấy Rối & Bắt Nạt',
      subtitle: '3 dấu hiệu UNICEF và 5 tín hiệu cảnh báo cần chú ý ngay',
      illustration: 'assets/events/cg_s1_teasing_window.png',
      mascotAvatar: 'friend_male',
      mascotSprite: 'lan_uncomfortable',
      mascotQuote:
        '“Dù xảy ra một lần hay nhiều lần, cảm giác không an toàn đều cần được bảo vệ!”',
      accentBg: '#E8F1F7',
      accentColor: '#356384',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[1];
        return (
          <div style={{ display: 'grid', gap: 10 }}>
            <div className="storybook-card">
              <strong style={{ fontSize: '0.92rem' }}>{sec.subsections[1].title}</strong>
              <ul className="storybook-list">
                {sec.subsections[1].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            {sec.comparisonRows && (
              <div style={{ overflowX: 'auto' }}>
                <table className="storybook-table">
                  <thead>
                    <tr>
                      <th>Tiêu chí</th>
                      <th>Quấy rối</th>
                      <th>Bắt nạt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sec.comparisonRows.map((row) => (
                      <tr key={row.criteria}>
                        <td>
                          <strong>{row.criteria}</strong>
                        </td>
                        <td>{row.harassment}</td>
                        <td>{row.bullying}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="storybook-card" style={{ backgroundColor: '#FCE8EB' }}>
              <strong style={{ fontSize: '0.92rem', color: '#B3283A' }}>
                {sec.subsections[2].title}
              </strong>
              <ul className="storybook-list">
                {sec.subsections[2].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      },
    },
    {
      id: 'boundaries',
      pageNumber: 4,
      tabLabel: 'Nói KHÔNG',
      chapterBadge: 'Chương 3 • Ranh Giới',
      title: 'Ranh Giới Cá Nhân & Quyền Nói KHÔNG',
      subtitle: 'Cơ thể, cảm xúc và thông tin của bạn do chính bạn làm chủ',
      illustration: 'assets/events/cg_s9_family_dinner.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'minhanh_firm',
      mascotQuote:
        '“Một lời từ chối rõ ràng không cần lời giải thích dài dòng!”',
      accentBg: '#E5F1E5',
      accentColor: '#2C7354',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[2];
        return (
          <div style={{ display: 'grid', gap: 10 }}>
            <div className="storybook-card">
              <strong style={{ fontSize: '0.93rem' }}>{sec.subsections[0].title}</strong>
              <ul className="storybook-list">
                {sec.subsections[0].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
              <strong style={{ color: '#2C7354' }}>{sec.subsections[1].title}</strong>
              <ul className="storybook-list">
                {sec.subsections[1].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      },
    },
    {
      id: 'consent',
      pageNumber: 5,
      tabLabel: 'Luật 2016',
      chapterBadge: 'Chương 4 • Quyền Riêng Tư',
      title: 'Sự Đồng Thuận & Luật Trẻ Em 2016',
      subtitle: 'Im lặng không phải là đồng ý — Pháp luật luôn bảo vệ bạn',
      illustration: 'assets/events/cg_s10_locked_safe.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'havy_relieved',
      mascotQuote:
        '“Điều 21 Luật Trẻ em 2016 bảo vệ đời sống riêng tư và bí mật cá nhân của bạn!”',
      accentBg: '#F9E6DF',
      accentColor: '#C85047',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[2];
        return (
          <div style={{ display: 'grid', gap: 10 }}>
            {sec.highlightNote && (
              <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
                <strong>Căn cứ pháp luật bảo vệ trẻ em</strong>
                <p style={{ margin: '5px 0 0', lineHeight: 1.5 }}>{sec.highlightNote}</p>
              </div>
            )}
            <div className="storybook-card">
              <strong style={{ fontSize: '0.93rem' }}>{sec.subsections[2].title}</strong>
              <ul className="storybook-list">
                {sec.subsections[2].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="storybook-card" style={{ backgroundColor: '#E8F1F7' }}>
              <strong style={{ fontSize: '0.93rem', color: '#356384' }}>
                {sec.subsections[3].title}
              </strong>
              <ul className="storybook-list">
                {sec.subsections[3].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      },
    },
    {
      id: 'skills',
      pageNumber: 6,
      tabLabel: '5 Bước',
      chapterBadge: 'Chương 5 • Tự Bảo Vệ',
      title: '5 Bước Ứng Phó & An Toàn Mạng',
      subtitle: 'Cách bình tĩnh thoát nguy hiểm và lưu giữ chứng cứ số an toàn',
      illustration: 'assets/events/cg_s8_evidence_mom.png',
      mascotAvatar: 'mother',
      mascotSprite: 'mother_warm',
      mascotQuote:
        '“Lưu bằng chứng, chặn & báo cáo, rồi kể ngay cho bố mẹ hoặc thầy cô!”',
      accentBg: '#E5F1E5',
      accentColor: '#2C7354',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[3];
        return (
          <div style={{ display: 'grid', gap: 10 }}>
            {sec.subsections.map((sub) => (
              <div key={sub.title} className="storybook-card">
                <strong style={{ fontSize: '0.92rem' }}>{sub.title}</strong>
                <ul className="storybook-list">
                  {sub.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      },
    },
    {
      id: 'hotline',
      pageNumber: 7,
      tabLabel: 'Số 111',
      chapterBadge: 'Chương 6 • Trợ Giúp 24/24',
      title: 'Hỗ Trợ Bạn Bè & Tổng Đài Quốc Gia 111',
      subtitle: 'Không bao giờ đơn độc — Luôn có người đáng tin cậy ở bên bạn',
      illustration: 'assets/events/cg_s10_cafe_phone.png',
      mascotAvatar: 'staff',
      mascotSprite: 'staff_helpful',
      mascotQuote:
        '“Khi cần tư vấn hay giúp đỡ khẩn cấp, hãy gọi ngay số 111 miễn phí 24/24!”',
      accentBg: '#E5F1E5',
      accentColor: '#2C7354',
      renderRightPage: () => {
        const sec = HANDBOOK_SECTIONS[4];
        return (
          <div style={{ display: 'grid', gap: 10 }}>
            <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap',
                  marginBottom: 4,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#1F7258' }}>
                  <PhoneCall size={17} />
                  {HOTLINE_111.title}
                </span>
                <span
                  className="pill-badge"
                  style={{ backgroundColor: '#1F7258', color: '#FFFFFF' }}
                >
                  {HOTLINE_111.number} • Miễn phí 24/24
                </span>
              </div>
              <p style={{ margin: '4px 0 8px', lineHeight: 1.5 }}>{HOTLINE_111.description}</p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
                  gap: 6,
                }}
              >
                {SUPPORT_CHANNELS.map((ch) => (
                  <div
                    key={ch.source}
                    style={{
                      padding: '6px 9px',
                      borderRadius: 10,
                      border: '1.5px solid var(--border-ink)',
                      backgroundColor: '#FFFDFB',
                      fontSize: '0.8rem',
                    }}
                  >
                    <strong>{ch.source}</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                      {ch.whenToContact}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {sec.subsections.map((sub) => (
              <div key={sub.title} className="storybook-card">
                <strong style={{ fontSize: '0.92rem' }}>{sub.title}</strong>
                <ul className="storybook-list">
                  {sub.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      },
    },
    {
      id: 'golden',
      pageNumber: 8,
      tabLabel: '10 Nguyên tắc',
      chapterBadge: 'Trang Cuối • Tổng Kết',
      title: '10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân',
      subtitle: 'Ghi nhớ để sống an toàn, tự tin và tử tế mỗi ngày',
      illustration: 'assets/events/cg_s1_teacher_support.png',
      mascotAvatar: 'teacher',
      mascotSprite: 'teacher_kind',
      mascotQuote:
        '“Đừng im lặng trước xâm phạm. Đừng thờ ơ trước người cần giúp đỡ!”',
      accentBg: '#FDF1D6',
      accentColor: '#9E600A',
      renderRightPage: () => (
        <div style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={17} color="#9E600A" />
            <strong style={{ fontSize: '0.96rem' }}>
              10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân
            </strong>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
              gap: 7,
            }}
          >
            {GOLDEN_RULES.map((rule, idx) => (
              <div
                key={rule}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 10px',
                  borderRadius: 12,
                  border: '2px solid var(--border-ink)',
                  backgroundColor: RULE_PASTEL_COLORS[idx % RULE_PASTEL_COLORS.length],
                  fontSize: '0.83rem',
                  fontWeight: 700,
                  lineHeight: 1.35,
                }}
              >
                <span className="choice-letter" style={{ width: 24, height: 24, fontSize: '0.76rem' }}>
                  {idx + 1}
                </span>
                <span>{rule}</span>
              </div>
            ))}
          </div>

          <div className="storybook-card" style={{ backgroundColor: '#FFF4F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <ShieldCheck size={15} color="#2C7354" />
              <strong style={{ fontSize: '0.84rem' }}>Nguồn tham khảo đối chiếu</strong>
            </div>
            <ul className="storybook-list" style={{ fontSize: '0.78rem' }}>
              {HANDBOOK_REFERENCES.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
  ];

  const goPage = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(pages.length - 1, targetIndex));
    if (clamped === pageIndex) return;
    setFlipDir(clamped > pageIndex ? 'next' : 'prev');
    setPageIndex(clamped);
    soundEngine.playTap();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setFlipDir('next');
        setPageIndex((p) => {
          const next = Math.min(pages.length - 1, p + 1);
          if (next !== p) soundEngine.playTap();
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setFlipDir('prev');
        setPageIndex((p) => {
          const prev = Math.max(0, p - 1);
          if (prev !== p) soundEngine.playTap();
          return prev;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, pages.length]);

  if (!isOpen) return null;

  const currentPage = pages[pageIndex];

  return (
    <div
      className="modal-backdrop storybook-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storybook-title"
      onClick={onClose}
    >
      <div
        className="storybook-shell"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (viewMode !== 'book' || touchStartX.current === null) return;
          const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (deltaX < -48) goPage(pageIndex + 1);
          if (deltaX > 48) goPage(pageIndex - 1);
        }}
      >
        {/* Top Book Ribbon Header & Publish Actions */}
        <div className="storybook-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="storybook-badge-icon">
              <BookOpen size={18} color="#2C7354" />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FFFDFB', opacity: 0.92 }}>
                ẤN BẢN SÁCH TRANH GIÁO DỤC • NHÓM 2
              </div>
              <div
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  fontSize: 'clamp(0.98rem, 2vw, 1.22rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                Cẩm Nang An Toàn — Lăng Kính Nhỏ
              </div>
            </div>
          </div>

          <div className="storybook-publish-actions">
            <button
              type="button"
              className={`btn-ink ${viewMode === 'print' ? 'btn-safe' : 'btn-secondary'}`}
              onClick={() => {
                soundEngine.playTap();
                setViewMode((m) => (m === 'book' ? 'print' : 'book'));
              }}
              aria-label={viewMode === 'book' ? 'Xem bản xuất bản' : 'Quay lại đọc lật trang'}
            >
              <FileText size={15} />
              <span>{viewMode === 'book' ? 'Xem bản xuất bản (10 trang)' : 'Đọc lật trang'}</span>
            </button>

            <button
              type="button"
              className="btn-ink btn-secondary"
              onClick={handlePrintPdf}
              aria-label="In / Xuất PDF"
            >
              <Printer size={15} />
              <span>In / Xuất PDF</span>
            </button>

            <button
              type="button"
              className="btn-ink btn-secondary"
              disabled={isExporting}
              onClick={handleExportHtml}
              aria-label="Tải E-Book HTML"
            >
              <Download size={15} />
              <span>{isExporting ? 'Đang tạo...' : 'Tải E-Book HTML'}</span>
            </button>

            <button
              type="button"
              className="btn-ink btn-secondary"
              onClick={onClose}
              aria-label="Đóng sách cẩm nang"
            >
              <X size={16} />
              <span>Đóng sách</span>
            </button>
          </div>
        </div>

        {exportStatus && (
          <div className="storybook-export-status" role="status">
            {exportStatus}
          </div>
        )}

        {/* Playful Ribbon Bookmark Tabs (Book Reading Mode) */}
        {viewMode === 'book' && (
          <nav className="storybook-bookmarks" aria-label="Mục lục trang sách">
            {pages.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`storybook-bookmark ${idx === pageIndex ? 'is-active' : ''}`}
                onClick={() => goPage(idx)}
                aria-current={idx === pageIndex ? 'page' : undefined}
              >
                <span>
                  Trang {p.pageNumber}: {p.tabLabel}
                </span>
              </button>
            ))}
          </nav>
        )}

        {/* Mode 1: Animated Open Storybook Two-Page Spread */}
        {viewMode === 'book' && (
          <div className="storybook-stage">
            <div
              key={`${currentPage.id}-${flipDir}`}
              className={`storybook-spread flip-${flipDir}`}
            >
              <article className="storybook-page storybook-page-left">
                <div className="storybook-page-inner">
                  <span
                    className="pill-badge"
                    style={{
                      backgroundColor: currentPage.accentBg,
                      color: currentPage.accentColor,
                      marginBottom: 8,
                    }}
                  >
                    <HeartHandshake size={14} />
                    <span>{currentPage.chapterBadge}</span>
                  </span>

                  <h2 id="storybook-title" className="storybook-page-heading">
                    {currentPage.title}
                  </h2>
                  <p className="storybook-page-sub">{currentPage.subtitle}</p>

                  <div className="storybook-decal">
                    <img
                      src={assetUrl(currentPage.illustration)}
                      alt={currentPage.title}
                    />
                    <div className="storybook-mascot-sticker">
                      <CharacterAvatar
                        avatarId={currentPage.mascotAvatar}
                        sprite={currentPage.mascotSprite}
                        size={48}
                      />
                    </div>
                  </div>

                  <div className="storybook-quote-bubble">
                    {currentPage.mascotQuote}
                  </div>
                </div>
              </article>

              <article className="storybook-page storybook-page-right">
                <div className="storybook-page-inner">
                  {currentPage.renderRightPage()}
                </div>
              </article>
            </div>
          </div>
        )}

        {/* Mode 2 & Print Sheet: 10 Publishable A4 Landscape Pages */}
        <div
          className={`storybook-print-pages ${viewMode === 'print' ? 'is-preview-visible' : ''}`}
          aria-label="Ấn bản xuất bản 10 trang"
        >
          {/* Page 1: Publishable Front Cover */}
          <article className="print-sheet print-cover-sheet">
            <span className="pill-badge" style={{ backgroundColor: '#FFFDFB' }}>
              Bìa Trước • Ấn Bản Xuất Bản • Nhóm 2 (TDSTKN)
            </span>
            <h2 className="print-cover-title">CẨM NANG LĂNG KÍNH AN TOÀN</h2>
            <p className="print-cover-sub">
              Nhận diện Quấy rối, Bắt nạt &amp; Bảo vệ Ranh giới Cá nhân dành cho Học sinh THCS &amp; THPT
            </p>
            <div className="print-cover-art">
              <img src={assetUrl('assets/characters/hero_cover.png')} alt="Bìa sách Cẩm Nang Lăng Kính An Toàn" />
            </div>
            <p style={{ margin: 0, maxWidth: 640, fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.5 }}>
              “Mỗi người đều có quyền được sống, học tập và phát triển trong một môi trường an toàn,
              được tôn trọng và không có bạo lực.”
            </p>
            <div className="print-folio">
              <span>Ấn bản Giáo dục Kỹ năng • UNESCO SDGs 3, 4, 5, 10, 11, 16</span>
              <span>Trang 1 / 10</span>
            </div>
          </article>

          {/* Page 2: Colophon, Preface & Table of Contents */}
          <article className="print-sheet">
            <div className="print-sheet-header">
              <span className="pill-badge" style={{ backgroundColor: '#FDF1D6' }}>
                Lời Ngỏ, Thông Tin Xuất Bản &amp; Mục Lục
              </span>
            </div>
            <div className="print-sheet-grid">
              <div>{pages[0].renderRightPage()}</div>
              <div style={{ display: 'grid', gap: 10 }}>
                <div className="storybook-card">
                  <strong>Mục lục Ấn bản (10 trang A4 ngang)</strong>
                  <ul className="storybook-list">
                    <li>Trang 1: Bìa Trước — Cẩm Nang Lăng Kính An Toàn</li>
                    <li>Trang 2: Lời Ngỏ, Thông Tin Xuất Bản &amp; Mục Lục</li>
                    {pages.slice(1).map((pg, idx) => (
                      <li key={pg.id}>
                        Trang {idx + 3}: {pg.title}
                      </li>
                    ))}
                    <li>Trang 10: Bìa Sau — Kênh Hỗ Trợ &amp; Tài Liệu Tham Khảo</li>
                  </ul>
                </div>
                <div className="storybook-callout" style={{ backgroundColor: '#FFF4F0' }}>
                  <strong>Thông tin ấn bản</strong>
                  <p style={{ margin: '5px 0 0', lineHeight: 1.5 }}>
                    Biên soạn: Nhóm 2 (TDSTKN) • Đối chiếu tài liệu: 03/12/2026 • Mang tính giáo dục
                    và nâng cao nhận thức tự bảo vệ bản thân.
                  </p>
                </div>
              </div>
            </div>
            <div className="print-folio">
              <span>Cẩm Nang Lăng Kính An Toàn</span>
              <span>Trang 2 / 10</span>
            </div>
          </article>

          {/* Pages 3-9: Illustrated Chapter Spreads */}
          {pages.slice(1).map((pg, idx) => (
            <article key={`print-${pg.id}`} className="print-sheet">
              <div className="print-sheet-header">
                <span
                  className="pill-badge"
                  style={{ backgroundColor: pg.accentBg, color: pg.accentColor }}
                >
                  {pg.chapterBadge}
                </span>
                <strong style={{ fontFamily: 'var(--raw-font-display)', fontSize: '1.15rem' }}>
                  {pg.title}
                </strong>
              </div>
              <div className="print-sheet-grid">
                <div>
                  <div className="storybook-decal">
                    <img src={assetUrl(pg.illustration)} alt={pg.title} />
                  </div>
                  <div className="storybook-quote-bubble">{pg.mascotQuote}</div>
                </div>
                <div>{pg.renderRightPage()}</div>
              </div>
              <div className="print-folio">
                <span>{pg.title}</span>
                <span>Trang {idx + 3} / 10</span>
              </div>
            </article>
          ))}

          {/* Page 10: Back Cover & Support Channels */}
          <article className="print-sheet print-back-sheet">
            <div className="print-sheet-header">
              <span className="pill-badge" style={{ backgroundColor: '#E5F1E5', color: '#2C7354' }}>
                Bìa Sau • Kênh Hỗ Trợ &amp; Tham Khảo
              </span>
            </div>
            <div className="print-sheet-grid">
              <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
                <strong style={{ color: '#2C7354', fontSize: '0.96rem' }}>
                  Đường Dây Nóng &amp; Kênh Hỗ Trợ Khẩn Cấp
                </strong>
                <ul className="storybook-list">
                  {SUPPORT_CHANNELS.map((ch) => (
                    <li key={ch.source}>
                      <strong>{ch.source}:</strong> {ch.whenToContact}
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <div className="storybook-card">
                  <strong>Tài liệu tham khảo tổng hợp</strong>
                  <ul className="storybook-list">
                    {HANDBOOK_REFERENCES.map((ref) => (
                      <li key={ref}>{ref}</li>
                    ))}
                  </ul>
                </div>
                <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
                  <strong>Thông điệp cuối cùng</strong>
                  <p style={{ margin: '5px 0 0', lineHeight: 1.5 }}>
                    Đừng im lặng trước những hành vi xâm phạm. Đừng thờ ơ trước những người cần giúp đỡ!
                  </p>
                </div>
              </div>
            </div>
            <div className="print-folio">
              <span>Bìa Sau • Lăng Kính An Toàn (Nhóm 2 — TDSTKN)</span>
              <span>Trang 10 / 10</span>
            </div>
          </article>
        </div>

        {/* Bottom Page-Turn Footer (Book Reading Mode) */}
        {viewMode === 'book' && (
          <div className="storybook-footer">
            <button
              type="button"
              className="btn-ink btn-secondary"
              disabled={pageIndex === 0}
              onClick={() => goPage(pageIndex - 1)}
              aria-label="Trang trước"
            >
              <ArrowLeft size={16} />
              <span>Trang trước</span>
            </button>

            <span className="pill-badge" style={{ backgroundColor: '#FFFDFB' }}>
              Trang {pageIndex + 1} / {pages.length}
            </span>

            {pageIndex < pages.length - 1 ? (
              <button
                type="button"
                className="btn-ink btn-primary"
                onClick={() => goPage(pageIndex + 1)}
                aria-label="Trang sau"
              >
                <span>Trang sau</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                className="btn-ink btn-safe"
                onClick={onClose}
                aria-label="Hoàn thành đọc sách"
              >
                <span>Xong! Quay lại chơi game</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
