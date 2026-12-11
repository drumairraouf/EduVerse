// EduVerse LMS - Shared App Logic

// Navigation highlighting
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar nav a').forEach(a => {
    if (a.getAttribute('href') === path || (path === '' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    }
  });
});

// Utility: Toast notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed; bottom: 20px; right: 20px; background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white; padding: 12px 20px; border-radius: 8px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Mock data storage (in real app use backend + DB)
const mockData = {
  students: 1245,
  courses: 32,
  assessments: 156,
  books: 890,
  attendance: [
    { name: 'Ali Khan', status: 'Present', time: '09:02' },
    { name: 'Sara Ahmed', status: 'Present', time: '09:05' },
    { name: 'John Doe', status: 'Absent', time: '-' },
    { name: 'Fatima Noor', status: 'Present', time: '09:01' },
  ]
};

// Export for pages
window.EduVerse = { showToast, mockData };
