import { useState, useEffect, useRef } from 'react';
import type { BudgetProgress, BudgetNotification } from '../types';

interface NotificationState {
  [category: string]: {
    warning75: boolean;
    warning90: boolean;
    exceeded: boolean;
    lastNotificationDate: string;
  };
}

export const useBudgetNotifications = (budgetProgress: BudgetProgress[]) => {
  const [notifications, setNotifications] = useState<BudgetNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const notificationStateRef = useRef<NotificationState>({});

  // Load notifications and state from localStorage
  useEffect(() => {
    const savedNotifications = localStorage.getItem('budgetNotifications');
    const savedState = localStorage.getItem('budgetNotificationState');

    if (savedNotifications) {
      const loaded = JSON.parse(savedNotifications);
      setNotifications(loaded);
      setUnreadCount(loaded.filter((n: BudgetNotification) => !n.read).length);
    }

    if (savedState) {
      notificationStateRef.current = JSON.parse(savedState);
    }
  }, []);

  // Reload function for imports
  const reloadNotifications = () => {
    const savedNotifications = localStorage.getItem('budgetNotifications');
    const savedState = localStorage.getItem('budgetNotificationState');

    if (savedNotifications) {
      const loaded = JSON.parse(savedNotifications);
      setNotifications(loaded);
      setUnreadCount(loaded.filter((n: BudgetNotification) => !n.read).length);
    } else {
      setNotifications([]);
      setUnreadCount(0);
    }

    if (savedState) {
      notificationStateRef.current = JSON.parse(savedState);
    } else {
      notificationStateRef.current = {};
    }
  };

  // Save notifications to localStorage
  const saveNotifications = (newNotifications: BudgetNotification[]) => {
    setNotifications(newNotifications);
    localStorage.setItem('budgetNotifications', JSON.stringify(newNotifications));
    setUnreadCount(newNotifications.filter(n => !n.read).length);
  };

  // Save notification state
  const saveNotificationState = (state: NotificationState) => {
    notificationStateRef.current = state;
    localStorage.setItem('budgetNotificationState', JSON.stringify(state));
  };

  // Play notification sound
  const playSound = (severity: 'warning' | 'critical') => {
    try {
      // Create simple beep sounds using Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Different frequencies for different severities
      oscillator.frequency.value = severity === 'critical' ? 800 : 600;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
      console.log('Audio playback not supported');
    }
  };

  // Check if should notify
  const shouldNotify = (category: string, threshold: '75' | '90' | 'exceeded'): boolean => {
    const state = notificationStateRef.current[category];
    const today = new Date().toDateString();

    if (!state) return true;
    if (state.lastNotificationDate !== today) return true;

    const key = threshold === '75' ? 'warning75' : threshold === '90' ? 'warning90' : 'exceeded';
    return !state[key];
  };

  // Add notification
  const addNotification = (
    category: string,
    type: '75' | '90' | 'exceeded',
    percentage: number,
    remaining: number
  ) => {
    const newNotification: BudgetNotification = {
      id: `${category}-${type}-${Date.now()}`,
      category,
      type,
      percentage,
      remaining,
      timestamp: Date.now(),
      read: false,
    };

    const updated = [newNotification, ...notifications];
    saveNotifications(updated);

    // Play sound
    playSound(type === 'exceeded' ? 'critical' : 'warning');

    // Mark as notified
    const today = new Date().toDateString();
    const state = { ...notificationStateRef.current };

    if (!state[category]) {
      state[category] = {
        warning75: false,
        warning90: false,
        exceeded: false,
        lastNotificationDate: today,
      };
    }

    state[category].lastNotificationDate = today;
    const key = type === '75' ? 'warning75' : type === '90' ? 'warning90' : 'exceeded';
    state[category][key] = true;

    saveNotificationState(state);
  };

  // Reset notifications for safe budgets
  const resetCategoryNotifications = (category: string) => {
    const state = { ...notificationStateRef.current };
    if (state[category]) {
      delete state[category];
      saveNotificationState(state);
    }
  };

  // Monitor budget progress
  useEffect(() => {
    budgetProgress.forEach(progress => {
      const { category, percentage, status, remaining } = progress;

      // Reset if back to safe
      if (status === 'safe' && notificationStateRef.current[category]) {
        resetCategoryNotifications(category);
        return;
      }

      // 75% warning
      if (percentage >= 75 && percentage < 90 && shouldNotify(category, '75')) {
        addNotification(category, '75', percentage, remaining);
      }
      // 90% danger
      else if (percentage >= 90 && percentage < 100 && shouldNotify(category, '90')) {
        addNotification(category, '90', percentage, remaining);
      }
      // Exceeded
      else if (status === 'exceeded' && shouldNotify(category, 'exceeded')) {
        addNotification(category, 'exceeded', percentage, remaining);
      }
    });
  }, [budgetProgress.map(b => `${b.category}-${b.percentage.toFixed(0)}`).join(',')]);

  // Mark notification as read
  const markAsRead = (id: string) => {
    const updated = notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    );
    saveNotifications(updated);
  };

  // Mark all as read
  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    saveNotifications(updated);
  };

  // Delete notification
  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    saveNotifications(updated);
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
    localStorage.removeItem('budgetNotifications');
    setUnreadCount(0);
  };

  // Reset all notification state
  const resetAllNotifications = () => {
    clearAllNotifications();
    notificationStateRef.current = {};
    localStorage.removeItem('budgetNotificationState');
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
    resetAllNotifications,
    reloadNotifications,
  };
};