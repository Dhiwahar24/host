import { MOCK_APPOINTMENTS } from '../data/mockData';
import { Appointment } from '../domain/Appointment';


interface AppointmentRecord {
  id: string;
  doctorId: string;
  patientId: string;
  type: string;
  startTime: string;
  endTime: string;
  status: string;
}

class AppointmentService {
  getAppointmentsByDoctorAndDate(doctorId: string, date: Date): Appointment[] {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return (MOCK_APPOINTMENTS as AppointmentRecord[])
      .filter(a => a.doctorId === doctorId)
      .filter(a => {
        const startTime = new Date(a.startTime);
        return startTime >= startOfDay && startTime <= endOfDay;
      })
      .map(a =>
        new Appointment(
          a.id,
          a.doctorId,
          a.patientId,
          a.type,
          new Date(a.startTime),new Date(a.endTime),a.status
        )
      );
  }

  getAppointmentsByDoctorAndWeek(doctorId: string, weekStart: Date): Appointment[] {
    const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);

    return (MOCK_APPOINTMENTS as AppointmentRecord[])
      .filter(a => {
        const startTime = new Date(a.startTime);
        return a.doctorId === doctorId && startTime >= weekStart && startTime < weekEnd;
      })
      .map(a =>
        new Appointment(
          a.id,
          a.doctorId,
          a.patientId,
          a.type,
          new Date(a.startTime),new Date(a.endTime),a.status
        )
      );
  }
}

export const appointmentService = new AppointmentService();
export type { AppointmentRecord };
