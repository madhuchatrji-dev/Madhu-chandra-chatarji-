import React, { useState, useEffect } from 'react';
import {
  Users,
  CheckCircle,
  XCircle,
  CreditCard,
  Bell,
  TrendingUp,
  Shield,
  Wifi,
  WifiOff,
  RefreshCw,
  Send,
  Plus,
  Search,
  Calendar,
  FileText,
  Mail,
  Phone,
  LogOut,
  Lock,
  Download,
  Award,
  ChevronRight,
  BookOpen,
  DollarSign
} from 'lucide-react';

// ==========================================
// DATA TYPES DEFINITIONS
// ==========================================
interface Transaction {
  id: string;
  amount: number;
  date: string;
  method: string;
}

interface PerformanceRecord {
  id: string;
  subject: string;
  score: number;
  maxScore: number;
  date: string;
  feedback: string;
}

interface MonthlyFee {
  month: string;
  due: number;
  paid: number;
  status: 'Paid' | 'Unpaid' | 'Partially Paid';
}

interface Student {
  id: string;
  name: string;
  rollNo: string;
  class: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  attendance: { [date: string]: boolean };
  feeTotal: number;
  feePaid: number;
  monthlyPayments: MonthlyFee[];
  transactions: Transaction[];
  performance: PerformanceRecord[];
}

interface NotificationLog {
  id: string;
  studentName?: string;
  targetClass: string;
  type: string;
  message: string;
  date: string;
  sentBy: string;
}

interface SyncBufferItem {
  id: string;
  type: 'attendance' | 'payment' | 'notification' | 'grade';
  studentId?: string;
  studentName?: string;
  details: string;
  timestamp: string;
  actionPayload: any;
}

interface SyncLog {
  id: string;
  timestamp: string;
  recordsCount: number;
  details: string;
}

// ==========================================
// PRE-POPULATED INITIAL SEED DATA
// ==========================================
const ACADEMIC_MONTHS = [
  'June 2026',
  'July 2026',
  'August 2026',
  'September 2026',
  'October 2026',
  'November 2026',
  'December 2026',
  'January 2027',
  'February 2027',
  'March 2027'
];

