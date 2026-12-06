'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { themes } from './ThemeProvider';
import type { Theme } from './ThemeProvider';
import { useTheme } from './ThemeProvider';
import styles from './theme-switcher.module.css';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = themes.find((item) => item.id === theme) ?? themes[0];
  const selectedIndex = Math.max(0, themes.findIndex((item) => item.id === theme));

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  const openList = () => {
    setActive(selectedIndex);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => optionRefs.current[selectedIndex]?.focus(), 0);
    return () => window.clearTimeout(id);
  }, [open, selectedIndex]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (listRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const choose = (id: Theme) => {
    setTheme(id);
    close();
  };

  const onButtonKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openList();
  };

  const onListKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      const option = themes[active];
      if (option) {
        event.preventDefault();
        choose(option.id);
      }
      return;
    }
    const last = themes.length - 1;
    let next = active;
    if (event.key === 'ArrowDown') next = active === last ? 0 : active + 1;
    else if (event.key === 'ArrowUp') next = active === 0 ? last : active - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    setActive(next);
    optionRefs.current[next]?.focus();
  };

  return (
    <div className={styles.wrap}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="theme-menu"
        aria-label={`Theme: ${current.name}. Change site theme`}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onButtonKey}
      >
        <span className={styles.triggerWord}>Theme</span>
        <span className={styles.triggerSep} aria-hidden="true">
          //
        </span>
        <span className={styles.triggerName}>
          <span className={styles.nameIndustrial}>Industrial</span>
          <span className={styles.nameSwiss}>Swiss</span>
          <span className={styles.nameBunker}>Bunker</span>
          <span className={styles.nameMegalith}>Megalith</span>
        </span>
        <span className={styles.triggerSwatch} aria-hidden="true" />
      </button>

      {open ? (
        <div
          id="theme-menu"
          ref={listRef}
          className={styles.menu}
          role="listbox"
          aria-label="Site theme"
          onKeyDown={onListKey}
        >
          <p className={styles.menuHead}>
            <span>Select theme</span>
            <span aria-hidden="true">04</span>
          </p>
          {themes.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              type="button"
              role="option"
              aria-selected={item.id === theme}
              tabIndex={index === active ? 0 : -1}
              className={styles.option}
              onClick={() => choose(item.id)}
              onFocus={() => setActive(index)}
            >
              <span
                className={styles.swatch}
                style={{ backgroundColor: `var(--theme-swatch-${item.id})` }}
                aria-hidden="true"
              />
              <span className={styles.optionBody}>
                <span className={styles.optionName}>{item.name}</span>
                <span className={styles.optionDesc}>{item.descriptor}</span>
              </span>
              <span className={styles.optionMark} aria-hidden="true">
                {item.id === theme ? '●' : ''}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <p className="visuallyHidden" role="status" aria-live="polite">
        {current.name} theme applied. {current.descriptor}.
      </p>
    </div>
  );
}
