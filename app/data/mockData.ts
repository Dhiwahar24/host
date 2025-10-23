import type {
  Doctor,
  Patient,
  Appointment,
  AppointmentType,
} from '../type';


export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'doc-101',
    name: 'Dr. Anita Kapoor',
     specialty: 'orthopedics',
    email: 'anita.kapoor@hospital.com',
    phone: '(987) 654-3210',
    workingHours: {
      monday: { start: '09:00', end: '17:00' },
      tuesday: { start: '09:00', end: '17:00' },
      wednesday: { start: '09:00', end: '17:00' },
      thursday: { start: '09:00', end: '17:00' },
      friday: { start: '09:00', end: '15:00' },
    },
  },
  {
    id: 'doc-102',
    name: 'Dr. Rajesh Iyer',
    specialty: 'orthopedics',
    email: 'rajesh.iyer@hospital.com',
    phone: '(876) 543-2109',
    workingHours: {
      monday: { start: '08:00', end: '16:00' },
      tuesday: { start: '08:00', end: '16:00' },
      wednesday: { start: '08:00', end: '16:00' },
      thursday: { start: '08:00', end: '16:00' },
      friday: { start: '08:00', end: '14:00' },
    },
  },
  {
    id: 'doc-103',
    name: 'Dr. Kavya Menon',
    specialty: 'dermatology',
    email: 'kavya.menon@hospital.com',
    phone: '(765) 432-1098',
    workingHours: {
      monday: { start: '10:00', end: '18:00' },
      tuesday: { start: '10:00', end: '18:00' },
      thursday: { start: '10:00', end: '18:00' },
      friday: { start: '10:00', end: '18:00' },
      saturday: { start: '09:00', end: '13:00' },
    },
  },
];
export const MOCK_PATIENTS: Patient[] = [
  { id: 'op-101', name: 'Arjun Kumar', email: 'arjun.kumar@email.com', phone: '(987) 210-0101', dateOfBirth: '1987-09-12' },
  { id: 'op-102', name: 'Divya Sharma', email: 'divya.sharma@email.com', phone: '(987) 210-0102', dateOfBirth: '1992-03-21' },
  { id: 'op-103', name: 'Rahul Singh', email: 'rahul.singh@email.com', phone: '(987) 210-0103', dateOfBirth: '1980-11-15' },
  { id: 'op-104', name: 'Sneha Patel', email: 'sneha.patel@email.com', phone: '(987) 210-0104', dateOfBirth: '1995-06-30' },
  { id: 'op-105', name: 'Karan Mehta', email: 'karan.mehta@email.com', phone: '(987) 210-0105', dateOfBirth: '1983-01-04' },
  { id: 'op-106', name: 'Pooja Reddy', email: 'pooja.reddy@email.com', phone: '(987) 210-0106', dateOfBirth: '1989-08-18' },
  { id: 'op-107', name: 'Vikram Joshi', email: 'vikram.joshi@email.com', phone: '(987) 210-0107', dateOfBirth: '1977-10-25' },
  { id: 'op-108', name: 'Anita Desai', email: 'anita.desai@email.com', phone: '(987) 210-0108', dateOfBirth: '1991-05-14' },
  { id: 'op-109', name: 'Sandeep Kumar', email: 'sandeep.kumar@email.com', phone: '(987) 210-0109', dateOfBirth: '1982-12-07' },
  { id: 'op-110', name: 'Lakshmi Iyer', email: 'lakshmi.iyer@email.com', phone: '(987) 210-0110', dateOfBirth: '1986-04-23' },
  { id: 'op-111', name: 'Mayur Deshmukh', email: 'mayur.deshmukh@email.com', phone: '(987) 210-0111', dateOfBirth: '1985-04-12' },
  { id: 'op-112', name: 'Ritika Chauhan', email: 'ritika.chauhan@email.com', phone: '(987) 210-0112', dateOfBirth: '1991-08-23' },
  { id: 'op-113', name: 'Siddhi Gupta', email: 'siddhi.gupta@email.com', phone: '(987) 210-0113', dateOfBirth: '1988-12-15' },
  { id: 'op-114', name: 'Nikhil Malhotra', email: 'nikhil.malhotra@email.com', phone: '(987) 210-0114', dateOfBirth: '1979-03-30' },
  { id: 'op-115', name: 'Tanvi Rao', email: 'tanvi.rao@email.com', phone: '(987) 210-0115', dateOfBirth: '1993-07-07' },
  { id: 'op-116', name: 'Yash Mehra', email: 'yash.mehra@email.com', phone: '(987) 210-0116', dateOfBirth: '1982-10-29' },
  { id: 'op-117', name: 'Ananya Iyer', email: 'ananya.iyer@email.com', phone: '(987) 210-0117', dateOfBirth: '1990-05-21' },
  { id: 'op-118', name: 'Karan Singh', email: 'karan.singh@email.com', phone: '(987) 210-0118', dateOfBirth: '1986-01-14' },
  { id: 'op-119', name: 'Sneha Patel', email: 'sneha.patel2@email.com', phone: '(987) 210-0119', dateOfBirth: '1987-09-05' },
  { id: 'op-120', name: 'Raghav Sharma', email: 'raghav.sharma@email.com', phone: '(987) 210-0120', dateOfBirth: '1981-12-12' },
  { id: 'op-121', name: 'Megha Nair', email: 'megha.nair@email.com', phone: '(987) 210-0121', dateOfBirth: '1994-06-30' },
  { id: 'op-122', name: 'Vikrant Jain', email: 'vikrant.jain@email.com', phone: '(987) 210-0122', dateOfBirth: '1983-03-17' },
  { id: 'op-123', name: 'Deepa Reddy', email: 'deepa.reddy@email.com', phone: '(987) 210-0123', dateOfBirth: '1991-11-05' },
  { id: 'op-124', name: 'Sanjay Kumar', email: 'sanjay.kumar2@email.com', phone: '(987) 210-0124', dateOfBirth: '1977-07-13' },
  { id: 'op-125', name: 'Anjali Kapoor', email: 'anjali.kapoor@email.com', phone: '(987) 210-0125', dateOfBirth: '1989-04-25' },
  { id: 'op-126', name: 'Rohit Desai', email: 'rohit.desai@email.com', phone: '(987) 210-0126', dateOfBirth: '1985-10-21' },
  { id: 'op-127', name: 'Isha Menon', email: 'isha.menon@email.com', phone: '(987) 210-0127', dateOfBirth: '1993-08-08' },
  { id: 'op-128', name: 'Tarun Joshi', email: 'tarun.joshi@email.com', phone: '(987) 210-0128', dateOfBirth: '1978-02-11' },
  { id: 'op-129', name: 'Shruti Singh', email: 'shruti.singh2@email.com', phone: '(987) 210-0129', dateOfBirth: '1990-05-18' },
  { id: 'op-130', name: 'Kunal Shah', email: 'kunal.shah@email.com', phone: '(987) 210-0130', dateOfBirth: '1984-09-10' },
  { id: 'op-131', name: 'Priya Ramesh', email: 'priya.ramesh@email.com', phone: '(987) 210-0131', dateOfBirth: '1987-01-29' },
  { id: 'op-132', name: 'Yogesh Nair', email: 'yogesh.nair@email.com', phone: '(987) 210-0132', dateOfBirth: '1981-06-15' },
  { id: 'op-133', name: 'Chitra Patel', email: 'chitra.patel@email.com', phone: '(987) 210-0133', dateOfBirth: '1995-11-03' },
  { id: 'op-134', name: 'Akash Mehta', email: 'akash.mehta@email.com', phone: '(987) 210-0134', dateOfBirth: '1982-04-22' },
  { id: 'op-135', name: 'Neha Rao', email: 'neha.rao@email.com', phone: '(987) 210-0135', dateOfBirth: '1990-08-26' },
  { id: 'op-136', name: 'Aditya Kumar', email: 'aditya.kumar@email.com', phone: '(987) 210-0136', dateOfBirth: '1979-12-19' },
  { id: 'op-137', name: 'Sonal Deshmukh', email: 'sonal.deshmukh@email.com', phone: '(987) 210-0137', dateOfBirth: '1992-03-10' },
  { id: 'op-138', name: 'Rahul Verma', email: 'rahul.verma2@email.com', phone: '(987) 210-0138', dateOfBirth: '1987-07-04' },
  { id: 'op-139', name: 'Anita Joseph', email: 'anita.joseph@email.com', phone: '(987) 210-0139', dateOfBirth: '1991-10-13' },
  { id: 'op-140', name: 'Karan Bhatia', email: 'karan.bhatia@email.com', phone: '(987) 210-0140', dateOfBirth: '1983-05-29' },
  { id: 'op-141', name: 'Divya Singh', email: 'divya.singh3@email.com', phone: '(987) 210-0141', dateOfBirth: '1988-11-21' },
  { id: 'op-142', name: 'Manish Kapoor', email: 'manish.kapoor@email.com', phone: '(987) 210-0142', dateOfBirth: '1977-08-30' },
  { id: 'op-143', name: 'Swati Rao', email: 'swati.rao@email.com', phone: '(987) 210-0143', dateOfBirth: '1994-04-17' },
  { id: 'op-144', name: 'Suresh Iyer', email: 'suresh.iyer@email.com', phone: '(987) 210-0144', dateOfBirth: '1985-02-07' },
  { id: 'op-145', name: 'Rina Shah', email: 'rina.shah@email.com', phone: '(987) 210-0145', dateOfBirth: '1989-06-11' },
  { id: 'op-146', name: 'Vishal Malhotra', email: 'vishal.malhotra@email.com', phone: '(987) 210-0146', dateOfBirth: '1980-10-22' },
  { id: 'op-147', name: 'Tanisha Gupta', email: 'tanisha.gupta@email.com', phone: '(987) 210-0147', dateOfBirth: '1991-01-30' },
  { id: 'op-148', name: 'Rajeev Nair', email: 'rajeev.nair@email.com', phone: '(987) 210-0148', dateOfBirth: '1978-05-19' },
  { id: 'op-149', name: 'Maya Desai', email: 'maya.desai@email.com', phone: '(987) 210-0149', dateOfBirth: '1993-09-25' },
  { id: 'op-150', name: 'Anil Joshi', email: 'anil.joshi@email.com', phone: '(987) 210-0150', dateOfBirth: '1984-12-06' }


];
function getWeekDate(dayOffset: number, hour: number, minute: number): string {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - now.getDay() + 1);

  const date = new Date(monday);
  date.setDate(monday.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);

  return date.toISOString();
}
function getEndTime(startTime: string, durationMinutes: number): string {
  const start = new Date(startTime);
  start.setMinutes(start.getMinutes() + durationMinutes);
  return start.toISOString();
}
export const MOCK_APPOINTMENTS: Appointment[] = [
  // Monday - Dr. Anita Kapoor
  { id: 'weekop-1', patientId: 'op-101', doctorId: 'doc-101', type: 'checkup', startTime: getWeekDate(0, 9, 0), endTime: getEndTime(getWeekDate(0, 9, 0), 30), status: 'scheduled' },
  { id: 'weekop-2', patientId: 'op-102', doctorId: 'doc-101', type: 'consultation', startTime: getWeekDate(0, 10, 0), endTime: getEndTime(getWeekDate(0, 10, 0), 60), status: 'scheduled' },
  { id: 'weekop-3', patientId: 'op-103', doctorId: 'doc-101', type: 'follow-up', startTime: getWeekDate(0, 11, 30), endTime: getEndTime(getWeekDate(0, 11, 30), 30), status: 'scheduled' },
  { id: 'weekop-4', patientId: 'op-104', doctorId: 'doc-101', type: 'procedure', startTime: getWeekDate(0, 13, 0), endTime: getEndTime(getWeekDate(0, 13, 0), 90), status: 'scheduled' },
  { id: 'weekop-5', patientId: 'op-105', doctorId: 'doc-101', type: 'checkup', startTime: getWeekDate(0, 15, 0), endTime: getEndTime(getWeekDate(0, 15, 0), 30), status: 'scheduled' },

  // Monday - Dr. Rajesh Iyer
  { id: 'weekop-6', patientId: 'op-106', doctorId: 'doc-102', type: 'checkup', startTime: getWeekDate(0, 8, 0), endTime: getEndTime(getWeekDate(0, 8, 0), 30), status: 'scheduled' },
  { id: 'weekop-7', patientId: 'op-107', doctorId: 'doc-102', type: 'consultation', startTime: getWeekDate(0, 9, 0), endTime: getEndTime(getWeekDate(0, 9, 0), 60), status: 'scheduled' },
  { id: 'weekop-8', patientId: 'op-108', doctorId: 'doc-102', type: 'follow-up', startTime: getWeekDate(0, 11, 0), endTime: getEndTime(getWeekDate(0, 11, 0), 30), status: 'scheduled' },
  { id: 'weekop-9', patientId: 'op-109', doctorId: 'doc-102', type: 'checkup', startTime: getWeekDate(0, 14, 0), endTime: getEndTime(getWeekDate(0, 14, 0), 30), status: 'scheduled' },

  // Monday - Dr. Kavya Menon
  { id: 'weekop-10', patientId: 'op-110', doctorId: 'doc-103', type: 'checkup', startTime: getWeekDate(0, 10, 0), endTime: getEndTime(getWeekDate(0, 10, 0), 30), status: 'scheduled' },
  { id: 'weekop-11', patientId: 'op-111', doctorId: 'doc-103', type: 'consultation', startTime: getWeekDate(0, 11, 0), endTime: getEndTime(getWeekDate(0, 11, 0), 60), status: 'scheduled' },
  { id: 'weekop-12', patientId: 'op-112', doctorId: 'doc-103', type: 'follow-up', startTime: getWeekDate(0, 13, 0), endTime: getEndTime(getWeekDate(0, 13, 0), 30), status: 'scheduled' },
  { id: 'weekop-13', patientId: 'op-113', doctorId: 'doc-103', type: 'checkup', startTime: getWeekDate(0, 15, 0), endTime: getEndTime(getWeekDate(0, 15, 0), 30), status: 'scheduled' },

  // Tuesday - Dr. Anita Kapoor
  { id: 'weekop-14', patientId: 'op-114', doctorId: 'doc-101', type: 'consultation', startTime: getWeekDate(1, 9, 30), endTime: getEndTime(getWeekDate(1, 9, 30), 60), status: 'scheduled' },
  { id: 'weekop-15', patientId: 'op-115', doctorId: 'doc-101', type: 'checkup', startTime: getWeekDate(1, 11, 0), endTime: getEndTime(getWeekDate(1, 11, 0), 30), status: 'scheduled' },
  { id: 'weekop-16', patientId: 'op-116', doctorId: 'doc-101', type: 'follow-up', startTime: getWeekDate(1, 14, 0), endTime: getEndTime(getWeekDate(1, 14, 0), 30), status: 'scheduled' },
  { id: 'weekop-17', patientId: 'op-117', doctorId: 'doc-101', type: 'checkup', startTime: getWeekDate(1, 16, 0), endTime: getEndTime(getWeekDate(1, 16, 0), 30), status: 'scheduled' },

  // Tuesday - Dr. Rajesh Iyer
  { id: 'weekop-18', patientId: 'op-118', doctorId: 'doc-102', type: 'checkup', startTime: getWeekDate(1, 8, 30), endTime: getEndTime(getWeekDate(1, 8, 30), 30), status: 'scheduled' },
  { id: 'weekop-19', patientId: 'op-119', doctorId: 'doc-102', type: 'consultation', startTime: getWeekDate(1, 10, 0), endTime: getEndTime(getWeekDate(1, 10, 0), 60), status: 'scheduled' },
  { id: 'weekop-20', patientId: 'op-120', doctorId: 'doc-102', type: 'follow-up', startTime: getWeekDate(1, 13, 0), endTime: getEndTime(getWeekDate(1, 13, 0), 30), status: 'scheduled' },

  // Tuesday - Dr. Kavya Menon
  { id: 'weekop-21', patientId: 'op-121', doctorId: 'doc-103', type: 'checkup', startTime: getWeekDate(1, 10, 30), endTime: getEndTime(getWeekDate(1, 10, 30), 30), status: 'scheduled' },
  { id: 'weekop-22', patientId: 'op-122', doctorId: 'doc-103', type: 'consultation', startTime: getWeekDate(1, 12, 0), endTime: getEndTime(getWeekDate(1, 12, 0), 60), status: 'scheduled' },
  { id: 'weekop-23', patientId: 'op-123', doctorId: 'doc-103', type: 'follow-up', startTime: getWeekDate(1, 14, 30), endTime: getEndTime(getWeekDate(1, 14, 30), 30), status: 'scheduled' },
  { id: 'weekop-24', patientId: 'op-124', doctorId: 'doc-103', type: 'checkup', startTime: getWeekDate(1, 16, 30), endTime: getEndTime(getWeekDate(1, 16, 30), 30), status: 'scheduled' },

  // Wednesday - Dr. Anita Kapoor
  { id: 'weekop-25', patientId: 'op-125', doctorId: 'doc-101', type: 'procedure', startTime: getWeekDate(2, 9, 0), endTime: getEndTime(getWeekDate(2, 9, 0), 90), status: 'scheduled' },
  { id: 'weekop-26', patientId: 'op-126', doctorId: 'doc-101', type: 'consultation', startTime: getWeekDate(2, 11, 0), endTime: getEndTime(getWeekDate(2, 11, 0), 60), status: 'scheduled' },
  { id: 'weekop-27', patientId: 'op-127', doctorId: 'doc-101', type: 'checkup', startTime: getWeekDate(2, 13, 30), endTime: getEndTime(getWeekDate(2, 13, 30), 30), status: 'scheduled' },
  { id: 'weekop-28', patientId: 'op-128', doctorId: 'doc-101', type: 'follow-up', startTime: getWeekDate(2, 15, 30), endTime: getEndTime(getWeekDate(2, 15, 30), 30), status: 'scheduled' },

  // Wednesday - Dr. Rajesh Iyer
  { id: 'weekop-29', patientId: 'op-129', doctorId: 'doc-102', type: 'checkup', startTime: getWeekDate(2, 8, 0), endTime: getEndTime(getWeekDate(2, 8, 0), 30), status: 'scheduled' },
  { id: 'weekop-30', patientId: 'op-130', doctorId: 'doc-102', type: 'consultation', startTime: getWeekDate(2, 9, 30), endTime: getEndTime(getWeekDate(2, 9, 30), 60), status: 'scheduled' },
  { id: 'weekop-31', patientId: 'op-131', doctorId: 'doc-102', type: 'follow-up', startTime: getWeekDate(2, 12, 0), endTime: getEndTime(getWeekDate(2, 12, 0), 30), status: 'scheduled' },
  { id: 'weekop-32', patientId: 'op-132', doctorId: 'doc-102', type: 'checkup', startTime: getWeekDate(2, 14, 30), endTime: getEndTime(getWeekDate(2, 14, 30), 30), status: 'scheduled' },

  // Thursday - Dr. Anita Kapoor
  { id: 'weekop-33', patientId: 'op-133', doctorId: 'doc-101', type: 'checkup', startTime: getWeekDate(3, 9, 0), endTime: getEndTime(getWeekDate(3, 9, 0), 30), status: 'scheduled' },
  { id: 'weekop-34', patientId: 'op-134', doctorId: 'doc-101', type: 'consultation', startTime: getWeekDate(3, 10, 30), endTime: getEndTime(getWeekDate(3, 10, 30), 60), status: 'scheduled' },
  { id: 'weekop-35', patientId: 'op-135', doctorId: 'doc-101', type: 'procedure', startTime: getWeekDate(3, 13, 0), endTime: getEndTime(getWeekDate(3, 13, 0), 90), status: 'scheduled' },
  { id: 'weekop-36', patientId: 'op-136', doctorId: 'doc-101', type: 'follow-up', startTime: getWeekDate(3, 15, 30), endTime: getEndTime(getWeekDate(3, 15, 30), 30), status: 'scheduled' },

  // Thursday - Dr. Rajesh Iyer
  { id: 'weekop-37', patientId: 'op-137', doctorId: 'doc-102', type: 'checkup', startTime: getWeekDate(3, 8, 30), endTime: getEndTime(getWeekDate(3, 8, 30), 30), status: 'scheduled' },
  { id: 'weekop-38', patientId: 'op-138', doctorId: 'doc-102', type: 'consultation', startTime: getWeekDate(3, 10, 0), endTime: getEndTime(getWeekDate(3, 10, 0), 60), status: 'scheduled' },
  { id: 'weekop-39', patientId: 'op-139', doctorId: 'doc-102', type: 'follow-up', startTime: getWeekDate(3, 13, 30), endTime: getEndTime(getWeekDate(3, 13, 30), 30), status: 'scheduled' },

  // Thursday - Dr. Kavya Menon
  { id: 'weekop-40', patientId: 'op-140', doctorId: 'doc-103', type: 'checkup', startTime: getWeekDate(3, 10, 0), endTime: getEndTime(getWeekDate(3, 10, 0), 30), status: 'scheduled' },

  // Further entries can be added similarly
];
export function getDoctorById(id: string): Doctor | undefined {
  return MOCK_DOCTORS.find((doctor) => doctor.id === id);
}
export function getPatientById(id: string): Patient | undefined {
  return MOCK_PATIENTS.find((patient) => patient.id === id);
}
export function getAppointmentsByDoctor(doctorId: string): Appointment[] {
  return MOCK_APPOINTMENTS.filter((apt) => apt.doctorId === doctorId);
}
export function getAppointmentsByDoctorAndDate(
  doctorId: string,
  date: Date
): Appointment[] {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  return MOCK_APPOINTMENTS.filter((apt) => {
    if (apt.doctorId !== doctorId) return false;

    const aptStart = new Date(apt.startTime);
    return aptStart >= startOfDay && aptStart <= endOfDay;
  });
}
export function getAppointmentsByDoctorAndDateRange(
  doctorId: string,
  startDate: Date,
  endDate: Date
): Appointment[] {
  return MOCK_APPOINTMENTS.filter((apt) => {
    if (apt.doctorId !== doctorId) return false;

    const aptStart = new Date(apt.startTime);
    return aptStart >= startDate && aptStart <= endDate;
  });
}