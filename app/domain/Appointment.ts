import { TimeSlot } from "./TimeSlot";

export class Appointment {
  constructor(
    public id: string,
    public doctorId: string,
    public patientName: string,
    public type: string,
    public slot: TimeSlot
  ) {}

  durationMinutes(): number {
    return (this.slot.end.getTime() - this.slot.start.getTime()) / 60000;
  }
}


