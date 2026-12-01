import React, { useEffect } from 'react';
import { BookOpen, CheckCircle2, Lock, X } from 'lucide-react';
import { SCENARIOS } from '../data/scenarios';

interface NotebookModalProps {
  isOpen: boolean;
  unlockedIds: string[];
  onClose: () => void;
}

export const NotebookModal: React.FC<NotebookModalProps> = ({
  isOpen,
  unlockedIds,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-heading"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                border: '2px solid var(--border-ink)',
                backgroundColor: 'var(--status-safe-bg)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <BookOpen size={20} color="#1F7258" />
            </div>
            <div>
              <h2
                id="notebook-heading"
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  margin: 0,
                  fontSize: '1.35rem',
                }}
              >
                Sổ Tay Kiến Thức An Toàn
              </h2>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Đã mở khóa {unlockedIds.length} / {SCENARIOS.length} thẻ kỹ năng
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-ink btn-secondary"
            style={{ padding: '7px 14px' }}
            onClick={onClose}
            aria-label="Đóng sổ tay"
          >
            <X size={16} />
            <span>Đóng</span>
          </button>
        </div>

        {unlockedIds.length === 0 && (
          <div
            className="card-ink"
            style={{
              padding: 14,
              marginBottom: 14,
              backgroundColor: 'var(--raw-amber-100)',
              boxShadow: 'var(--shadow-card-sm)',
              fontSize: '0.92rem',
            }}
          >
            Hãy hoàn thành các tình huống trong từng ngày để thu thập đầy đủ 12 Thẻ Kiến Thức Tự Bảo Vệ.
          </div>
        )}

        <div style={{ display: 'grid', gap: 12 }}>
          {SCENARIOS.map((sc) => {
            const unlocked = unlockedIds.includes(sc.id);
            return (
              <div
                key={sc.id}
                className="card-ink"
                style={{
                  padding: 14,
                  boxShadow: 'var(--shadow-card-sm)',
                  backgroundColor: unlocked ? 'var(--bg-surface)' : 'var(--bg-surface-muted)',
                  opacity: unlocked ? 1 : 0.78,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 6,
                  }}
                >
                  <span
                    className="pill-badge"
                    style={{
                      padding: '2px 10px',
                      fontSize: '0.75rem',
                      backgroundColor: unlocked
                        ? 'var(--status-safe-bg)'
                        : 'var(--bg-surface)',
                      color: unlocked ? 'var(--status-safe)' : 'var(--text-muted)',
                    }}
                  >
                    {unlocked ? <CheckCircle2 size={13} /> : <Lock size={13} />}
                    <span>
                      Ngày {sc.day} • Tình huống {sc.number}
                    </span>
                  </span>

                  {unlocked && (
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {sc.knowledgeCard.sdgTag}
                    </span>
                  )}
                </div>

                {unlocked ? (
                  <>
                    <h3 style={{ margin: '4px 0 6px', fontSize: '1rem' }}>
                      {sc.knowledgeCard.heading}
                    </h3>
                    <p
                      style={{
                        margin: '0 0 8px',
                        fontSize: '0.9rem',
                        lineHeight: 1.55,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {sc.knowledgeCard.message}
                    </p>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: 18,
                        fontSize: '0.86rem',
                        color: 'var(--text-primary)',
                        display: 'grid',
                        gap: 4,
                      }}
                    >
                      {sc.knowledgeCard.keyTips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    <strong>{sc.title}</strong> — Hoàn thành tình huống này để mở khóa thẻ kiến thức.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
