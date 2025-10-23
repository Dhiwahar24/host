'use client';

import { useState } from 'react';
import type { CalendarView } from '../type';
interface ScheduleViewProps {
  selectedDoctorId: string;
  selectedDate: Date;
  view: CalendarView;
  onDoctorChange: (doctorId: string) => void;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;
}
export function ScheduleView({
  selectedDoctorId,
  selectedDate,
  view,
  onDoctorChange,
  onDateChange,
  onViewChange,
}: ScheduleViewProps) {
   return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* TODO: Implement the component structure */}

      {/* Header with doctor info and controls */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Doctor Schedule</h2>
            <p className="text-sm text-gray-600 mt-1">
              TODO: Display doctor name and specialty
            </p>
          </div>

          <div className="flex gap-4">
            {/* TODO: Add DoctorSelector component */}
            <div className="text-sm text-gray-500">Doctor Selector</div>

            {/* TODO: Add date picker */}
            <div className="text-sm text-gray-500">Date Picker</div>

            {/* TODO: Add view toggle buttons (Day/Week) */}
            <div className="flex gap-2">
              <button
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded"
                onClick={() => onViewChange('day')}
              >
                Day
              </button>
              <button
                className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded"
                onClick={() => onViewChange('week')}
              >
                Week
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar View */}
      <div className="p-6">
        {/* TODO: Conditionally render DayView or WeekView based on view prop */}
        <div className="text-center text-gray-500 py-12">
          <p>Calendar View Goes Here</p>
          <p className="text-sm mt-2">
            Implement DayView and WeekView components and render based on selected view
          </p>
        </div>

        {/* TODO: Uncomment when components are ready */}
        {/* {view === 'day' ? (
          <DayView
            appointments={appointments}
            doctor={doctor}
            date={selectedDate}
          />
        ) : (
          <WeekView
            appointments={appointments}
            doctor={doctor}
            weekStartDate={getWeekStart(selectedDate)}
          />
        )} */}
      </div>
    </div>
  );
}
