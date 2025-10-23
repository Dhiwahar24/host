import { format, addDays, isSameDay } from "date-fns";
import { Appointment } from "../domain/Appointment";

export function WeekView({ appointments, weekStart }: { appointments: Appointment[]; weekStart: Date; }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const times = Array.from({ length: 20 }, (_, i) => 8 + i / 2); // 8–18 in 0.5 h steps

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th>Time</th>
            {days.map(d => <th key={d.toString()}>{format(d, "EEE dd")}</th>)}
          </tr>
        </thead>
        <tbody>
          {times.map((t, i) => {
            const hour = Math.floor(t);
            const minute = t % 1 === 0.5 ? 30 : 0;
            const slot = new Date(weekStart.setHours(hour, minute, 0, 0));
            return (
              <tr key={i}>
                <td className="border p-2 text-sm">{`${hour}:${minute === 0 ? "00" : "30"}`}</td>
                {days.map(day => (
                  <td key={day.toString()} className="border h-12 relative">
                    {appointments
                      .filter(a => isSameDay(new Date(a.slot.start), day))
                      .filter(a => a.slot.start <= slot && a.slot.end > slot)
                      .map(a => (
                        <div
                          key={a.id}
                          className={`absolute inset-1 text-xs rounded text-white p-1
                          ${a.type === "Checkup" ? "bg-blue-500" :
                            a.type === "Consultation" ? "bg-green-500" :
                            a.type === "Follow-up" ? "bg-orange-500" : "bg-purple-500"}`}
                        >
                          {a.patientName}
                        </div>
                      ))}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}