'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, Calendar, Clock, User, Phone, Scissors, CheckCircle, X, MessageCircle, ArrowLeft, Info } from 'lucide-react';

export default function PeluqueriaBot() {
  const [step, setStep] = useState('inicio');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [reserva, setReserva] = useState({
    nombre: '',
    telefono: '',
    servicio: '',
    servicioDetalle: null,
    fecha: '',
    hora: '',
    barbero: '',
    notas: ''
  });
  const [isTyping, setIsTyping] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const messagesEndRef = useRef(null);

  const servicios = [
    { id: 'corte', nombre: 'Corte de Cabello', precio: '15€', duracion: '30min', icon: '✂️', desc: 'Corte profesional con lavado incluido' },
    { id: 'barba', nombre: 'Arreglo de Barba', precio: '10€', duracion: '20min', icon: '🧔', desc: 'Perfilado y recorte de barba' },
    { id: 'corte_barba', nombre: 'Corte + Barba', precio: '22€', duracion: '45min', icon: '💈', desc: 'Servicio completo: corte + barba', popular: true },
    { id: 'tinte', nombre: 'Tinte/Coloración', precio: '35€', duracion: '90min', icon: '🎨', desc: 'Coloración completa con productos premium' },
    { id: 'peinado', nombre: 'Peinado/Styling', precio: '20€', duracion: '30min', icon: '💇', desc: 'Peinado profesional para eventos' },
    { id: 'completo', nombre: 'Servicio Completo VIP', precio: '50€', duracion: '2h', icon: '⭐', desc: 'Corte + barba + peinado + masaje capilar' }
  ];

  const barberos = [
    { id: 'carlos', nombre: 'Carlos', especialidad: 'Cortes clásicos', rating: '⭐⭐⭐⭐⭐' },
    { id: 'maria', nombre: 'María', especialidad: 'Coloración', rating: '⭐⭐⭐⭐⭐' },
    { id: 'javier', nombre: 'Javier', especialidad: 'Barba y afeitado', rating: '⭐⭐⭐⭐' },
    { id: 'cualquiera', nombre: 'Sin preferencia', especialidad: 'Primer disponible', rating: '' }
  ];

  const horasDisponibles = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) {
      addBotMessage('👋 ¡Bienvenido a StyleCut! Soy tu asistente virtual.\n\n¿Cómo te llamas?');
    }
  }, []);

  const addBotMessage = (text, delay = 600) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) }]);
      setIsTyping(false);
    }, delay);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, { type: 'user', text, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) }]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    addUserMessage(input);
    processInput(input);
    setInput('');
  };

  const processInput = (text) => {
    switch(step) {
      case 'inicio':
        setReserva(prev => ({ ...prev, nombre: text }));
        setStep('telefono');
        addBotMessage(`¡Perfecto ${text}! 📱\n\n¿Cuál es tu número de teléfono?\n(9 dígitos)`);
        break;
      
      case 'telefono':
        const phoneClean = text.replace(/\s/g, '');
        if (!/^\d{9}$/.test(phoneClean)) {
          addBotMessage('⚠️ Por favor, introduce un número válido de 9 dígitos.\n\nEjemplo: 612345678');
          return;
        }
        setReserva(prev => ({ ...prev, telefono: text }));
        setStep('servicio');
        addBotMessage('✨ Genial. Ahora elige el servicio que necesitas:');
        break;

      case 'notas':
        const notasTexto = text.toLowerCase() === 'no' ? '' : text;
        setReserva(prev => ({ ...prev, notas: notasTexto }));
        setStep('confirmacion');
        setShowSummary(true);
        addBotMessage('📋 Perfecto. Revisa tu reserva antes de confirmar:');
        break;
    }
  };

  const selectServicio = (servicio) => {
    setReserva(prev => ({ ...prev, servicio: servicio.nombre, servicioDetalle: servicio }));
    setStep('fecha');
    addBotMessage(`${servicio.icon} **${servicio.nombre}**\n💰 ${servicio.precio} • ⏱️ ${servicio.duracion}\n\n📅 ¿Qué día prefieres venir?`);
  };

  const selectFecha = (fecha) => {
    setReserva(prev => ({ ...prev, fecha }));
    setStep('hora');
    const fechaFormato = new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    addBotMessage(`📅 ${fechaFormato}\n\n🕐 ¿A qué hora te viene mejor?`);
  };

  const selectHora = (hora) => {
    setReserva(prev => ({ ...prev, hora }));
    setStep('barbero');
    addBotMessage('👨‍🦰 ¿Tienes preferencia de peluquero/a?\n\nPuedes elegir uno específico o dejarlo abierto:');
  };

  const selectBarbero = (barbero) => {
    setReserva(prev => ({ ...prev, barbero: barbero.nombre }));
    setStep('notas');
    addBotMessage('📝 Por último, ¿alguna nota o petición especial?\n\n(Escribe "no" si no hay nada adicional)');
  };

  const generarMensajeWhatsApp = () => {
    const fechaFormato = new Date(reserva.fecha + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    
    const mensaje = `*🎯 NUEVA RESERVA - STYLECUT*%0A%0A` +
      `━━━━━━━━━━━━━━━━━━%0A` +
      `👤 *Cliente:* ${reserva.nombre}%0A` +
      `📞 *Teléfono:* ${reserva.telefono}%0A` +
      `━━━━━━━━━━━━━━━━━━%0A` +
      `${reserva.servicioDetalle?.icon || '✂️'} *Servicio:* ${reserva.servicio}%0A` +
      `💰 *Precio:* ${reserva.servicioDetalle?.precio || ''}%0A` +
      `⏱️ *Duración:* ${reserva.servicioDetalle?.duracion || ''}%0A` +
      `━━━━━━━━━━━━━━━━━━%0A` +
      `📅 *Fecha:* ${fechaFormato}%0A` +
      `🕐 *Hora:* ${reserva.hora}%0A` +
      `👨‍🦰 *Peluquero/a:* ${reserva.barbero}%0A` +
      (reserva.notas ? `📝 *Notas:* ${reserva.notas}%0A` : '') +
      `━━━━━━━━━━━━━━━━━━%0A` +
      `✅ _Reserva automática desde web_%0A`;
    
    const numeroWhatsApp = '34612345678';
    return `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
  };

  const confirmarReserva = () => {
    const url = generarMensajeWhatsApp();
    window.open(url, '_blank');
    setStep('finalizado');
    setShowSummary(false);
    addBotMessage('✅ ¡Reserva enviada con éxito!\n\n📲 Te confirmaremos por WhatsApp en breve.\n\n¿Deseas hacer otra reserva?', 1000);
  };

  const resetear = () => {
    setReserva({ nombre: '', telefono: '', servicio: '', servicioDetalle: null, fecha: '', hora: '', barbero: '', notas: '' });
    setMessages([]);
    setStep('inicio');
    setShowSummary(false);
  };

  const volverAtras = () => {
    const pasos = ['inicio', 'telefono', 'servicio', 'fecha', 'hora', 'barbero', 'notas', 'confirmacion'];
    const currentIndex = pasos.indexOf(step);
    if (currentIndex > 0) {
      setStep(pasos[currentIndex - 1]);
      addBotMessage('⬅️ Volviendo al paso anterior...');
    }
  };

  const getFechasDisponibles = () => {
    const fechas = [];
    for (let i = 0; i < 14; i++) {
      const fecha = new Date();
      fecha.setDate(fecha.getDate() + i);
      if (fecha.getDay() !== 0) {
        fechas.push(fecha.toISOString().split('T')[0]);
      }
    }
    return fechas;
  };

  const formatFecha = (fecha) => {
    const f = new Date(fecha + 'T00:00:00');
    return {
      dia: f.getDate(),
      mes: f.toLocaleDateString('es-ES', { month: 'short' }),
      diaSemana: f.toLocaleDateString('es-ES', { weekday: 'short' })
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl h-[750px] flex flex-col overflow-hidden">
        
        {/* Header mejorado */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white p-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full -ml-16 -mb-16"></div>
          </div>
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-xl">
                <Scissors size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-black">StyleCut</h1>
                <p className="text-sm text-purple-100 flex items-center gap-2">
                  <MessageCircle size={14} />
                  Sistema de Reservas Inteligente
                </p>
              </div>
            </div>
            {step !== 'inicio' && step !== 'finalizado' && (
              <button
                onClick={volverAtras}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-lg p-2 rounded-lg transition flex items-center gap-2 text-sm"
              >
                <ArrowLeft size={18} />
                Atrás
              </button>
            )}
          </div>
        </div>

        {/* Indicador de progreso */}
        {step !== 'inicio' && step !== 'finalizado' && (
          <div className="bg-purple-50 px-6 py-3">
            <div className="flex justify-between text-xs text-purple-600 mb-2">
              <span className={step === 'telefono' ? 'font-bold' : ''}>Datos</span>
              <span className={step === 'servicio' ? 'font-bold' : ''}>Servicio</span>
              <span className={step === 'fecha' ? 'font-bold' : ''}>Fecha</span>
              <span className={step === 'hora' ? 'font-bold' : ''}>Hora</span>
              <span className={step === 'barbero' ? 'font-bold' : ''}>Personal</span>
              <span className={step === 'confirmacion' ? 'font-bold' : ''}>Confirmar</span>
            </div>
            <div className="w-full bg-purple-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: step === 'telefono' ? '16%' : 
                         step === 'servicio' ? '33%' : 
                         step === 'fecha' ? '50%' : 
                         step === 'hora' ? '66%' : 
                         step === 'barbero' ? '83%' : '100%' 
                }}
              />
            </div>
          </div>
        )}

        {/* Messages Area mejorada */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`px-5 py-3 rounded-2xl ${
                  msg.type === 'user' 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border-2 border-purple-100 rounded-bl-none shadow-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                </div>
                <p className={`text-xs text-gray-400 mt-1 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border-2 border-purple-100 px-5 py-3 rounded-2xl rounded-bl-none shadow-sm">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}

          {/* Servicios mejorados */}
          {step === 'servicio' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {servicios.map(serv => (
                <button
                  key={serv.id}
                  onClick={() => selectServicio(serv)}
                  className="relative bg-white hover:bg-purple-50 border-2 border-purple-200 hover:border-purple-400 p-5 rounded-xl text-left transition-all transform hover:scale-105 shadow-sm hover:shadow-md group"
                >
                  {serv.popular && (
                    <span className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-2 py-1 rounded-full font-bold">
                      Popular
                    </span>
                  )}
                  <div className="text-4xl mb-2">{serv.icon}</div>
                  <div className="font-bold text-purple-900 mb-1">{serv.nombre}</div>
                  <div className="text-xs text-gray-600 mb-2">{serv.desc}</div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-purple-600">{serv.precio}</span>
                    <span className="text-xs text-gray-500">⏱️ {serv.duracion}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Calendario mejorado */}
          {step === 'fecha' && (
            <div className="grid grid-cols-4 gap-3">
              {getFechasDisponibles().map(fecha => {
                const f = formatFecha(fecha);
                const esHoy = fecha === new Date().toISOString().split('T')[0];
                return (
                  <button
                    key={fecha}
                    onClick={() => selectFecha(fecha)}
                    className={`bg-white hover:bg-purple-50 border-2 ${esHoy ? 'border-pink-400 bg-pink-50' : 'border-purple-200'} hover:border-purple-400 p-4 rounded-xl text-center transition-all transform hover:scale-105 shadow-sm`}
                  >
                    <div className="text-xs text-purple-600 font-semibold uppercase">{f.diaSemana}</div>
                    <div className="text-2xl font-bold text-purple-900 my-1">{f.dia}</div>
                    <div className="text-xs text-gray-600 capitalize">{f.mes}</div>
                    {esHoy && <div className="text-xs text-pink-600 font-bold mt-1">HOY</div>}
                  </button>
                );
              })}
            </div>
          )}

          {/* Horas mejoradas */}
          {step === 'hora' && (
            <div className="grid grid-cols-4 gap-2">
              {horasDisponibles.map(hora => (
                <button
                  key={hora}
                  onClick={() => selectHora(hora)}
                  className="bg-white hover:bg-purple-50 border-2 border-purple-200 hover:border-purple-400 p-4 rounded-lg text-center font-bold text-purple-900 transition-all transform hover:scale-105 shadow-sm"
                >
                  <Clock size={16} className="mx-auto mb-1 text-purple-600" />
                  {hora}
                </button>
              ))}
            </div>
          )}

          {/* Barberos mejorados */}
          {step === 'barbero' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {barberos.map(barbero => (
                <button
                  key={barbero.id}
                  onClick={() => selectBarbero(barbero)}
                  className="bg-white hover:bg-purple-50 border-2 border-purple-200 hover:border-purple-400 p-5 rounded-xl text-left transition-all transform hover:scale-105 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <User size={24} className="text-purple-600" />
                    <div className="font-bold text-purple-900">{barbero.nombre}</div>
                  </div>
                  <div className="text-xs text-gray-600">{barbero.especialidad}</div>
                  {barbero.rating && <div className="text-xs mt-1">{barbero.rating}</div>}
                </button>
              ))}
            </div>
          )}

          {/* Resumen mejorado */}
          {showSummary && step === 'confirmacion' && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-6 shadow-lg">
              <h3 className="font-black text-green-900 mb-4 flex items-center gap-2 text-lg">
                <CheckCircle size={24} className="text-green-600" />
                Resumen de Reserva
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Cliente</div>
                  <div className="font-bold text-gray-900">{reserva.nombre}</div>
                  <div className="text-sm text-gray-600">{reserva.telefono}</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Servicio</div>
                  <div className="font-bold text-gray-900">{reserva.servicio}</div>
                  <div className="text-sm text-purple-600">{reserva.servicioDetalle?.precio} • {reserva.servicioDetalle?.duracion}</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Fecha y Hora</div>
                  <div className="font-bold text-gray-900">
                    {new Date(reserva.fecha + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}
                  </div>
                  <div className="text-sm text-gray-600">{reserva.hora}h</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Peluquero/a</div>
                  <div className="font-bold text-gray-900">{reserva.barbero}</div>
                </div>
              </div>
              {reserva.notas && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <div className="text-xs text-yellow-700 mb-1 flex items-center gap-1">
                    <Info size={12} />
                    Notas adicionales
                  </div>
                  <div className="text-sm text-yellow-900">{reserva.notas}</div>
                </div>
              )}
              <div className="flex gap-3">
                <button
                  onClick={confirmarReserva}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <CheckCircle size={20} />
                  Confirmar y Enviar WhatsApp
                </button>
                <button
                  onClick={resetear}
                  className="px-5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          )}

          {/* Finalizado */}
          {step === 'finalizado' && (
            <div className="text-center py-6">
              <div className="text-7xl mb-4">🎉</div>
              <button
                onClick={resetear}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                ➕ Nueva Reserva
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input mejorado */}
        {(step === 'inicio' || step === 'telefono' || step === 'notas') && (
          <div className="p-5 bg-white border-t-2 border-purple-100">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={
                  step === 'inicio' ? 'Escribe tu nombre...' :
                  step === 'telefono' ? 'Ej: 612345678' :
                  'Escribe aquí...'
                }
                className="flex-1 border-2 border-purple-200 focus:border-purple-500 rounded-xl px-5 py-4 text-sm outline-none transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-6 rounded-xl transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
