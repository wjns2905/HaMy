import React, { useState } from 'react';
import {
  BookHeart,
  BookOpen,
  Compass,
  Info,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DAYS, SCENARIOS } from '../data/scenarios';
import { SavedProgress } from '../types/game';
import { assetUrl } from '../utils/assets';
import {
  MAX_RAW_SCORE,
  TOTAL_SCENARIOS,
  calculateConvertedScore,
  calculateRawScore,
} from '../utils/scoring';

interface TitleScreenProps {
  progress: SavedProgress;
  onStartNew: () => void;
  onContinue: () => void;
  onJumpToScenario: (scenarioIndex: number) => void;
  onOpenNotebook: () => void;
  onOpenHandbook: () => void;
  onToggleSound: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  progress,
  onStartNew,
  onContinue,
  onJumpToScenario,
  onOpenNotebook,
  onOpenHandbook,
  onToggleSound,
}) => {
  const [showChapters, setShowChapters] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const completedCount = progress.completedScenarioIds.length;
  const hasProgress = completedCount > 0 || progress.currentScenarioIndex > 0;
  const currentScore = calculateConvertedScore(
    calculateRawScore(progress.firstAttemptPoints)
  );

  return (
    <div className="title-shell">
      <header className="title-topbar">
        <div className="pill-badge" style={{ backgroundColor: '#FFFDF8' }}>
          <ShieldCheck size={16} color="#1F7258" />
          <span>Dự án Giáo dục Kỹ năng — Nhóm 2 (TDSTKN)</span>
        </div>

        <div className="hud-group">
          <button
            type="button"
            className="hud-icon-btn"
            onClick={onOpenNotebook}
            aria-label="Mở Sổ tay An toàn"
          >
            <BookOpen size={16} />
            <span>Sổ tay ({progress.unlockedKnowledgeIds.length}/{TOTAL_SCENARIOS})</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => setShowInfo(true)}
            aria-label="Thông tin trò chơi và mục tiêu UNESCO SDGs"
          >
            <Info size={16} />
            <span>Giới thiệu</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={onToggleSound}
            aria-label={progress.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {progress.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </header>

      <main className="title-grid">
        <section>
          <div
            className="pill-badge"
            style={{ backgroundColor: '#FEF2D9', color: '#4A3328' }}
          >
            <span>Nhập vai góc nhìn thứ nhất • 7 Ngày • {TOTAL_SCENARIOS} Tình huống</span>
          </div>

          <h1 className="title-display">
            Lăng Kính An Toàn:
            <br />7 Ngày Trong Thân Phận Mới
          </h1>

          <p
            style={{
              fontSize: '1.02rem',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
              margin: '0 0 18px',
              maxWidth: 540,
            }}
          >
            Mỗi sáng thức dậy trong một hoàn cảnh và danh tính khác nhau, bạn sẽ quan sát
            bối cảnh, lắng nghe và đưa ra quyết định trước những tình huống quấy rối,
            body shaming hay xâm phạm quyền riêng tư để bảo vệ mình và những người xung quanh.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 18,
            }}
          >
            {hasProgress ? (
              <>
                <button
                  type="button"
                  className="btn-ink btn-primary"
                  onClick={onContinue}
                >
                  <Play size={18} />
                  <span>
                    Tiếp tục ({completedCount}/{TOTAL_SCENARIOS} tình huống • {currentScore}đ)
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-ink btn-secondary"
                  onClick={onStartNew}
                >
                  <RotateCcw size={17} />
                  <span>Chơi lại từ đầu</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn-ink btn-primary"
                onClick={onStartNew}
              >
                <Play size={18} />
                <span>Bắt đầu Ngày 1</span>
              </button>
            )}

            <button
              type="button"
              className="btn-ink btn-safe"
              onClick={onOpenHandbook}
            >
              <BookHeart size={18} />
              <span>Cẩm Nang An Toàn</span>
            </button>

            <button
              type="button"
              className="btn-ink btn-secondary"
              onClick={() => setShowChapters(true)}
            >
              <Compass size={17} />
              <span>Chọn Ngày (1–7)</span>
            </button>
          </div>

          <div className="card-ink title-meta-grid">
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                THỂ LOẠI
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: 2 }}>
                Giải đố • Giáo dục
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                ĐỐI TƯỢNG
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: 2 }}>
                Học sinh THCS & THPT
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                THỜI LƯỢNG
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: 2 }}>
                ~20 phút (Thang 100đ)
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="title-hero-frame">
            <img
              src={assetUrl('assets/characters/hero_cover.png')}
              alt="Minh họa các bạn học sinh đồng hành trong Lăng Kính An Toàn"
            />
          </div>
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              marginTop: 10,
              textAlign: 'center',
              fontWeight: 500,
            }}
          >
            “Bất kỳ ai cũng xứng đáng được tôn trọng, lắng nghe và bảo vệ an toàn.”
          </p>
        </section>
      </main>

      <footer
        style={{
          maxWidth: 1240,
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>Thang điểm tính theo lựa chọn đầu tiên (tối đa {MAX_RAW_SCORE}đ quy đổi về 100đ).</span>
        <span>Hỗ trợ lưu tiến trình tự động trên trình duyệt.</span>
      </footer>

      {showChapters && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapters-title"
          onClick={() => setShowChapters(false)}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <h2
                id="chapters-title"
                style={{ fontFamily: 'var(--raw-font-display)', margin: 0, fontSize: '1.4rem' }}
              >
                Chọn Ngày & Tình huống
              </h2>
              <button
                type="button"
                className="btn-ink btn-secondary"
                style={{ padding: '7px 14px' }}
                onClick={() => setShowChapters(false)}
              >
                Đóng
              </button>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {DAYS.map((day) => {
                const dayScenarios = day.scenarioIds
                  .map((id) => ({
                    idx: SCENARIOS.findIndex((s) => s.id === id),
                    sc: SCENARIOS.find((s) => s.id === id),
                  }))
                  .filter((item): item is { idx: number; sc: (typeof SCENARIOS)[number] } =>
                    Boolean(item.sc && item.idx >= 0)
                  );
                const firstScenarioIdx = dayScenarios[0]?.idx ?? 0;
                const doneInDay = day.scenarioIds.filter((id) =>
                  progress.completedScenarioIds.includes(id)
                ).length;

                return (
                  <div
                    key={day.day}
                    className="card-ink"
                    style={{
                      padding: 14,
                      boxShadow: 'var(--shadow-card-sm)',
                      display: 'grid',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 14,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 'min(100%, 220px)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span
                            className="pill-badge"
                            style={{
                              padding: '2px 9px',
                              fontSize: '0.75rem',
                              backgroundColor:
                                doneInDay === day.scenarioIds.length
                                  ? 'var(--status-safe-bg)'
                                  : 'var(--raw-amber-100)',
                            }}
                          >
                            Ngày {day.day} ({doneInDay}/{day.scenarioIds.length})
                          </span>
                          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                            Thân phận: {day.personaName}
                          </span>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{day.title}</div>
                      </div>

                      <button
                        type="button"
                        className="btn-ink btn-primary"
                        style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                        onClick={() => {
                          setShowChapters(false);
                          onJumpToScenario(firstScenarioIdx);
                        }}
                      >
                        Vào Ngày {day.day}
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 8,
                        paddingTop: 8,
                        borderTop: '1.5px dashed rgba(42, 27, 20, 0.14)',
                      }}
                    >
                      {dayScenarios.map(({ idx, sc }) => (
                        <button
                          key={sc.id}
                          type="button"
                          className="btn-ink btn-secondary"
                          style={{
                            padding: '5px 10px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            borderRadius: 10,
                          }}
                          onClick={() => {
                            setShowChapters(false);
                            onJumpToScenario(idx);
                          }}
                        >
                          {sc.title}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {showInfo && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-title"
          onClick={() => setShowInfo(false)}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <h2
                id="info-title"
                style={{ fontFamily: 'var(--raw-font-display)', margin: 0, fontSize: '1.4rem' }}
              >
                Về dự án & Luật chơi
              </h2>
              <button
                type="button"
                className="btn-ink btn-secondary"
                style={{ padding: '7px 14px' }}
                onClick={() => setShowInfo(false)}
              >
                Đóng
              </button>
            </div>

            <div style={{ display: 'grid', gap: 12, lineHeight: 1.6, fontSize: '0.95rem' }}>
              <div className="card-ink" style={{ padding: 14, boxShadow: 'var(--shadow-card-sm)' }}>
                <strong>1. Ý tưởng cốt lõi (Nhóm 2 — TDSTKN)</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
                  Người chơi liên tục thức dậy trong thân phận của những người khác nhau qua 7 ngày
                  ({TOTAL_SCENARIOS} tình huống thực tế), nhận ra rằng bất kỳ ai cũng có thể đối diện với hành vi
                  quấy rối, body shaming hoặc xâm phạm quyền riêng tư.
                </p>
              </div>

              <div className="card-ink" style={{ padding: 14, boxShadow: 'var(--shadow-card-sm)' }}>
                <strong>2. Quy trình 5 bước mỗi tình huống</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
                  (1) Nhận diện thân phận ngày mới → (2) Khám phá điểm tương tác trong bối cảnh →
                  (3) Theo dõi hội thoại góc nhìn thứ nhất → (4) Chọn 1 trong 4 phương án → (5) Xem
                  kết quả, cách xử lý an toàn & mở khóa Thẻ Kiến Thức.
                </p>
              </div>

              <div className="card-ink" style={{ padding: 14, boxShadow: 'var(--shadow-card-sm)' }}>
                <strong>3. Gắn kết Mục tiêu Phát triển Bền vững (UNESCO SDGs)</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
                  Trò chơi đóng góp trực tiếp vào <strong>SDG 3</strong> (Sức khỏe tinh thần &amp; an
                  toàn số), <strong>SDG 4</strong> (Giáo dục chất lượng &amp; môi trường học đường
                  an toàn), <strong>SDG 5</strong> (Bình đẳng giới &amp; chống quấy rối),{' '}
                  <strong>SDG 10</strong> (Giảm bất bình đẳng), <strong>SDG 11</strong> (Không gian
                  đô thị an toàn) và <strong>SDG 16</strong> (Bảo vệ quyền riêng tư &amp; công lý).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
