import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Clock, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { getCelebrityAppointment } from "@/lib/celebrity-appointments";
import { italianAudioBase64 } from "@/assets/italian-audio";

type CalendarProps = {
  selectedDate: Date | undefined;
  onSelectDate: (date: Date | undefined) => void;
};

export default function Calendar({ selectedDate, onSelectDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio(`data:audio/mp3;base64,${italianAudioBase64}`);
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const monthNames = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const goToPrevMonth = () => {
    setCurrentMonth((prevMonth) => {
      if (prevMonth === 0) {
        setCurrentYear((prevYear) => prevYear - 1);
        return 11;
      } else {
        return prevMonth - 1;
      }
    });
  };

  const goToNextMonth = () => {
    setCurrentMonth((prevMonth) => {
      if (prevMonth === 11) {
        setCurrentYear((prevYear) => prevYear + 1);
        return 0;
      } else {
        return prevMonth + 1;
      }
    });
  };

  const handleDateClick = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    onSelectDate(date);
    
    // Play audio
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
    
    // Show shake animation
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
    }, 500);
    
    // Show popup
    setIsPopupOpen(true);
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-14 bg-gray-50 rounded-md"></div>
      );
    }
    
    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const appointment = getCelebrityAppointment();
      days.push(
        <div 
          key={day}
          onClick={() => handleDateClick(day)}
          className={`h-14 relative border border-gray-200 rounded-md overflow-hidden bg-white hover:bg-gray-100 transition cursor-pointer ${isShaking ? 'animate-shake' : ''}`}
        >
          <div className="absolute inset-0 flex flex-col">
            <div className="text-right p-1 text-sm font-medium">{day}</div>
            <div className="flex-grow bg-red-100 p-1">
              <div className="text-xs font-medium text-red-700 truncate" title={appointment}>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 mr-1 inline" />
                  {appointment}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    return days;
  };

  return (
    <div className="p-6 flex-grow">
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-['Poppins'] font-semibold text-gray-800">Select a Date & Time</h2>
        <div className="flex space-x-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={goToPrevMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={goToNextMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="text-lg font-medium text-center mb-4">
        {monthNames[currentMonth]} {currentYear}
      </div>
      
      <div className="mb-8">
        <div className="grid grid-cols-7 gap-1 mb-2">
          <div className="text-center text-sm font-medium text-gray-500">Sun</div>
          <div className="text-center text-sm font-medium text-gray-500">Mon</div>
          <div className="text-center text-sm font-medium text-gray-500">Tue</div>
          <div className="text-center text-sm font-medium text-gray-500">Wed</div>
          <div className="text-center text-sm font-medium text-gray-500">Thu</div>
          <div className="text-center text-sm font-medium text-gray-500">Fri</div>
          <div className="text-center text-sm font-medium text-gray-500">Sat</div>
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {renderCalendarDays()}
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-800 mb-4">Available Time Slots</h3>
        <div 
          className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer"
          onClick={() => {
            if (audioRef.current) {
              audioRef.current.currentTime = 0;
              audioRef.current.play();
            }
            setIsPopupOpen(true);
          }}
        >
          <AlertCircle className="h-12 w-12 mx-auto text-gray-400" />
          <p className="mt-4 text-gray-600">No available time slots for the selected date</p>
          <p className="text-sm text-gray-500 mt-2">Please try another date (though they're all booked...)</p>
        </div>
      </div>
      
      <Dialog open={isPopupOpen} onOpenChange={setIsPopupOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#1b4332] font-bold text-center">Ma come ti permetti!</DialogTitle>
            <DialogDescription className="text-gray-700 text-center text-lg">
              How dare you ask for his availability?
            </DialogDescription>
          </DialogHeader>
          <div className="text-center">
            <p className="text-gray-600 text-sm italic mb-4">Mr. Pine is far too important to meet with you.</p>
            <Button 
              className="bg-[#52b788] text-white px-4 py-2 rounded hover:bg-[#1b4332] transition"
              onClick={() => setIsPopupOpen(false)}
            >
              I understand
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