const INITIAL_STUDENTS: Student[] = [
  {
    id: 'NG-101',
    name: 'P. Venkat Rao',
    rollNo: 'NG-101',
    class: 'Class X',
    parentName: 'P. Mallikarjuna Rao',
    parentPhone: '+91 94405 12345',
    parentEmail: 'mallik.p@gmail.com',
    attendance: {
      '2026-07-07': true,
      '2026-07-06': true,
      '2026-07-05': false,
      '2026-07-04': true,
      '2026-07-03': true
    },
    feeTotal: 12000,
    feePaid: 8000,
    monthlyPayments: [
      { month: 'June 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'July 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'August 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'September 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'October 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'November 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'December 2026', due: 1200, paid: 800, status: 'Partially Paid' },
      { month: 'January 2027', due: 1200, paid: 0, status: 'Unpaid' },
      { month: 'February 2027', due: 1200, paid: 0, status: 'Unpaid' },
      { month: 'March 2027', due: 1200, paid: 0, status: 'Unpaid' }
    ],
    transactions: [
      { id: 'T-201', amount: 5000, date: '2026-06-10', method: 'UPI (PhonePe)' },
      { id: 'T-202', amount: 3000, date: '2026-07-01', method: 'Cash' }
    ],
    performance: [
      { id: 'P-301', subject: 'Math', score: 85, maxScore: 100, date: '2026-06-15', feedback: 'Excellent logical skills, needs minor practice in geometry.' },
      { id: 'P-302', subject: 'Science', score: 78, maxScore: 100, date: '2026-06-20', feedback: 'Good grasp of concepts. Participates well in experiment modules.' },
      { id: 'P-303', subject: 'English', score: 92, maxScore: 100, date: '2026-06-25', feedback: 'Superb vocabulary and grammar accuracy.' }
    ]
  },
  {
    id: 'NG-121',
    name: 'M. Sneha Latha',
    rollNo: 'NG-121',
    class: 'Class XII',
    parentName: 'M. Ramakrishna',
    parentPhone: '+91 98480 67890',
    parentEmail: 'ramakrishna.m@yahoo.com',
    attendance: {
      '2026-07-07': false,
      '2026-07-06': false,
      '2026-07-05': false,
      '2026-07-04': true,
      '2026-07-03': true
    },
    feeTotal: 15000,
    feePaid: 15000,
    monthlyPayments: [
      { month: 'June 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'July 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'August 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'September 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'October 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'November 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'December 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'January 2027', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'February 2027', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'March 2027', due: 1500, paid: 1500, status: 'Paid' }
    ],
    transactions: [
      { id: 'T-203', amount: 10000, date: '2026-06-05', method: 'UPI (GPay)' },
      { id: 'T-204', amount: 5000, date: '2026-06-28', method: 'Net Banking' }
    ],
    performance: [
      { id: 'P-304', subject: 'Physics', score: 91, maxScore: 100, date: '2026-06-18', feedback: 'Outstanding numerical solving capability.' },
      { id: 'P-305', subject: 'Chemistry', score: 88, maxScore: 100, date: '2026-06-22', feedback: 'Very consistent scores, well-documented lab work.' },
      { id: 'P-306', subject: 'Math', score: 95, maxScore: 100, date: '2026-06-28', feedback: 'Top scorer in calculus modules.' }
    ]
  },
  {
    id: 'NG-112',
    name: 'K. Sai Kiran',
    rollNo: 'NG-112',
    class: 'Class XI',
    parentName: 'K. Srinivasa Rao',
    parentPhone: '+91 99081 23456',
    parentEmail: 'srinivas.k@rediffmail.com',
    attendance: {
      '2026-07-07': true,
      '2026-07-06': true,
      '2026-07-05': true,
      '2026-07-04': true,
      '2026-07-03': false
    },
    feeTotal: 14000,
    feePaid: 6000,
    monthlyPayments: [
      { month: 'June 2026', due: 1400, paid: 1400, status: 'Paid' },
      { month: 'July 2026', due: 1400, paid: 1400, status: 'Paid' },
      { month: 'August 2026', due: 1400, paid: 1400, status: 'Paid' },
      { month: 'September 2026', due: 1400, paid: 1400, status: 'Paid' },
      { month: 'October 2026', due: 1400, paid: 400, status: 'Partially Paid' },
      { month: 'November 2026', due: 1400, paid: 0, status: 'Unpaid' },
      { month: 'December 2026', due: 1400, paid: 0, status: 'Unpaid' },
      { month: 'January 2027', due: 1400, paid: 0, status: 'Unpaid' },
      { month: 'February 2027', due: 1400, paid: 0, status: 'Unpaid' },
      { month: 'March 2027', due: 1400, paid: 0, status: 'Unpaid' }
    ],
    transactions: [
      { id: 'T-205', amount: 6000, date: '2026-06-12', method: 'Cash' }
    ],
    performance: [
      { id: 'P-307', subject: 'Chemistry', score: 72, maxScore: 100, date: '2026-06-15', feedback: 'Good comprehension, needs to focus on organic reaction mechanisms.' },
      { id: 'P-308', subject: 'Physics', score: 65, maxScore: 100, date: '2026-06-21', feedback: 'Requires more focused efforts on electrostatics and wave optics.' },
      { id: 'P-309', subject: 'Math', score: 70, maxScore: 100, date: '2026-06-27', feedback: 'Consistent effort, algebraic equations scores are improving.' }
    ]
  },
  {
    id: 'NG-104',
    name: 'J. Swapna',
    rollNo: 'NG-104',
    class: 'Class X',
    parentName: 'J. Satyanarayana',
    parentPhone: '+91 93902 45678',
    parentEmail: 'jsatya.nandyal@gmail.com',
    attendance: {
      '2026-07-07': true,
      '2026-07-06': true,
      '2026-07-05': true,
      '2026-07-04': false,
      '2026-07-03': true
    },
    feeTotal: 12000,
    feePaid: 12000,
    monthlyPayments: [
      { month: 'June 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'July 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'August 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'September 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'October 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'November 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'December 2026', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'January 2027', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'February 2027', due: 1200, paid: 1200, status: 'Paid' },
      { month: 'March 2027', due: 1200, paid: 1200, status: 'Paid' }
    ],
    transactions: [
      { id: 'T-206', amount: 12000, date: '2026-06-08', method: 'UPI' }
    ],
    performance: [
      { id: 'P-310', subject: 'Math', score: 89, maxScore: 100, date: '2026-06-15', feedback: 'Excellent test results. Very active and focused during tuition hours.' },
      { id: 'P-311', subject: 'Science', score: 94, maxScore: 100, date: '2026-06-20', feedback: 'Highly motivated, outstanding conceptual clarity in genetics.' },
      { id: 'P-312', subject: 'English', score: 87, maxScore: 100, date: '2026-06-25', feedback: 'Great reading comprehension skills.' }
    ]
  },
  {
    id: 'NG-124',
    name: 'G. Rajesh',
    rollNo: 'NG-124',
    class: 'Class XII',
    parentName: 'G. Venkateswarlu',
    parentPhone: '+91 91770 98765',
    parentEmail: 'venkat.g@gmail.com',
    attendance: {
      '2026-07-07': true,
      '2026-07-06': true,
      '2026-07-05': false,
      '2026-07-04': true,
      '2026-07-03': true
    },
    feeTotal: 15000,
    feePaid: 10000,
    monthlyPayments: [
      { month: 'June 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'July 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'August 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'September 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'October 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'November 2026', due: 1500, paid: 1500, status: 'Paid' },
      { month: 'December 2026', due: 1500, paid: 1000, status: 'Partially Paid' },
      { month: 'January 2027', due: 1500, paid: 0, status: 'Unpaid' },
      { month: 'February 2027', due: 1500, paid: 0, status: 'Unpaid' },
      { month: 'March 2027', due: 1500, paid: 0, status: 'Unpaid' }
    ],
    transactions: [
      { id: 'T-207', amount: 10000, date: '2026-06-18', method: 'UPI (Paytm)' }
    ],
    performance: [
      { id: 'P-313', subject: 'Physics', score: 80, maxScore: 100, date: '2026-06-18', feedback: 'Steady performer. Interacts well during session QA segments.' },
      { id: 'P-314', subject: 'Chemistry', score: 75, maxScore: 100, date: '2026-06-22', feedback: 'Good practical analysis skills, theoretical logs are tidy.' },
      { id: 'P-315', subject: 'Math', score: 82, maxScore: 100, date: '2026-06-28', feedback: 'Works swiftly with calculus worksheets.' }
    ]
  }
];

const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  {
    id: 'N-001',
    targetClass: 'Class XI',
    type: 'Class Update',
    message: 'Chemistry remedial class is scheduled at 4:30 PM on Thursday, July 9th.',
    date: '2026-07-06 14:30',
    sentBy: 'Admin Portal'
  },
  {
    id: 'N-002',
    studentName: 'K. Sai Kiran',
    targetClass: 'Class XI',
    type: 'Fee Reminder',
    message: 'Dear parent, first term fee installments are overdue. Please clear outstanding dues of ₹8,000.',
    date: '2026-07-05 10:15',
    sentBy: 'Admin Portal'
  },
  {
    id: 'N-003',
    targetClass: 'All Classes',
    type: 'Class Update',
    message: 'Next-Gen Tuition Centre will remain closed on July 11th on account of public holiday.',
    date: '2026-07-04 18:00',
    sentBy: 'Director'
  }
];

export default function App() {
  // ==========================================
  // STATE DEFINITIONS
  // ==========================================
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('ng_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [notifications, setNotifications] = useState<NotificationLog[]>(() => {
    const saved = localStorage.getItem('ng_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [syncBuffer, setSyncBuffer] = useState<SyncBufferItem[]>(() => {
    const saved = localStorage.getItem('ng_sync_buffer');
    return saved ? JSON.parse(saved) : [];
  });

  const [syncLogs, setSyncLogs] = useState<SyncLog[]>(() => {
    const saved = localStorage.getItem('ng_sync_logs');
    return saved ? JSON.parse(saved) : [
      { id: 'SL-01', timestamp: '2026-07-07 14:22:10', recordsCount: 4, details: 'Attendance grid batch & fee payments' }
    ];
  });

  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [syncingState, setSyncingState] = useState<boolean>(false);
  
  // Auth state: 'null' (Guest/Logged out), or object
  const [user, setUser] = useState<{ role: 'faculty' | 'student'; id?: string; name: string } | null>(() => {
    const saved = localStorage.getItem('ng_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Navigation tab
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Input states
  const [loginRole, setLoginRole] = useState<'faculty' | 'student'>('faculty');
  const [facultyPass, setFacultyPass] = useState<string>('');
  const [studentSelectId, setStudentSelectId] = useState<string>('NG-101');
  const [loginError, setLoginError] = useState<string>('');

  // Attendance management filters & inputs
  const [selectedClass, setSelectedClass] = useState<string>('All');
  const [selectedDate, setSelectedDate] = useState<string>('2026-07-07');
  
  // Fee Payment state
  const [paymentStudentId, setPaymentStudentId] = useState<string>('');
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('UPI (PhonePe)');
  const [paymentMonth, setPaymentMonth] = useState<string>('June 2026');

  // Performance recording state
  const [perfStudentId, setPerfStudentId] = useState<string>('NG-101');
  const [perfSubject, setPerfSubject] = useState<string>('Math');
  const [perfScore, setPerfScore] = useState<string>('80');
  const [perfMaxScore, setPerfMaxScore] = useState<string>('100');
  const [perfFeedback, setPerfFeedback] = useState<string>('');

  // Notification broadcast inputs
  const [notifTargetClass, setNotifTargetClass] = useState<string>('All Classes');
  const [notifType, setNotifType] = useState<string>('Class Update');
  const [notifMessage, setNotifMessage] = useState<string>('');

  // Add new student state
  const [newStudName, setNewStudName] = useState<string>('');
  const [newStudRoll, setNewStudRoll] = useState<string>('');
  const [newStudClass, setNewStudClass] = useState<string>('Class X');
  const [newStudParent, setNewStudParent] = useState<string>('');
  const [newStudPhone, setNewStudPhone] = useState<string>('');
  const [newStudEmail, setNewStudEmail] = useState<string>('');
  const [newStudFee, setNewStudFee] = useState<string>('12000');

  // Interactive Toast states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // ==========================================
  // SYNC & DATA PERSISTENCE EFFECTS
  // ==========================================
  useEffect(() => {
    localStorage.setItem('ng_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('ng_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('ng_sync_buffer', JSON.stringify(syncBuffer));
  }, [syncBuffer]);

  useEffect(() => {
    localStorage.setItem('ng_sync_logs', JSON.stringify(syncLogs));
  }, [syncLogs]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('ng_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ng_current_user');
    }
  }, [user]);

  // Show self-dismissing notification toasts
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // ==========================================
  // LOGIC & ACTIONS
  // ==========================================
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginRole === 'faculty') {
      if (facultyPass === 'admin') {
        const u = { role: 'faculty' as const, name: 'Dr. Prasanna (Nandyal Faculty)' };
        setUser(u);
        setActiveTab('dashboard');
        triggerToast('Welcome back, Dr. Prasanna! Faculty access granted.');
      } else {
        setLoginError('Incorrect password. Use "admin" to log in.');
      }
    } else {
      const match = students.find(s => s.id === studentSelectId);
      if (match) {
        const u = { role: 'student' as const, id: match.id, name: match.name };
        setUser(u);
        setActiveTab('student_overview');
        triggerToast(`Welcome back, ${match.name}! Student portal loaded.`);
      } else {
        setLoginError('Selected student not found in roster.');
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    triggerToast('Logged out successfully.');
  };

  // Log an operational event (handles Offline queuing)
  const queueOperation = (type: 'attendance' | 'payment' | 'notification' | 'grade', desc: string, payload: any, executeOnState: () => void) => {
    if (isOnline) {
      // Execute immediately on primary state
      executeOnState();
      triggerToast(`${desc} recorded and synchronized successfully.`);
    } else {
      // Save in offline buffer queue
      const bufferItem: SyncBufferItem = {
        id: 'BUF-' + Date.now() + Math.floor(Math.random() * 100),
        type,
        studentId: payload.studentId || '',
        studentName: payload.studentName || '',
        details: desc,
        timestamp: new Date().toLocaleTimeString(),
        actionPayload: payload
      };
      setSyncBuffer(prev => [...prev, bufferItem]);
      triggerToast(`Offline Mode active. Queued to Sync Buffer: ${desc}`);
    }
  };

  // Synchronize buffer contents with cloud state
  const handleSynchronizeNow = () => {
    if (syncBuffer.length === 0) {
      triggerToast('Sync Buffer is empty. No pending updates found.');
      return;
    }
    setSyncingState(true);

    setTimeout(() => {
      // Create new updated student records by running queued buffer payloads sequentially
      let updatedStudents = [...students];
      let updatedNotifications = [...notifications];

      syncBuffer.forEach(item => {
        if (item.type === 'attendance') {
          const { studentId, date, status } = item.actionPayload;
          updatedStudents = updatedStudents.map(s => {
            if (s.id === studentId) {
              return {
                ...s,
                attendance: { ...s.attendance, [date]: status }
              };
            }
            return s;
          });
        } else if (item.type === 'payment') {
          const { studentId, amount, method, month, date } = item.actionPayload;
          updatedStudents = updatedStudents.map(s => {
            if (s.id === studentId) {
              const targetMonth = month || 'June 2026';
              const updatedMonthlyPayments = s.monthlyPayments.map(m => {
                if (m.month === targetMonth) {
                  const newMonthPaid = m.paid + amount;
                  return {
                    ...m,
                    paid: newMonthPaid,
                    status: (newMonthPaid >= m.due ? 'Paid' : newMonthPaid > 0 ? 'Partially Paid' : 'Unpaid') as 'Paid' | 'Partially Paid' | 'Unpaid'
                  };
                }
                return m;
              });
              const newPaid = s.feePaid + amount;
              const newTx: Transaction = {
                id: 'T-' + Math.floor(Math.random() * 900 + 100),
                amount,
                date,
                method
              };
              return {
                ...s,
                feePaid: newPaid,
                monthlyPayments: updatedMonthlyPayments,
                transactions: [newTx, ...s.transactions]
              };
            }
            return s;
          });
        } else if (item.type === 'notification') {
          const { log } = item.actionPayload;
          updatedNotifications = [log, ...updatedNotifications];
        } else if (item.type === 'grade') {
          const { studentId, record } = item.actionPayload;
          updatedStudents = updatedStudents.map(s => {
            if (s.id === studentId) {
              return {
                ...s,
                performance: [record, ...s.performance]
              };
            }
            return s;
          });
        }
      });

      setStudents(updatedStudents);
      setNotifications(updatedNotifications);
      
      const newSyncLog: SyncLog = {
        id: 'SL-' + Date.now(),
        timestamp: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
        recordsCount: syncBuffer.length,
        details: `Synced ${syncBuffer.length} buffer transactions sequentially.`
      };

      setSyncLogs(prev => [newSyncLog, ...prev]);
      setSyncBuffer([]);
      setSyncingState(false);
      triggerToast('Database synchronization complete. All local records are current!');
    }, 1800);
  };

  // Toggle single attendance log
  const toggleAttendance = (studentId: string, name: string) => {
    const currentStatus = students.find(s => s.id === studentId)?.attendance[selectedDate] ?? false;
    const nextStatus = !currentStatus;

    queueOperation(
      'attendance',
      `Attendance for ${name} (${nextStatus ? 'Present' : 'Absent'}) on ${selectedDate}`,
      { studentId, date: selectedDate, status: nextStatus },
      () => {
        setStudents(prev => prev.map(s => {
          if (s.id === studentId) {
            return {
              ...s,
              attendance: { ...s.attendance, [selectedDate]: nextStatus }
            };
          }
          return s;
        }));
      }
    );
  };

  // Record payment
  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentStudentId || !paymentAmount) {
      alert('Please fill out student and amount fields.');
      return;
    }

    const amt = parseFloat(paymentAmount);
    if (isNaN(amt) || amt <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    const targetStud = students.find(s => s.id === paymentStudentId);
    if (!targetStud) return;

    const payload = {
      studentId: paymentStudentId,
      amount: amt,
      method: paymentMethod,
      month: paymentMonth,
      date: new Date().toISOString().split('T')[0]
    };

    queueOperation(
      'payment',
      `Fee payment of ₹${amt.toLocaleString()} for ${paymentMonth} recorded for ${targetStud.name}`,
      payload,
      () => {
        setStudents(prev => prev.map(s => {
          if (s.id === paymentStudentId) {
            const updatedMonthlyPayments = s.monthlyPayments.map(m => {
              if (m.month === paymentMonth) {
                const newPaid = m.paid + amt;
                return {
                  ...m,
                  paid: newPaid,
                  status: (newPaid >= m.due ? 'Paid' : newPaid > 0 ? 'Partially Paid' : 'Unpaid') as 'Paid' | 'Partially Paid' | 'Unpaid'
                };
              }
              return m;
            });
            return {
              ...s,
              feePaid: s.feePaid + amt,
              monthlyPayments: updatedMonthlyPayments,
              transactions: [{
                id: 'T-' + Math.floor(Math.random() * 900 + 100),
                amount: amt,
                date: payload.date,
                method: paymentMethod
              }, ...s.transactions]
            };
          }
          return s;
        }));
      }
    );

    setPaymentAmount('');
    setPaymentStudentId('');
  };

  // Submit test performance
  const handleAddPerformance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!perfFeedback) {
      alert('Please provide dynamic feedback.');
      return;
    }

    const scoreNum = parseFloat(perfScore);
    const maxNum = parseFloat(perfMaxScore);

    const record: PerformanceRecord = {
      id: 'P-' + Math.floor(Math.random() * 900 + 100),
      subject: perfSubject,
      score: scoreNum,
      maxScore: maxNum,
      date: new Date().toISOString().split('T')[0],
      feedback: perfFeedback
    };

    const targetStud = students.find(s => s.id === perfStudentId);
    if (!targetStud) return;

    queueOperation(
      'grade',
      `Performance Report Grade (${perfSubject}: ${scoreNum}/${maxNum}) for ${targetStud.name}`,
      { studentId: perfStudentId, record },
      () => {
        setStudents(prev => prev.map(s => {
          if (s.id === perfStudentId) {
            return {
              ...s,
              performance: [record, ...s.performance]
            };
          }
          return s;
        }));
      }
    );

    setPerfFeedback('');
    triggerToast(`Added ${perfSubject} grade card for ${targetStud.name}.`);
  };

  // Dispatch payment reminder notification manually
  const dispatchPaymentReminder = (studentId: string) => {
    const s = students.find(stud => stud.id === studentId);
    if (!s) return;

    const outstanding = s.feeTotal - s.feePaid;
    const msg = `Dear parent of ${s.name}, Next-Gen Tuition Centre reminds you that outstanding tuition fee amount of ₹${outstanding.toLocaleString()} is pending. Please settle on or before standard due dates.`;

    const log: NotificationLog = {
      id: 'N-' + Date.now(),
      studentName: s.name,
      targetClass: s.class,
      type: 'Fee Reminder',
      message: msg,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      sentBy: 'System Automated Auto-Reminders'
    };

    queueOperation(
      'notification',
      `Automated SMS reminder dispatched to ${s.name}'s parent`,
      { log },
      () => {
        setNotifications(prev => [log, ...prev]);
      }
    );
  };

  // Send Custom Notification Broadcast
  const handleBroadcastNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifMessage.trim()) {
      alert('Notification message cannot be blank.');
      return;
    }

    const log: NotificationLog = {
      id: 'N-' + Date.now(),
      targetClass: notifTargetClass,
      type: notifType,
      message: notifMessage,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      sentBy: 'Faculty Member'
    };

    queueOperation(
      'notification',
      `Custom Class Update dispatched to ${notifTargetClass}`,
      { log },
      () => {
        setNotifications(prev => [log, ...prev]);
      }
    );

    setNotifMessage('');
  };

  // Add new student
  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudName || !newStudRoll) {
      alert('Please fill out student name and registration roll number.');
      return;
    }

    const parsedFee = parseFloat(newStudFee) || 12000;
    const monthlyFeeAmount = Math.round(parsedFee / 10);
    const defaultMonthlyPayments = ACADEMIC_MONTHS.map(monthName => ({
      month: monthName,
      due: monthlyFeeAmount,
      paid: 0,
      status: 'Unpaid' as const
    }));
    const newStudentObj: Student = {
      id: newStudRoll,
      name: newStudName,
      rollNo: newStudRoll,
      class: newStudClass,
      parentName: newStudParent || 'Guardian',
      parentPhone: newStudPhone || '+91 90000 00000',
      parentEmail: newStudEmail || 'parent@nextgen.com',
      attendance: {},
      feeTotal: parsedFee,
      feePaid: 0,
      monthlyPayments: defaultMonthlyPayments,
      transactions: [],
      performance: []
    };

    setStudents(prev => [...prev, newStudentObj]);
    triggerToast(`Enrolled new student: ${newStudName} [Roll: ${newStudRoll}]`);

    // Reset fields
    setNewStudName('');
    setNewStudRoll('');
    setNewStudParent('');
    setNewStudPhone('');
    setNewStudEmail('');
    setNewStudFee('12000');
  };

  // ==========================================
  // METRIC COMPUTING UTILITIES
  // ==========================================
  const totalStudents = students.length;
  
  // Overall attendance rate (average of all attendance entries across database)
  const calculateOverallAttendanceRate = () => {
    let totalEntries = 0;
    let presentEntries = 0;
    students.forEach(s => {
      Object.values(s.attendance).forEach(val => {
        totalEntries++;
        if (val) presentEntries++;
      });
    });
    return totalEntries > 0 ? ((presentEntries / totalEntries) * 100).toFixed(1) : '94.2';
  };

  // Fee collection overall percentage
  const totalFeeDemanded = students.reduce((acc, s) => acc + s.feeTotal, 0);
  const totalFeeCollected = students.reduce((acc, s) => acc + s.feePaid, 0);
  const collectionPercentage = totalFeeDemanded > 0 ? Math.round((totalFeeCollected / totalFeeDemanded) * 100) : 82;

  // Average academic score across recorded performance arrays
  const calculateOverallAverageScore = () => {
    let sum = 0;
    let count = 0;
    students.forEach(s => {
      s.performance.forEach(p => {
        sum += (p.score / p.maxScore) * 100;
        count++;
      });
    });
    return count > 0 ? (sum / count).toFixed(1) : '78.5';
  };

  // Filter students based on active roster requirements
  const filteredStudents = students.filter(s => {
    if (selectedClass !== 'All' && s.class !== selectedClass) return false;
    return true;
  });

  // Calculate subject-wise performance for custom charts
  const getSubjectAverages = () => {
    const subjects = ['Math', 'Science', 'Physics', 'Chemistry', 'English'];
    return subjects.map(sub => {
      let scoreSum = 0;
      let scoreCount = 0;
      students.forEach(s => {
        s.performance.forEach(p => {
          if (p.subject === sub || (sub === 'Science' && (p.subject === 'Physics' || p.subject === 'Chemistry'))) {
            scoreSum += (p.score / p.maxScore) * 100;
            scoreCount++;
          }
        });
      });
      const val = scoreCount > 0 ? Math.round(scoreSum / scoreCount) : 75;
      return { subject: sub, average: val };
    });
  };

  // Get selected student if in student portal
  const activeStudentProfile = user?.role === 'student' ? students.find(s => s.id === user.id) : null;

  // Render Login Portal if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="absolute top-4 right-4 flex items-center space-x-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 text-xs font-semibold text-emerald-700">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span>Offline Storage Engine Ready</span>
        </div>

        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-600 h-14 w-14 rounded-xl flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
              N
            </div>
          </div>
          <h2 className="text-center text-3xl font-extrabold text-slate-800 tracking-tight">
            Next-Gen Tuition Centre
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500">
            Nandyal, Andhra Pradesh • Portal Access
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-6 shadow-sm rounded-2xl border border-slate-200">
            {/* Role Tab Selector */}
            <div className="flex rounded-lg bg-slate-100 p-1 mb-6">
              <button
                type="button"
                onClick={() => { setLoginRole('faculty'); setLoginError(''); }}
                className={`w-1/2 rounded-md py-2 text-xs font-bold transition-all ${
                  loginRole === 'faculty'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Faculty Members
              </button>
              <button
                type="button"
                onClick={() => { setLoginRole('student'); setLoginError(''); }}
                className={`w-1/2 rounded-md py-2 text-xs font-bold transition-all ${
                  loginRole === 'student'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Students & Parents
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {loginRole === 'faculty' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Enter Faculty Code or Password
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="password"
                      placeholder="Enter 'admin' to try demo"
                      value={facultyPass}
                      onChange={(e) => setFacultyPass(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Select Your Profile
                  </label>
                  <select
                    value={studentSelectId}
                    onChange={(e) => setStudentSelectId(e.target.value)}
                    className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50"
                  >
                    {students.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.rollNo}) - {s.class}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {loginError && (
                <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-100 flex items-center space-x-2">
                  <span>⚠️</span>
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Secure Portal Login
              </button>
            </form>

            <div className="mt-6 border-t border-slate-100 pt-4 text-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Next-Gen Secured Infrastructure
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render main dashboard layout
  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 text-slate-900 font-sans p-4 sm:p-6 overflow-hidden">
      {/* Toast Alert Widget */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg flex items-center space-x-3 text-xs border border-slate-700 animate-slide-in">
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-ping"></div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Section */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200 gap-4">
        <div className="flex items-center space-x-4">
          <div className="bg-indigo-600 h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            N
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-800 flex items-center space-x-2">
              <span>Next-Gen Tuition Centre</span>
              <span className="text-xs bg-indigo-100 text-indigo-800 font-semibold px-2 py-0.5 rounded-full">
                Nandyal
              </span>
            </h1>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              {user.role === 'faculty' ? 'Faculty Administration Desk' : `Student & Parent Portal • ${user.name}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 w-full sm:w-auto">
          {/* OFFLINE AND ONLINE CONFIGURATOR */}
          <button
            onClick={() => {
              const nextStatus = !isOnline;
              setIsOnline(nextStatus);
              triggerToast(`Connectivity status switched to: ${nextStatus ? 'Online Mode' : 'Offline Mode'}`);
            }}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
              isOnline
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
            }`}
            title="Click to toggle network connectivity state"
          >
            {isOnline ? (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                <span>Online (Direct Sync Enabled)</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                <span>Offline Mode (Buffered)</span>
              </>
            )}
          </button>

          {/* Sync Buffer Indicator */}
          {syncBuffer.length > 0 && (
            <button
              onClick={handleSynchronizeNow}
              disabled={syncingState || !isOnline}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold animate-bounce shadow-sm ${
                isOnline
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncingState ? 'animate-spin' : ''}`} />
              <span>Sync Buffer ({syncBuffer.length} pending)</span>
            </button>
          )}

          <div className="flex items-center space-x-2">
            <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700 uppercase">
              {user.name.substring(0, 2)}
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
              title="Logout from portal"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Sidebar Navigation */}
        <nav className="col-span-12 md:col-span-3 lg:col-span-2 flex flex-col space-y-1 mb-4 md:mb-0">
          {user.role === 'faculty' ? (
            <>
              {/* FACULTY SIDEBAR */}
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'dashboard'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Dashboard & Stats</span>
              </button>

              <button
                onClick={() => setActiveTab('attendance')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'attendance'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>Attendance Log</span>
              </button>

              <button
                onClick={() => setActiveTab('fees')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'fees'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Fee Management</span>
              </button>

              <button
                onClick={() => setActiveTab('reports')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'reports'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Performance Reports</span>
              </button>

              <button
                onClick={() => setActiveTab('faculty_portal')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'faculty_portal'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Enrolment & Broadcast</span>
              </button>

              <button
                onClick={() => setActiveTab('sync_manager')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left relative ${
                  activeTab === 'sync_manager'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <RefreshCw className="w-4 h-4" />
                <span>Sync Manager</span>
                {syncBuffer.length > 0 && (
                  <span className="absolute right-2 top-2.5 bg-indigo-600 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold">
                    {syncBuffer.length}
                  </span>
                )}
              </button>
            </>
          ) : (
            <>
              {/* STUDENT SIDEBAR */}
              <button
                onClick={() => setActiveTab('student_overview')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'student_overview'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>My Overview</span>
              </button>

              <button
                onClick={() => setActiveTab('student_attendance')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'student_attendance'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>My Attendance Logs</span>
              </button>

              <button
                onClick={() => setActiveTab('student_fees')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'student_fees'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>My Fees & Receipts</span>
              </button>

              <button
                onClick={() => setActiveTab('student_reports')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left ${
                  activeTab === 'student_reports'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>My Academic Report</span>
              </button>

              <button
                onClick={() => setActiveTab('student_inbox')}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all text-left relative ${
                  activeTab === 'student_inbox'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Announcements</span>
                <span className="absolute right-2 top-2.5 bg-indigo-600 text-white rounded-full px-1.5 py-0.2 text-[9px] font-bold">
                  {notifications.filter(n => n.targetClass === 'All Classes' || (activeStudentProfile && n.targetClass === activeStudentProfile.class) || (activeStudentProfile && n.studentName === activeStudentProfile.name)).length}
                </span>
              </button>
            </>
          )}

          {/* Goal Indicator Card on Sidebar */}
          <div className="mt-auto hidden md:block p-4 bg-indigo-600 rounded-2xl text-white shadow-sm">
            <p className="text-xs opacity-80 mb-2 font-medium tracking-wide">Weekly Goal Status</p>
            <div className="h-1.5 w-full bg-indigo-400 rounded-full mb-3 overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs font-bold tracking-tight">12% Increased Attendance</p>
          </div>
        </nav>

        {/* Main Content Pane */}
        <div className="col-span-12 md:col-span-9 lg:col-span-10 flex flex-col space-y-6 min-h-0 overflow-y-auto pr-1">
          {/* ==========================================================
              FACULTY TAB: DASHBOARD
              ========================================================== */}
          {activeTab === 'dashboard' && user.role === 'faculty' && (
            <div className="space-y-6">
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:border-indigo-200">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Active Students</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-slate-800">{totalStudents}</span>
                    <span className="text-xs font-bold text-emerald-600">+1 current</span>
                  </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:border-indigo-200">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Attendance Rate</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-slate-800">{calculateOverallAttendanceRate()}%</span>
                    <span className="text-xs font-bold text-indigo-600">Stable</span>
                  </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:border-indigo-200">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Fee Collection</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-slate-800">{collectionPercentage}%</span>
                    <span className="text-xs font-bold text-amber-500">{100 - collectionPercentage}% Due</span>
                  </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:border-indigo-200">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Average Score</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-slate-800">{calculateOverallAverageScore()}</span>
                    <span className="text-xs font-bold text-slate-400">Out of 100</span>
                  </div>
                </div>
              </div>

              {/* Graphical Analysis & Alerts Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Visual Performance Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-bold text-slate-800">Performance Analytics</h3>
                      <p className="text-xs text-slate-400">Subject-wise current test scoring percentiles</p>
                    </div>
                    <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md">Live Statistics</span>
                  </div>

                  {/* Dynamic Rendered SVG Bar Chart */}
                  <div className="flex-1 flex items-end justify-between space-x-4 px-2 h-48 border-b border-slate-100 pb-2">
                    {getSubjectAverages().map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center group relative">
                        {/* Tooltip */}
                        <span className="absolute bottom-full mb-1 bg-slate-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 font-bold">
                          Average: {item.average}%
                        </span>
                        {/* Bar */}
                        <div
                          className="w-full bg-indigo-500 hover:bg-indigo-600 rounded-t-lg transition-all cursor-pointer shadow-sm"
                          style={{ height: `${item.average}%` }}
                        ></div>
                        <span className="text-[10px] font-bold text-slate-500 mt-2 truncate max-w-full">
                          {item.subject}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 px-1 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    <span>Nandyal Roster Averages</span>
                    <span>Last Updated Today</span>
                  </div>
                </div>

                {/* Critical Pending Alerts List */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-slate-800">Action Center & Parental Triggers</h3>
                      <span className="text-xs text-indigo-600 font-bold">Priority Actions</span>
                    </div>
                    
                    <div className="space-y-4 max-h-56 overflow-y-auto pr-1">
                      {students.map(s => {
                        const feeDue = s.feeTotal - s.feePaid;
                        const presentRate = Object.values(s.attendance).length > 0 
                          ? (Object.values(s.attendance).filter(v => v).length / Object.values(s.attendance).length) * 100 
                          : 100;
                        
                        const hasFeeDueCount = feeDue > 3000;
                        const hasPoorAtt = presentRate < 80;

                        if (!hasFeeDueCount && !hasPoorAtt) return null;

                        return (
                          <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex items-center space-x-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                hasPoorAtt ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                              }`}>
                                {hasPoorAtt ? 'A' : '₹'}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-800">{s.name}</p>
                                <p className="text-[10px] text-slate-500 uppercase font-semibold">
                                  {hasPoorAtt 
                                    ? `Poor attendance: ${presentRate.toFixed(0)}%`
                                    : `Overdue Fee installment: ₹${feeDue.toLocaleString()}`
                                  }
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => dispatchPaymentReminder(s.id)}
                              className="px-3 py-1 bg-white border border-slate-200 text-[10px] font-bold rounded-lg hover:bg-indigo-50 hover:border-indigo-200 text-indigo-700 transition-colors"
                            >
                              Dispatch Alert
                            </button>
                          </div>
                        );
                      })}
                      
                      {/* Standard fallback notice if no critical conditions */}
                      <div className="flex items-center justify-between p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                            i
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">Academic Progress Cycle</p>
                            <p className="text-[10px] text-slate-500 uppercase font-semibold">Automated Parent Portals Are Active</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-indigo-600 uppercase">Synced</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">Automatic billing reminder queue:</span>
                    <button 
                      onClick={() => {
                        const listToRemind = students.filter(s => (s.feeTotal - s.feePaid) > 0);
                        listToRemind.forEach(s => dispatchPaymentReminder(s.id));
                        triggerToast(`Dispatched payment logs to ${listToRemind.length} parents.`);
                      }}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      Remind All Overdue
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              FACULTY TAB: ATTENDANCE LOG
              ========================================================== */}
          {activeTab === 'attendance' && user.role === 'faculty' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 pb-4 gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Student Attendance Ledger</h2>
                  <p className="text-xs text-slate-400">Mark, modify, and review daily student presence logs.</p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Roster Date</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 focus:ring-1 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Grade Level</label>
                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 focus:ring-1 focus:ring-indigo-500 outline-none"
                    >
                      <option value="All">All Classes</option>
                      <option value="Class X">Class X</option>
                      <option value="Class XI">Class XI</option>
                      <option value="Class XII">Class XII</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Roster Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 px-4">Roll No</th>
                      <th className="py-3 px-4">Student Name</th>
                      <th className="py-3 px-4">Class</th>
                      <th className="py-3 px-4">Parent Details</th>
                      <th className="py-3 px-4 text-center">Status On {selectedDate}</th>
                      <th className="py-3 px-4 text-center">Action Toggle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((stud) => {
                      const isPresent = stud.attendance[selectedDate] ?? false;
                      return (
                        <tr key={stud.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-700">{stud.rollNo}</td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900">{stud.name}</td>
                          <td className="py-3.5 px-4">
                            <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded">
                              {stud.class}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-500">
                            <div>{stud.parentName}</div>
                            <div className="font-semibold">{stud.parentPhone}</div>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            {stud.attendance[selectedDate] !== undefined ? (
                              isPresent ? (
                                <span className="inline-flex items-center space-x-1 text-emerald-700 bg-emerald-50 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                  <span>Present</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center space-x-1 text-rose-700 bg-rose-50 text-xs font-bold px-2.5 py-1 rounded-full border border-rose-200">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                                  <span>Absent</span>
                                </span>
                              )
                            ) : (
                              <span className="inline-flex items-center text-slate-400 bg-slate-50 text-xs font-semibold px-2 py-1 rounded-full border border-slate-150">
                                Not Marked
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={() => toggleAttendance(stud.id, stud.name)}
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                                isPresent
                                  ? 'bg-rose-50 border-rose-100 text-rose-700 hover:bg-rose-100'
                                  : 'bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100'
                              }`}
                            >
                              {isPresent ? 'Mark Absent' : 'Mark Present'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Day stats */}
              <div className="p-4 bg-slate-50 rounded-xl flex flex-wrap justify-between items-center text-xs text-slate-500 gap-4">
                <div className="flex space-x-6">
                  <span>
                    Total Enrolled: <strong className="text-slate-800">{filteredStudents.length}</strong>
                  </span>
                  <span>
                    Present: <strong className="text-emerald-600">{filteredStudents.filter(s => s.attendance[selectedDate] === true).length}</strong>
                  </span>
                  <span>
                    Absent: <strong className="text-rose-600">{filteredStudents.filter(s => s.attendance[selectedDate] === false).length}</strong>
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Class Attendance Percentage: </span>
                  <strong className="text-slate-800">
                    {(() => {
                      const todayAtt = filteredStudents.filter(s => s.attendance[selectedDate] !== undefined);
                      const present = todayAtt.filter(s => s.attendance[selectedDate] === true).length;
                      return todayAtt.length > 0 ? `${Math.round((present / todayAtt.length) * 100)}%` : 'N/A';
                    })()}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              FACULTY TAB: FEE MANAGEMENT
              ========================================================== */}
          {activeTab === 'fees' && user.role === 'faculty' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Fee collection report */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Fee Ledgers & Outstanding Invoices</h2>
                  <p className="text-xs text-slate-400">Track paid fees, generate parent receipts, and log new deposits.</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Contact</th>
                        <th className="py-3 px-4">Total Fee</th>
                        <th className="py-3 px-4">Paid</th>
                        <th className="py-3 px-4">Pending Due</th>
                        <th className="py-3 px-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {students.map((stud) => {
                        const outstanding = stud.feeTotal - stud.feePaid;
                        return (
                          <tr key={stud.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="font-bold text-slate-950">{stud.name}</div>
                              <span className="text-[10px] bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-full">
                                {stud.class}
                              </span>
                              
                              {/* Monthly installment grid tags */}
                              <div className="flex flex-wrap gap-1 mt-2 max-w-md">
                                {stud.monthlyPayments?.map((m) => {
                                  let colorClass = 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100';
                                  if (m.status === 'Paid') colorClass = 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100';
                                  if (m.status === 'Partially Paid') colorClass = 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100';
                                  return (
                                    <span
                                      key={m.month}
                                      onClick={() => {
                                        setPaymentStudentId(stud.id);
                                        setPaymentMonth(m.month);
                                        setPaymentAmount((m.due - m.paid).toString());
                                      }}
                                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded border cursor-pointer transition-all ${colorClass}`}
                                      title={`${m.month}: ₹${m.paid} paid of ₹${m.due}. Click to prefill details.`}
                                    >
                                      {m.month.split(' ')[0]}: {m.status === 'Paid' ? 'Paid' : `₹${m.paid}`}
                                    </span>
                                  );
                                })}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs">
                              <div>{stud.parentName}</div>
                              <div className="font-semibold text-slate-500">{stud.parentPhone}</div>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-700">₹{stud.feeTotal.toLocaleString()}</td>
                            <td className="py-3.5 px-4 font-bold text-emerald-600">₹{stud.feePaid.toLocaleString()}</td>
                            <td className="py-3.5 px-4">
                              {outstanding === 0 ? (
                                <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-100">
                                  Settle Clear
                                </span>
                              ) : (
                                <span className="text-xs bg-rose-50 text-rose-700 font-bold px-2 py-0.5 rounded border border-rose-100">
                                  ₹{outstanding.toLocaleString()} Pending
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <div className="flex items-center justify-center space-x-2">
                                <button
                                  onClick={() => {
                                    setPaymentStudentId(stud.id);
                                    const firstUnpaid = stud.monthlyPayments?.find(m => m.status !== 'Paid');
                                    if (firstUnpaid) {
                                      setPaymentMonth(firstUnpaid.month);
                                      setPaymentAmount((firstUnpaid.due - firstUnpaid.paid).toString());
                                    } else {
                                      setPaymentMonth('June 2026');
                                      setPaymentAmount('0');
                                    }
                                  }}
                                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 px-2 py-1 bg-indigo-50 rounded"
                                >
                                  Quick Pay
                                </button>
                                {outstanding > 0 && (
                                  <button
                                    onClick={() => dispatchPaymentReminder(stud.id)}
                                    className="text-xs font-bold text-slate-600 hover:text-indigo-700 p-1 rounded hover:bg-slate-50"
                                    title="Send payment alert"
                                  >
                                    <Bell className="w-3.5 h-3.5 inline-block" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Record Deposit Widget */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 mb-2">Log Student Fee Deposit</h3>
                  <p className="text-xs text-slate-400 mb-6">Log incoming cash, UPI transfers, or checks received at Next-Gen Tuition Office.</p>

                  <form onSubmit={handleRecordPayment} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Select Student</label>
                      <select
                        value={paymentStudentId}
                        onChange={(e) => setPaymentStudentId(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        required
                      >
                        <option value="">-- Choose Student --</option>
                        {students.map(s => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.class}) - Due: ₹{(s.feeTotal - s.feePaid).toLocaleString()}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Installment Month</label>
                      <select
                        value={paymentMonth}
                        onChange={(e) => setPaymentMonth(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        required
                      >
                        {ACADEMIC_MONTHS.map(m => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Payment Amount (₹)</label>
                      <input
                        type="number"
                        placeholder="e.g. 3000"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Deposit Method</label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="UPI (PhonePe)">UPI (PhonePe)</option>
                        <option value="UPI (Google Pay)">UPI (Google Pay)</option>
                        <option value="Cash at Counter">Cash at Office Desk</option>
                        <option value="Net Banking">Net Banking</option>
                        <option value="Cheque">Cheque Draft</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 px-4 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                      Record & Generate Receipt
                    </button>
                  </form>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 text-center leading-relaxed font-semibold uppercase tracking-wider">
                  Nandyal Branch billing gateway is secured offline.
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              FACULTY TAB: PERFORMANCE REPORTS
              ========================================================== */}
          {activeTab === 'reports' && user.role === 'faculty' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Left Column: Grade Card Entry */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">Grade Card & Progress Entry</h3>
                  <p className="text-xs text-slate-400 mb-6">Enter quarterly grades, unit scores, and dynamic parent reviews.</p>

                  <form onSubmit={handleAddPerformance} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Select Student</label>
                      <select
                        value={perfStudentId}
                        onChange={(e) => setPerfStudentId(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        {students.map(s => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.class})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Academic Subject</label>
                      <select
                        value={perfSubject}
                        onChange={(e) => setPerfSubject(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="Math">Mathematics</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                        <option value="English">English Literature</option>
                        <option value="Social Studies">Social Studies</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Score Secured</label>
                        <input
                          type="number"
                          value={perfScore}
                          onChange={(e) => setPerfScore(e.target.value)}
                          className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                          required
                          min="0"
                          max="100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Maximum Scale</label>
                        <input
                          type="number"
                          value={perfMaxScore}
                          onChange={(e) => setPerfMaxScore(e.target.value)}
                          className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                          required
                          min="1"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Aesthetic Feedback Comments</label>
                      <textarea
                        rows={3}
                        value={perfFeedback}
                        onChange={(e) => setPerfFeedback(e.target.value)}
                        placeholder="Write dynamic progress feedback comments to parents..."
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 px-4 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                      Record Test Marks Card
                    </button>
                  </form>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 text-[9px] text-slate-400">
                  ⚠️ Offline entries are queued in sync ledger.
                </div>
              </div>

              {/* Right Columns: Live Automated Parent Reports Preview */}
              <div className="xl:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-bold text-slate-800">Automated Parental Progress Reports</h3>
                      <p className="text-xs text-slate-400">Generates instant report summaries dynamically ready to dispatch.</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {students.map((stud) => {
                      const totalTests = stud.performance.length;
                      const scoresSum = stud.performance.reduce((acc, p) => acc + (p.score / p.maxScore) * 100, 0);
                      const averageGradePercent = totalTests > 0 ? Math.round(scoresSum / totalTests) : 0;
                      
                      let gradeLetter = 'F';
                      if (averageGradePercent >= 90) gradeLetter = 'A+';
                      else if (averageGradePercent >= 80) gradeLetter = 'A';
                      else if (averageGradePercent >= 70) gradeLetter = 'B';
                      else if (averageGradePercent >= 60) gradeLetter = 'C';

                      return (
                        <div key={stud.id} className="p-5 border border-slate-200 rounded-2xl bg-slate-50/50 space-y-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold text-slate-800 text-sm">{stud.name}</h4>
                              <p className="text-xs text-slate-400">{stud.class} • Roll: {stud.rollNo}</p>
                            </div>

                            <div className="flex items-center space-x-4">
                              <div className="text-right">
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Average Grade</p>
                                <p className="text-sm font-black text-indigo-700">{averageGradePercent > 0 ? `${averageGradePercent}%` : 'N/A'}</p>
                              </div>
                              <div className="h-10 w-10 bg-indigo-600 text-white flex items-center justify-center rounded-xl font-bold text-lg">
                                {totalTests > 0 ? gradeLetter : '-'}
                              </div>
                            </div>
                          </div>

                          {/* Subject Score Pills */}
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Subject Performance Matrix</p>
                            {totalTests > 0 ? (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {stud.performance.map((perf) => (
                                  <div key={perf.id} className="p-2.5 bg-white rounded-xl border border-slate-200 text-xs">
                                    <div className="flex justify-between font-bold text-slate-800">
                                      <span>{perf.subject}</span>
                                      <span className="text-indigo-600">{perf.score}/{perf.maxScore}</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-2" title={perf.feedback}>
                                      {perf.feedback}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-xs text-slate-400 italic">No academic logs submitted yet. Use the entry card on left to populate grades.</p>
                            )}
                          </div>

                          {/* Print/Dispatch Simulation button */}
                          <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                            <span className="text-[10px] text-slate-400">Parent Phone: <strong>{stud.parentPhone}</strong></span>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => {
                                  window.print();
                                }}
                                className="px-3 py-1 bg-white border border-slate-200 text-[10px] font-bold rounded-lg hover:bg-slate-50 text-slate-600 transition-colors"
                              >
                                <Download className="w-3 h-3 inline mr-1" />
                                Export PDF
                              </button>
                              <button
                                onClick={() => {
                                  const notifLog: NotificationLog = {
                                    id: 'N-' + Date.now(),
                                    studentName: stud.name,
                                    targetClass: stud.class,
                                    type: 'Academic Progress Report',
                                    message: `Dear parent, terminal progress report cards for ${stud.name} are completed. Overall Scoring Percentile is ${averageGradePercent}%. Feedback: ${stud.performance[0]?.feedback || "Consistent attendance and stable progress recorded."}`,
                                    date: new Date().toISOString().replace('T', ' ').substring(0, 16),
                                    sentBy: 'System Dispatch Engine'
                                  };
                                  setNotifications(prev => [notifLog, ...prev]);
                                  triggerToast(`SMS progress dispatch triggered for ${stud.name}`);
                                }}
                                className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-lg hover:bg-indigo-700 transition-colors"
                              >
                                Dispatch SMS to Parent
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              FACULTY TAB: ENROLMENT & BROADCASTS
              ========================================================== */}
          {activeTab === 'faculty_portal' && user.role === 'faculty' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Section: Add New Student */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div>
                  <h3 className="font-bold text-slate-800">Enroll New Student</h3>
                  <p className="text-xs text-slate-400">Incorporate new student profiles to the Nandyal database instantly.</p>
                </div>

                <form onSubmit={handleCreateStudent} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Full Student Name</label>
                      <input
                        type="text"
                        placeholder="e.g. M. Rajesh Kumar"
                        value={newStudName}
                        onChange={(e) => setNewStudName(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Roll Registration No</label>
                      <input
                        type="text"
                        placeholder="e.g. NG-145"
                        value={newStudRoll}
                        onChange={(e) => setNewStudRoll(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Target Grade Class</label>
                      <select
                        value={newStudClass}
                        onChange={(e) => setNewStudClass(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                      >
                        <option value="Class X">Class X</option>
                        <option value="Class XI">Class XI</option>
                        <option value="Class XII">Class XII</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Annual Tuition Fees (₹)</label>
                      <input
                        type="number"
                        placeholder="12000"
                        value={newStudFee}
                        onChange={(e) => setNewStudFee(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-3 space-y-3">
                    <p className="text-xs font-bold text-indigo-700">Guardian / Contact Information</p>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Guardian Full Name</label>
                      <input
                        type="text"
                        placeholder="Guardian Name"
                        value={newStudParent}
                        onChange={(e) => setNewStudParent(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Guardian Phone No</label>
                        <input
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={newStudPhone}
                          onChange={(e) => setNewStudPhone(e.target.value)}
                          className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Guardian Email Address</label>
                        <input
                          type="email"
                          placeholder="guardian@gmail.com"
                          value={newStudEmail}
                          onChange={(e) => setNewStudEmail(e.target.value)}
                          className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    Complete Registration enrolment
                  </button>
                </form>
              </div>

              {/* Section: Broadcast Announcements */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-slate-800">Broadcast Class Updates & Notifications</h3>
                  <p className="text-xs text-slate-400">Send custom class timing, weather status updates, or holidays notifications to parent smartphones.</p>
                </div>

                <form onSubmit={handleBroadcastNotification} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Target Audience</label>
                      <select
                        value={notifTargetClass}
                        onChange={(e) => setNotifTargetClass(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                      >
                        <option value="All Classes">All Classes</option>
                        <option value="Class X">Class X Only</option>
                        <option value="Class XI">Class XI Only</option>
                        <option value="Class XII">Class XII Only</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Notification Category</label>
                      <select
                        value={notifType}
                        onChange={(e) => setNotifType(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none"
                      >
                        <option value="Class Update">Class Update</option>
                        <option value="Fee Reminder">Fee Reminder</option>
                        <option value="Holiday Update">Holiday Update</option>
                        <option value="Exam Schedule">Exam Schedule</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Broadcast Message Content</label>
                    <textarea
                      rows={4}
                      placeholder="Type details regarding scheduling updates, timings adjustments..."
                      value={notifMessage}
                      onChange={(e) => setNotifMessage(e.target.value)}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm flex items-center justify-center space-x-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Broadcast Push Notification</span>
                  </button>
                </form>

                {/* Notification sent history log archive */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800">Recent Dispatches Log</h4>
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                        <div className="flex justify-between text-slate-400 text-[10px] font-bold mb-1">
                          <span className="text-indigo-600">{notif.type} • {notif.targetClass}</span>
                          <span>{notif.date}</span>
                        </div>
                        <p className="text-slate-800 font-medium leading-relaxed">{notif.message}</p>
                        {notif.studentName && (
                          <div className="mt-1 text-[9px] text-slate-400 font-bold">
                            RECIPIENT: {notif.studentName}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              FACULTY TAB: OFFLINE SYNC MANAGER
              ========================================================== */}
          {activeTab === 'sync_manager' && user.role === 'faculty' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Offline Data Synchronization Engine</h2>
                  <p className="text-xs text-slate-400">Monitors cached sync buffers. Ensures seamless functioning in Nandyal rural setups.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-slate-500">Global State:</span>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${isOnline ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {isOnline ? 'Online Synced' : 'Offline Mode Buffer'}
                  </span>
                </div>
              </div>

              {/* Sync Buffer Table */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                    <span>Active Queued Operations</span>
                    <span className="bg-slate-100 text-slate-700 rounded-full px-2 py-0.5 text-xs font-bold">
                      {syncBuffer.length} pending
                    </span>
                  </h3>
                  {syncBuffer.length > 0 && (
                    <button
                      onClick={handleSynchronizeNow}
                      disabled={syncingState || !isOnline}
                      className={`text-xs font-bold px-4 py-2 rounded-xl text-white transition-colors flex items-center space-x-2 ${
                        isOnline ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${syncingState ? 'animate-spin' : ''}`} />
                      <span>Synchronize Upload Now</span>
                    </button>
                  )}
                </div>

                {syncBuffer.length > 0 ? (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left text-xs text-slate-600">
                      <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                        <tr>
                          <th className="py-2.5 px-4">Log ID</th>
                          <th className="py-2.5 px-4">Action Type</th>
                          <th className="py-2.5 px-4">Description of operation</th>
                          <th className="py-2.5 px-4">Local Device Time</th>
                          <th className="py-2.5 px-4 text-center">Cloud Sync Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {syncBuffer.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50">
                            <td className="py-3 px-4 font-mono font-bold text-slate-500">{item.id}</td>
                            <td className="py-3 px-4 text-xs">
                              <span className="bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded capitalize">
                                {item.type}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-medium text-slate-800">{item.details}</td>
                            <td className="py-3 px-4 text-slate-400">{item.timestamp}</td>
                            <td className="py-3 px-4 text-center">
                              <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full font-bold">
                                Buffering in Cache
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 border border-dashed border-slate-200 rounded-2xl text-center text-slate-400 text-xs leading-relaxed space-y-2">
                    <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                    <p className="font-bold text-slate-700">All local records are synchronized perfectly with Nandyal cloud servers.</p>
                    <p className="text-slate-400">Enable offline toggles and record attendance or payments to verify buffer behaviors.</p>
                  </div>
                )}
              </div>

              {/* Sync Audit History log */}
              <div className="space-y-3 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-800">Historical Synced Audit Logs</h4>
                <div className="space-y-2">
                  {syncLogs.map((log) => (
                    <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-3">
                        <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                        <div>
                          <p className="font-bold text-slate-800">{log.details}</p>
                          <p className="text-[10px] text-slate-400">Synced {log.recordsCount} database records sequentially</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-500">{log.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              STUDENT VIEW TAB: OVERVIEW
              ========================================================== */}
          {activeTab === 'student_overview' && user.role === 'student' && activeStudentProfile && (
            <div className="space-y-6 animate-fade-in">
              {/* Dynamic Welcome card */}
              <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-6 rounded-2xl text-white shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-black tracking-tight">Namaskaram, {activeStudentProfile.name}!</h2>
                  <p className="text-xs opacity-90 mt-1 font-medium">
                    Next-Gen Tuition ID: <strong className="font-bold">{activeStudentProfile.rollNo}</strong> • Grade: <strong>{activeStudentProfile.class}</strong>
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[10px] font-bold uppercase opacity-80 tracking-widest">Parent / Contact Desk</p>
                  <p className="text-sm font-bold">{activeStudentProfile.parentName}</p>
                  <p className="text-xs opacity-90">{activeStudentProfile.parentPhone}</p>
                </div>
              </div>

              {/* Dashboard KPI Mini Grids */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Attendance Score card */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">My Attendance</p>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-black text-slate-800">
                        {(() => {
                          const total = Object.values(activeStudentProfile.attendance).length;
                          const present = Object.values(activeStudentProfile.attendance).filter(v => v).length;
                          return total > 0 ? `${Math.round((present / total) * 100)}%` : '92%';
                        })()}
                      </span>
                    </div>
                  </div>
                  <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                </div>

                {/* Fees Outstanding card */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Outstanding Fees</p>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-black text-rose-700">
                        ₹{(activeStudentProfile.feeTotal - activeStudentProfile.feePaid).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="h-10 w-10 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                </div>

                {/* Academic Average card */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Academic Grade Average</p>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-black text-indigo-700">
                        {(() => {
                          const tests = activeStudentProfile.performance;
                          if (tests.length === 0) return 'B';
                          const pct = Math.round(tests.reduce((acc, p) => acc + (p.score / p.maxScore) * 100, 0) / tests.length);
                          if (pct >= 90) return 'A+';
                          if (pct >= 80) return 'A';
                          return 'B';
                        })()}
                      </span>
                    </div>
                  </div>
                  <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Highlight Announcement & Inbox Box */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-slate-800">Recent Class Reminders & Broadcast Alerts</h3>
                  <button onClick={() => setActiveTab('student_inbox')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                    See All Inbox
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {notifications
                    .filter(n => n.targetClass === 'All Classes' || n.targetClass === activeStudentProfile.class || n.studentName === activeStudentProfile.name)
                    .slice(0, 2)
                    .map(n => (
                      <div key={n.id} className="py-3 flex justify-between items-start">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-indigo-700 uppercase">{n.type}</p>
                          <p className="text-sm font-semibold text-slate-800">{n.message}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">{n.date}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              STUDENT VIEW TAB: PERSONAL ATTENDANCE LOGS
              ========================================================== */}
          {activeTab === 'student_attendance' && user.role === 'student' && activeStudentProfile && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-slate-800">My Complete Attendance Ledger</h3>
                <p className="text-xs text-slate-400">Review class presence details on standard days calendar tracks.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Metric circular summary */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-center items-center text-center space-y-3">
                  <span className="text-xs font-bold text-slate-500 uppercase">My attendance Percentage</span>
                  <div className="h-32 w-32 rounded-full border-8 border-indigo-600 border-t-slate-200 flex items-center justify-center text-2xl font-black text-indigo-700">
                    {(() => {
                      const total = Object.values(activeStudentProfile.attendance).length;
                      const present = Object.values(activeStudentProfile.attendance).filter(v => v).length;
                      return total > 0 ? `${Math.round((present / total) * 100)}%` : '92%';
                    })()}
                  </div>
                  <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-semibold">
                    The tuition center mandates a strict minimum attendance criteria of 85% for terminal assignments and exams eligibility.
                  </p>
                </div>

                {/* Day-wise list logs */}
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Historical logs</h4>
                  {Object.entries(activeStudentProfile.attendance).map(([date, isPresent]) => (
                    <div key={date} className="p-3.5 bg-white rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span>{date}</span>
                      </span>

                      {isPresent ? (
                        <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
                          <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                          <span>Present</span>
                        </span>
                      ) : (
                        <span className="text-xs bg-rose-50 text-rose-700 border border-rose-100 font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
                          <span className="w-1 h-1 bg-rose-500 rounded-full"></span>
                          <span>Absent</span>
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              STUDENT VIEW TAB: FEES & RECEIPTS INVOICES
              ========================================================== */}
          {activeTab === 'student_fees' && user.role === 'student' && activeStudentProfile && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
              {/* Left Column Stack */}
              <div className="space-y-6 lg:col-span-1">
                {/* Fee calculations summary card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-800">My Tuition Fee Account Summary</h3>
                  <p className="text-xs text-slate-400">Total fees calculated per year and outstanding due balances.</p>

                  <div className="space-y-3 pt-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Total Yearly Tuition Fee:</span>
                      <strong className="text-slate-900">₹{activeStudentProfile.feeTotal.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Total Fees Paid To Date:</span>
                      <strong className="text-emerald-600">₹{activeStudentProfile.feePaid.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-3">
                      <span className="text-slate-700 font-bold">Outstanding Due:</span>
                      <strong className="text-rose-600 font-black">
                        ₹{(activeStudentProfile.feeTotal - activeStudentProfile.feePaid).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Counter deposit information</p>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      Tuition fees deposit are logged with automatic parent alerts and receipts. Contact Dr. Prasanna Office Desk for queries.
                    </p>
                  </div>
                </div>

                {/* Monthly Installment Plan Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-800">Monthly Installment Plan</h3>
                  <p className="text-xs text-slate-400">Detailed breakdown of the monthly payment plan and fulfillment status.</p>
                  <div className="space-y-2 pt-2 max-h-72 overflow-y-auto pr-1">
                    {activeStudentProfile.monthlyPayments?.map((m) => {
                      let badgeColor = 'bg-rose-50 text-rose-700 border-rose-100';
                      if (m.status === 'Paid') badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                      if (m.status === 'Partially Paid') badgeColor = 'bg-amber-50 text-amber-700 border-amber-100';

                      return (
                        <div key={m.month} className="flex justify-between items-center p-2.5 bg-slate-50/50 rounded-xl border border-slate-100 text-xs">
                          <div>
                            <p className="font-bold text-slate-800">{m.month}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">₹{m.paid.toLocaleString()} paid of ₹{m.due.toLocaleString()}</p>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                            {m.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Transactions receipts ledger list */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-800">My Payments Transaction & Receipt Logs</h3>
                <p className="text-xs text-slate-400">Receipt drafts validated by Next-Gen Tuition Desk.</p>

                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {activeStudentProfile.transactions.length > 0 ? (
                    activeStudentProfile.transactions.map((tx) => (
                      <div key={tx.id} className="p-4 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                        <div>
                          <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                            <span>Receipt ID: {tx.id}</span>
                            <span className="text-[9px] bg-indigo-100 text-indigo-700 font-bold px-1.5 py-0.2 rounded-full uppercase">
                              {tx.method}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">Logged on date: {tx.date}</p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-extrabold text-emerald-700">₹{tx.amount.toLocaleString()}</p>
                          <span className="text-[9px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full font-bold">
                            Paid successfully
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl leading-relaxed">
                      No recorded fee deposit transactions found. Contact Tuition Administrator Desk to record payments.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              STUDENT VIEW TAB: ACADEMIC PROGRESS REPORT
              ========================================================== */}
          {activeTab === 'student_reports' && user.role === 'student' && activeStudentProfile && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 max-w-4xl mx-auto">
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Next-Gen tuition performance grade Card</h3>
                  <p className="text-xs text-slate-400">Official quarterly evaluation and dynamic faculty feedback reports.</p>
                </div>
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center space-x-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download / Print PDF</span>
                </button>
              </div>

              {/* Progress assessment card frame */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-150 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200 pb-4 gap-4">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-md">{activeStudentProfile.name}</h4>
                    <p className="text-xs text-slate-400">Roll Number: {activeStudentProfile.rollNo} • {activeStudentProfile.class}</p>
                  </div>
                  <div className="flex items-center space-x-3 bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
                    <Award className="w-5 h-5 text-indigo-600" />
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">Secured Grade</p>
                      <p className="text-xs font-extrabold text-indigo-800">
                        {(() => {
                          const tests = activeStudentProfile.performance;
                          if (tests.length === 0) return 'B';
                          const pct = Math.round(tests.reduce((acc, p) => acc + (p.score / p.maxScore) * 100, 0) / tests.length);
                          if (pct >= 90) return 'A+';
                          if (pct >= 80) return 'A';
                          return 'B';
                        })()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Performance record cards list */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">SECURED MARKS SHEETS</p>
                  {activeStudentProfile.performance.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeStudentProfile.performance.map((record) => (
                        <div key={record.id} className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-sm">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-800">{record.subject}</span>
                            <span className="text-indigo-600 font-extrabold bg-indigo-50 px-2 py-0.5 rounded">
                              {record.score} / {record.maxScore}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 italic">"{record.feedback}"</p>
                          <p className="text-[9px] text-slate-400 text-right">Published: {record.date}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">No official grades recorded yet. Contact tutors to record assessment grades.</p>
                  )}
                </div>

                {/* Bottom Signature simulated block */}
                <div className="flex justify-between items-center pt-6 border-t border-slate-200 text-[10px] text-slate-400 uppercase font-semibold">
                  <div>
                    <p className="font-extrabold text-slate-700">Dr. Prasanna</p>
                    <p>Directorship • Nandyal Branch</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-slate-700">Next-Gen Secure Seal</p>
                    <p>Verified Student Desk</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              STUDENT VIEW TAB: NOTIFICATIONS / ANNOUNCEMENTS INBOX
              ========================================================== */}
          {activeTab === 'student_inbox' && user.role === 'student' && activeStudentProfile && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-slate-800">My Announcements Inbox & Reminders</h3>
                <p className="text-xs text-slate-400">Archived pushes sent by Next-Gen faculty members to parent contacts.</p>
              </div>

              <div className="space-y-4">
                {notifications
                  .filter(n => n.targetClass === 'All Classes' || n.targetClass === activeStudentProfile.class || n.studentName === activeStudentProfile.name)
                  .map((notif) => (
                    <div key={notif.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs flex justify-between items-start gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center space-x-2 text-[10px] font-bold text-indigo-700 uppercase">
                          <span>{notif.type}</span>
                          <span className="text-slate-300">•</span>
                          <span>From: {notif.sentBy}</span>
                        </div>
                        <p className="text-sm text-slate-800 font-semibold leading-relaxed">{notif.message}</p>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 shrink-0">{notif.date}</span>
                    </div>
                  ))}
                {notifications.filter(n => n.targetClass === 'All Classes' || n.targetClass === activeStudentProfile.class || n.studentName === activeStudentProfile.name).length === 0 && (
                  <p className="text-xs text-slate-400 italic text-center py-6">Your inbox list is clean. No notifications recorded.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Status Bar */}
      <footer className="mt-4 h-10 bg-slate-800 rounded-xl flex items-center px-4 sm:px-6 text-white text-[9px] sm:text-[10px] font-medium tracking-wide justify-between gap-4">
        <div className="flex space-x-4 sm:space-x-6 overflow-hidden">
          <span>FACULTY ON DUTY: 8</span>
          <span className="hidden sm:inline">ACTIVE CURRICULUM CLASSES: 5</span>
          <span>SYNC BUFFER: {syncBuffer.length * 24} BYTES</span>
        </div>
        <div className="flex items-center space-x-2 shrink-0">
          <span className="opacity-60 uppercase hidden md:inline">Last Cloud Sync Update</span>
          <span className="font-bold bg-slate-700 px-2 py-0.5 rounded text-white">
            {syncLogs[0]?.timestamp || 'Never'}
          </span>
        </div>
      </footer>
    </div>
  );
}
