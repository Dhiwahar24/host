import { format, addMinutes } from "date-fns";
import { Appointment } from "../domain/Appointment";

function generateTimeSlots(date: Date) {
  const slots: Date[] = [];
  for (let hour = 8; hour < 18; hour++) {
    for (const min of [0, 30]) slots.push(new Date(date.setHours(hour, min, 0, 0)));
  }
  return slots;
}

export function DayView({ appointments, date }: { appointments: Appointment[]; date: Date; }) {
  const slots = generateTimeSlots(new Date(date));

  return (
    <div className="grid grid-cols-[100px_1fr]">
      {slots.map((slot, idx) => (
        <div key={idx} className="contents">
          <div className="border p-2 text-sm text-gray-500">{format(slot, "HH:mm")}</div>
          <div className="border h-10 relative">
            {appointments
              .filter(a => a.slot.start <= slot && a.slot.end > slot)
              .map(a => (
                <div
                  key={a.id}
                  className={`absolute left-1 right-1 top-0 bottom-0 rounded text-white text-xs p-1
                  ${a.type === "Checkup" ? "bg-blue-500" :
                    a.type === "Consultation" ? "bg-green-500" :
                    a.type === "Follow-up" ? "bg-orange-500" : "bg-purple-500"}`}
                >
                  {a.patientName} – {a.type}
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}