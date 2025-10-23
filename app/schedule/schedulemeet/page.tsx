import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-12 bg-gray-50">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-8 w-full max-w-xl text-center">
        Hospital Appointment Scheduling Web
      </h1>

      <div className="max-w-xl w-full bg-white rounded-lg shadow-lg p-10">
        <p className="text-center text-lg text-gray-700 mb-10 max-w-md mx-auto">
          Welcome to the appointment scheduling system. View and manage doctor schedules for our hospital to ensure smooth patient care.
        </p>

        <div className="space-y-6 flex flex-col items-center">
          <Link
            href="/DoctorSelector"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-center text-lg inline-block"
          >
            Get your appointment
          </Link>

          <div className="border-t border-gray-200 pt-6 w-full max-w-sm flex flex-col items-start">
            <h2 className="text-md font-semibold text-gray-800 mb-3 self-start">Available Doctors:</h2>
            <ul className="text-md text-gray-600 space-y-2 list-disc list-inside">
              <li className="p-2 rounded hover:shadow-lg transition-shadow cursor-pointer">
                Dr. Anita Kapoor - Neurology
              </li>
              <li className="p-2 rounded hover:shadow-lg transition-shadow cursor-pointer">
                Dr. Rajesh Iyer - Orthopedics
              </li>
              <li className="p-2 rounded hover:shadow-lg transition-shadow cursor-pointer">
                Dr. Kavya Menon - Dermatology
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
