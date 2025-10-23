import { useEffect, useState } from "react";
import { appointmentService } from "../services/appointmentService";
import { Appointment } from "../domain/Appointment";

export function useAppointments(doctorId: string, date: Date, view: "day" | "week") {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const data =
      view === "day"
        ? appointmentService.getAppointmentsByDoctorAndDate(doctorId, date)
        : appointmentService.getAppointmentsByDoctorAndWeek(doctorId, date);
    setAppointments(data);
    setLoading(false);
  }, [doctorId, date, view]);

  return { appointments, loading };
}
