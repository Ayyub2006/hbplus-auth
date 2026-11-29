export const DEMO_NOTICE =
  'Demo data: sample values for interface preview, not real employee records.';

export const demoAttendance = {
  daysPresent: 18,
  workingDays: 22,
  week: [
    { day: 'Mon', status: 'Present' },
    { day: 'Tue', status: 'Present' },
    { day: 'Wed', status: 'Remote' },
    { day: 'Thu', status: 'Present' },
    { day: 'Fri', status: 'Present' },
  ],
};

export const demoTasks = [
  { id: 't1', title: 'Review onboarding checklist', due: 'Due Tue', status: 'In progress' },
  { id: 't2', title: 'Submit weekly progress report', due: 'Due Fri', status: 'To do' },
  { id: 't3', title: 'Update team documentation', due: 'Due next week', status: 'To do' },
  { id: 't4', title: 'Complete security awareness module', due: 'Done', status: 'Done' },
];

export const demoLeave = [
  { type: 'Annual leave', total: 20, used: 6 },
  { type: 'Sick leave', total: 10, used: 2 },
  { type: 'Casual leave', total: 6, used: 1 },
];

export const demoActivity = [
  'Task "Complete security awareness module" marked as done',
  'Attendance marked for Thursday',
  'Weekly report reminder received',
];