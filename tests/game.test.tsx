import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, beforeEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {
  MAX_RAW_SCORE,
  calculateConvertedScore,
  calculateRawScore,
  getRankForScore,
  RANK_TIERS,
} from '../src/utils/scoring';
import { DAYS, SCENARIOS } from '../src/data/scenarios';
import { App } from '../src/App';

describe('Scoring & Rank System (FINAL PITCH rules)', () => {
  it('defines max raw score as 120 across 12 scenarios', () => {
    expect(MAX_RAW_SCORE).toBe(120);
    expect(SCENARIOS).toHaveLength(12);
    expect(DAYS).toHaveLength(7);
  });

  it('converts raw score out of 120 to 100-point scale accurately', () => {
    expect(calculateConvertedScore(120)).toBe(100);
    expect(calculateConvertedScore(0)).toBe(0);
    expect(calculateConvertedScore(60)).toBe(50);
    expect(calculateConvertedScore(108)).toBe(90);
    expect(calculateConvertedScore(96)).toBe(80);
  });

  it('calculates total raw score from first-attempt map only', () => {
    const attempts = {
      s1: 10,
      s2: 5,
      s3: 10,
      s4: 2,
      s5: 10,
    };
    expect(calculateRawScore(attempts)).toBe(37);
  });

  it('assigns exact rank tiers per document specification', () => {
    expect(RANK_TIERS).toHaveLength(4);
    expect(getRankForScore(100).title).toBe('Chuyên gia bảo vệ');
    expect(getRankForScore(90).title).toBe('Chuyên gia bảo vệ');
    expect(getRankForScore(89).title).toBe('Người chơi an toàn');
    expect(getRankForScore(80).title).toBe('Người chơi an toàn');
    expect(getRankForScore(79).title).toBe('Đang học cách tự bảo vệ');
    expect(getRankForScore(60).title).toBe('Đang học cách tự bảo vệ');
    expect(getRankForScore(59).title).toBe('Cần trang bị thêm kiến thức');
    expect(getRankForScore(0).title).toBe('Cần trang bị thêm kiến thức');
  });
});

describe('Scenario Data & Asset Integrity', () => {
  it('ensures every scenario has 4 choices (A-D), one +10 optimal choice, and existing image file', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, 'assets/characters/hero_cover.png'))).toBe(true);

    for (const scenario of SCENARIOS) {
      expect(scenario.choices).toHaveLength(4);
      const letters = scenario.choices.map((c) => c.id).sort();
      expect(letters).toEqual(['A', 'B', 'C', 'D']);

      const optimalChoices = scenario.choices.filter((c) => c.isOptimal);
      expect(optimalChoices).toHaveLength(1);
      expect(optimalChoices[0].points).toBe(10);

      expect(scenario.hotspots.length).toBeGreaterThanOrEqual(2);
      expect(scenario.dialogueLines.length).toBeGreaterThanOrEqual(1);
      expect(scenario.resolutionDialogue.length).toBeGreaterThanOrEqual(1);
      expect(scenario.knowledgeCard.message.length).toBeGreaterThan(20);

      const assetPath = path.join(publicDir, scenario.sceneImage);
      expect(fs.existsSync(assetPath)).toBe(true);

      if (scenario.dialogueScene) {
        expect(fs.existsSync(path.join(publicDir, scenario.dialogueScene))).toBe(true);
      }
      if (scenario.resolutionScene) {
        expect(fs.existsSync(path.join(publicDir, scenario.resolutionScene))).toBe(true);
      }

      const spriteIds = [
        scenario.introSprite,
        ...scenario.dialogueLines.map((l) => l.sprite),
        ...scenario.resolutionDialogue.map((l) => l.sprite),
      ].filter(Boolean);
      expect(spriteIds.length).toBeGreaterThanOrEqual(2);
      for (const sp of spriteIds) {
        const spPath = path.join(publicDir, 'assets/characters/sprites', `${sp}.png`);
        expect(fs.existsSync(spPath)).toBe(true);
      }
    }

    for (const day of DAYS) {
      if (day.personaSprite) {
        const spPath = path.join(
          publicDir,
          'assets/characters/sprites',
          `${day.personaSprite}.png`
        );
        expect(fs.existsSync(spPath)).toBe(true);
      }
    }
  });

  it('maps every day scenarioId to an existing scenario in order 1..12', () => {
    const dayScenarioIds = DAYS.flatMap((d) => d.scenarioIds);
    expect(dayScenarioIds).toEqual(SCENARIOS.map((s) => s.id));
  });
});

describe('App Gameplay Flow (UI Integration)', () => {
  beforeEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('enforces viewing all hotspots and all dialogue lines before allowing choices', () => {
    render(<App />);

    // Title screen
    expect(screen.getByText(/Lăng Kính An Toàn/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu Ngày 1/i }));

    // Day 1 Intro
    expect(screen.getByText(/Ngày 1: Lớp học/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quan sát bối cảnh xung quanh/i }));

    // Explore hotspots: button must remain disabled until ALL hotspots are inspected
    const enterBtn = screen.getByRole('button', { name: /Bước vào tình huống/i });
    expect(enterBtn).toBeDisabled();

    fireEvent.click(screen.getAllByRole('button', { name: /Bàn học & Balo/i })[0]);
    expect(screen.getByText(/Đã quan sát: 1\/2 điểm/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Thu nhỏ toàn cảnh/i })).toBeInTheDocument();
    expect(enterBtn).toBeDisabled();

    fireEvent.click(screen.getAllByRole('button', { name: /Bảng lớp & Bục giảng/i })[0]);
    expect(screen.getByText(/Đã quan sát: 2\/2 điểm/i)).toBeInTheDocument();
    expect(enterBtn).not.toBeDisabled();
    fireEvent.click(enterBtn);

    // Dialogue: skip button must NOT exist; step through all lines cleanly
    expect(screen.queryByRole('button', { name: /Tới phần lựa chọn/i })).not.toBeInTheDocument();
    const s1Lines = SCENARIOS[0].dialogueLines.length;
    for (let i = 0; i < s1Lines; i++) {
      fireEvent.click(screen.getByRole('button', { name: /Tiếp tục/i }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Đưa ra lựa chọn/i }));

    // Pick suboptimal choice D (0 pts) first, then verify first-attempt lock on retry
    fireEvent.click(screen.getByRole('button', { name: /Cười hùa theo/i }));
    expect(screen.getByText(/Điểm phương án D: \+0đ/i)).toBeInTheDocument();

    // Retry and pick B (+10)
    fireEvent.click(screen.getByRole('button', { name: /Thử chọn cách xử lý an toàn hơn/i }));
    fireEvent.click(screen.getByRole('button', { name: /Giữ bình tĩnh, không sa vào đôi co/i }));
    expect(screen.getByText(/Lựa chọn an toàn tối ưu!/i)).toBeInTheDocument();
    expect(screen.getByText(/\(Lần đầu: \+0đ\)/i)).toBeInTheDocument();

    // Proceed to Resolution & Knowledge Card
    fireEvent.click(screen.getByRole('button', { name: /Xem diễn biến xử lý an toàn/i }));
    expect(screen.getByText(/Bảo vệ bản thân trước hành vi Body Shaming/i)).toBeInTheDocument();
  });
});
