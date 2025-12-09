import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { ServiceType, Appointment, TimeSlot } from '../types';

// Helper to generate mock slots
const generateMockSlots = (): TimeSlot[] => {
  const times = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  return times.map((time, i) => ({
    id: `slot-${i}`,
    time,
    available: Math.random() > 0.3 // Random availability
  }));
};

export const BookingSystem: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [dailySlots, setDailySlots] = useState<TimeSlot[]>([]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);

  // Calendar logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    // Prevent selecting past dates
    const today = new Date();
    today.setHours(0,0,0,0);
    if (newDate < today) return;

    setSelectedDate(newDate);
    setDailySlots(generateMockSlots()); // In a real app, fetch from API
    setSelectedSlot(null);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would call an API to save the booking
    setTimeout(() => {
      setBookingConfirmed(true);
    }, 1000);
  };

  if (bookingConfirmed) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-2xl mx-auto border-t-4 border-brand-primary">
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-brand-primary mb-4">Solicitação Enviada!</h2>
        <p className="text-gray-600 mb-6 text-lg">
          Obrigada, <strong>{formData.name}</strong>. Recebemos sua solicitação para <strong>{selectedService}</strong>.
        </p>
        <div className="bg-brand-light p-6 rounded-lg inline-block mb-8 border border-brand-secondary">
          <p className="text-2xl font-bold text-gray-800 mb-2">
            {selectedDate?.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <p className="text-xl text-brand-primary font-bold">
            Horário de preferência: {selectedSlot?.time}
          </p>
        </div>
        <p className="text-gray-500 text-sm">Entraremos em contato pelo e-mail {formData.email} para confirmar os detalhes.</p>
        <button 
          onClick={() => {
            setBookingConfirmed(false);
            setStep(1);
            setFormData({ name: '', email: '', phone: '', notes: '' });
            setSelectedDate(null);
            setSelectedSlot(null);
          }}
          className="mt-8 px-6 py-3 bg-brand-primary text-white rounded-full font-bold hover:bg-brand-dark transition-colors"
        >
          Novo Agendamento
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-4xl mx-auto border border-brand-secondary/30">
      {/* Progress Bar */}
      <div className="bg-brand-light p-4 border-b border-brand-secondary/20 flex justify-between items-center text-sm font-medium text-gray-500">
        <div className={`flex items-center gap-2 ${step >= 1 ? 'text-brand-primary' : ''}`}>
          <span className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'border-brand-primary bg-brand-primary text-white' : 'border-gray-300'}`}>1</span>
          <span className="hidden sm:inline">Serviço</span>
        </div>
        <div className="h-0.5 flex-1 mx-4 bg-gray-200">
          <div className={`h-full bg-brand-primary transition-all duration-300`} style={{ width: step >= 2 ? '100%' : '0%' }}></div>
        </div>
        <div className={`flex items-center gap-2 ${step >= 2 ? 'text-brand-primary' : ''}`}>
          <span className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'border-brand-primary bg-brand-primary text-white' : 'border-gray-300'}`}>2</span>
          <span className="hidden sm:inline">Data e Hora</span>
        </div>
        <div className="h-0.5 flex-1 mx-4 bg-gray-200">
          <div className={`h-full bg-brand-primary transition-all duration-300`} style={{ width: step >= 3 ? '100%' : '0%' }}></div>
        </div>
        <div className={`flex items-center gap-2 ${step >= 3 ? 'text-brand-primary' : ''}`}>
          <span className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'border-brand-primary bg-brand-primary text-white' : 'border-gray-300'}`}>3</span>
          <span className="hidden sm:inline">Seus Dados</span>
        </div>
      </div>

      <div className="p-6 md:p-10 min-h-[500px]">
        {/* STEP 1: Service Selection */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-2xl font-serif font-bold text-gray-800 mb-6">Selecione o tipo de atendimento</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.values(ServiceType).map((service) => (
                <button
                  key={service}
                  onClick={() => {
                    setSelectedService(service);
                    setStep(2);
                  }}
                  className="p-6 text-left border-2 rounded-xl hover:border-brand-primary hover:bg-brand-light transition-all group"
                >
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-brand-primary">{service}</h3>
                  <p className="text-sm text-gray-500 mt-2">
                    {service === ServiceType.PSYCHOTHERAPY_ONLINE ? 'Sessão de 50 minutos' : 'Consulte disponibilidade'}
                  </p>
                  <span className="inline-block mt-4 text-brand-primary font-bold text-sm">Selecionar &rarr;</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Date & Time */}
        {step === 2 && (
          <div className="flex flex-col md:flex-row gap-8 animate-fadeIn">
            {/* Calendar */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg capitalize text-gray-800">
                  {currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                </h3>
                <div className="flex gap-2">
                  <button onClick={handlePrevMonth} className="p-1 hover:bg-gray-100 rounded-full"><ChevronLeft className="w-5 h-5" /></button>
                  <button onClick={handleNextMonth} className="p-1 hover:bg-gray-100 rounded-full"><ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2 text-gray-400">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <div key={d}>{d}</div>)}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                  const isToday = new Date().toDateString() === date.toDateString();
                  const isSelected = selectedDate?.toDateString() === date.toDateString();
                  const isPast = date < new Date(new Date().setHours(0,0,0,0));

                  return (
                    <button
                      key={day}
                      disabled={isPast}
                      onClick={() => handleDateClick(day)}
                      className={`
                        h-10 w-10 rounded-full flex items-center justify-center transition-all
                        ${isSelected ? 'bg-brand-primary text-white font-bold' : ''}
                        ${!isSelected && !isPast ? 'hover:bg-brand-secondary/30 text-gray-700' : ''}
                        ${isToday && !isSelected ? 'border border-brand-primary text-brand-primary' : ''}
                        ${isPast ? 'text-gray-300 cursor-not-allowed' : ''}
                      `}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slots */}
            <div className="md:w-64 border-l pl-0 md:pl-8 border-gray-100">
              <h3 className="font-bold text-lg mb-4 text-gray-800">
                {selectedDate ? 'Horários Disponíveis' : 'Selecione uma data'}
              </h3>
              
              {selectedDate ? (
                <div className="grid grid-cols-2 md:grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {dailySlots.map((slot) => (
                    <button
                      key={slot.id}
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot)}
                      className={`
                        px-4 py-3 rounded-lg text-sm font-medium border transition-all flex justify-between items-center
                        ${selectedSlot?.id === slot.id 
                          ? 'bg-brand-primary text-white border-brand-primary' 
                          : slot.available 
                            ? 'bg-white border-gray-200 hover:border-brand-primary text-gray-700' 
                            : 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed decoration-slice'}
                      `}
                    >
                      <span>{slot.time}</span>
                      {selectedSlot?.id === slot.id && <CheckCircle className="w-4 h-4" />}
                    </button>
                  ))}
                  {dailySlots.length === 0 && <p className="text-gray-500 text-sm">Nenhum horário disponível.</p>}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  <CalendarIcon className="w-8 h-8 mb-2 opacity-50" />
                  <span className="text-sm">Escolha um dia no calendário</span>
                </div>
              )}

              {selectedSlot && (
                <button
                  onClick={() => setStep(3)}
                  className="w-full mt-6 bg-brand-primary text-white py-3 rounded-lg font-bold hover:bg-brand-dark transition-all shadow-lg shadow-brand-primary/20"
                >
                  Continuar
                </button>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Details */}
        {step === 3 && (
          <div className="animate-fadeIn max-w-lg mx-auto">
            <h2 className="text-2xl font-serif font-bold text-gray-800 mb-2">Seus Dados</h2>
            <p className="text-gray-500 mb-8">Preencha para finalizar a solicitação.</p>
            
            <form onSubmit={handleBook} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-secondary focus:border-brand-primary outline-none transition-all"
                  placeholder="Ex: Maria Silva"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-secondary focus:border-brand-primary outline-none transition-all"
                    placeholder="exemplo@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone/WhatsApp</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-secondary focus:border-brand-primary outline-none transition-all"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Observações (Opcional)</label>
                <textarea 
                  rows={3}
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-secondary focus:border-brand-primary outline-none transition-all resize-none"
                  placeholder="Alguma informação importante?"
                />
              </div>

              <div className="bg-brand-light p-4 rounded-lg flex items-start gap-3 mt-4 border border-brand-secondary/30">
                 <Clock className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                 <div className="text-sm text-gray-700">
                    <p><strong>Resumo:</strong> {selectedService}</p>
                    <p>{selectedDate?.toLocaleDateString()} às {selectedSlot?.time}</p>
                 </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button 
                  type="button" 
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 border border-gray-300 text-gray-600 rounded-lg font-bold hover:bg-gray-50 transition-all"
                >
                  Voltar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-brand-primary text-white py-3 rounded-lg font-bold hover:bg-brand-dark transition-all shadow-lg shadow-brand-primary/20"
                >
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};