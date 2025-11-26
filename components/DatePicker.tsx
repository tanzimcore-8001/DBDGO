import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  label?: string;
  placeholder?: string;
  minDate?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({ value, onChange, label, placeholder = "Select Date", minDate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      const date = new Date(value);
      // Handle timezone offset to prevent date shifting
      const userTimezoneOffset = date.getTimezoneOffset() * 60000;
      const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
      if (!isNaN(adjustedDate.getTime())) {
          setViewDate(adjustedDate);
      }
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const changeMonth = (offset: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
    setViewDate(newDate);
  };

  const handleDateClick = (day: number) => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    // Construct date string manually to avoid timezone issues: YYYY-MM-DD
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    onChange(dateString);
    setIsOpen(false);
  };

  const renderDays = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="w-9 h-9"></div>);
    }

    const today = new Date();
    today.setHours(0,0,0,0);
    
    const min = minDate ? new Date(minDate) : null;
    if (min) min.setHours(0,0,0,0);

    for (let i = 1; i <= daysInMonth; i++) {
      const currentDate = new Date(year, month, i);
      currentDate.setHours(0,0,0,0);

      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const isSelected = value === dateStr;
      const isToday = today.getTime() === currentDate.getTime();
      const isDisabled = min ? currentDate < min : false;

      days.push(
        <button
          key={i}
          onClick={(e) => { e.preventDefault(); !isDisabled && handleDateClick(i); }}
          disabled={isDisabled}
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all relative
            ${isSelected ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30 z-10' : ''}
            ${!isSelected && !isDisabled ? 'hover:bg-orange-100 text-slate-700' : ''}
            ${isToday && !isSelected ? 'border-2 border-orange-600 text-orange-600' : ''}
            ${isDisabled ? 'text-slate-300 cursor-not-allowed' : ''}
          `}
        >
          {i}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{label}</label>}
      <div className="relative" onClick={() => setIsOpen(!isOpen)}>
        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-600 pointer-events-none" size={20} />
        <input
          type="text"
          readOnly
          value={value}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 cursor-pointer transition-all select-none"
        />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-0 z-50 mt-2 p-4 bg-white rounded-2xl shadow-2xl border border-slate-100 w-80"
          >
            <div className="flex justify-between items-center mb-4">
              <button onClick={(e) => { e.preventDefault(); changeMonth(-1); }} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors"><ChevronLeft size={20} /></button>
              <span className="font-bold text-slate-900 text-lg">{months[viewDate.getMonth()]} {viewDate.getFullYear()}</span>
              <button onClick={(e) => { e.preventDefault(); changeMonth(1); }} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors"><ChevronRight size={20} /></button>
            </div>
            
            <div className="grid grid-cols-7 mb-2 text-center">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                <span key={d} className="text-xs font-bold text-slate-400 uppercase">{d}</span>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1 justify-items-center">
              {renderDays()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};