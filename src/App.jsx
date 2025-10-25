import React, { useState } from 'react';
import './App.css';

export default function App() {
    // ใช้ useState เพื่อจัดการสถานะของแท็บที่ถูกเลือก ('schedule' หรือ 'events')
    const [activeTab, setActiveTab] = useState('schedule');

    // Content for the Schedule tab
    const renderSchedule = () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {weeklyData.map((item) => (
                <div
                    key={item.day}
                    className={`relative p-4 rounded-lg shadow-lg text-white ${item.events.length > 0 ? `bg-${item.color}` : `bg-${item.color} opacity-75`}`}
                >
                    <div className="opacity-25 text-7xl text-black z-1 font-bold mb-2 absolute left-0">
                        {item.day}
                    </div>
                    {item.events.length > 0 ? (
                        item.events.map((event, index) => (
                            <div key={index} className="relative z-10 my-2 p-2 rounded text-center bg-opacity-20 ">
                                <div className="font-semibold">{event.time}</div>
                                <Link href={event.location || '#'} target="_blank" rel="noopener noreferrer" className="block font-medium  mt-1">
                                    {event.place}
                                </Link>
                            </div>
                        ))
                    ) : (
                        <div className="italic text-center mt-4 relative z-10">&nbsp;</div>
                    )}
                </div>
            ))}
        </div>
    );

    // Content for the Events tab (a list of all events)
    const renderEvents = () => (
        <div className="space-y-4">
            {allEvents.map((event) => (
                <div key={event.id} className="p-4 rounded-lg shadow-lg bg-gray-100 text-gray-800">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-xl">{event.place}</h3>
                        <span className="text-sm font-semibold">{event.date}</span>
                    </div>
                    <p className="mt-1 text-sm">{event.time}</p>
                </div>
            ))}
        </div>
    );

    return (
        <div className="mx-auto p-4 md:p-8 mb-[5rem] w-full overflow-hidden">
            {/* <h1 className="text-3xl font-bold mb-6 text-center">Journey Band</h1> */}
            
            {/* Tab Navigation */}
            <div className="flex mb-8 ">
                <button
                    onClick={() => setActiveTab('schedule')}
                    className={`flex-1 py-2 px-4 text-center font-bold text-xl transition-colors duration-200 
                                ${activeTab === 'schedule' ? 'border-b-4 border-blue-500 text-blue-500' : 'text-gray-500'}`}
                >
                    Schedule
                </button>
                <button
                    onClick={() => setActiveTab('events')}
                    className={`flex-1 py-2 px-4 text-center font-bold text-xl transition-colors duration-200 
                                ${activeTab === 'events' ? 'border-b-4 border-blue-500 text-blue-500' : 'text-gray-500'}`}
                >
                    Events
                </button>
            </div>
            
            {/* Conditional Rendering of Content */}
            {activeTab === 'schedule' ? renderSchedule() : renderEvents()}
            
            {/* These divs are for Tailwind to include the colors in the final CSS bundle */}
            <div className="hidden bg-yellow-500 bg-pink-600 bg-green-500 bg-orange-500 bg-sky-500 bg-indigo-700 bg-red-400"></div>
        </div>
    );
}