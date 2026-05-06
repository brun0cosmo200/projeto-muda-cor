import React from 'react';
import { 
  TrendingUp, 
  Users, 
  CalendarCheck, 
  DollarSign, 
  Clock, 
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, isPositive, delay }) => (
  <div className={`card animate-fade-in`} style={{ animationDelay: `${delay}ms` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
      <div style={{ padding: '12px', borderRadius: '12px', background: 'var(--rose)' }}>
        <Icon size={24} color="var(--rose-deep)" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: '500', color: isPositive ? '#10b981' : '#ef4444' }}>
        <TrendingUp size={14} style={{ transform: isPositive ? 'none' : 'scaleY(-1)' }} />
        {change}
      </div>
    </div>
    <h3 style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '8px' }}>{title}</h3>
    <p style={{ fontSize: '28px', fontWeight: '600', fontFamily: '"Cormorant Garamond", serif', color: 'var(--dark)' }}>{value}</p>
  </div>
);

const AppointmentItem = ({ name, service, time, duration, status, avatar }) => (
  <div style={{ 
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
    padding: '16px', borderBottom: '1px solid var(--border)', transition: 'background 0.2s',
    borderRadius: '8px'
  }}
  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(249, 212, 223, 0.2)'}
  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--gold-pale)', overflow: 'hidden', border: '1px solid var(--gold-light)' }}>
        <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div>
        <h4 style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text)', marginBottom: '2px' }}>{name}</h4>
        <p style={{ fontSize: '13px', color: 'var(--muted)' }}>{service}</p>
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div style={{ textAlign: 'right' }}>
        <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
          <Clock size={14} color="var(--gold-dark)" /> {time}
        </p>
        <p style={{ fontSize: '12px', color: 'var(--muted)' }}>{duration}</p>
      </div>
      <span className={`badge ${status === 'Confirmado' ? 'badge-gold' : 'badge-rose'}`}>{status}</span>
      <button style={{ color: 'var(--muted)' }}><MoreHorizontal size={20} /></button>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      
      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        <StatCard delay={100} title="Faturamento do Dia" value="R$ 1.250,00" change="+12.5%" icon={DollarSign} isPositive={true} />
        <StatCard delay={200} title="Agendamentos" value="14" change="+2" icon={CalendarCheck} isPositive={true} />
        <StatCard delay={300} title="Novas Clientes" value="3" change="-1" icon={Users} isPositive={false} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'flex-start' }}>
        
        {/* Próximos Agendamentos */}
        <div className="card animate-fade-in" style={{ animationDelay: '400ms', padding: '0' }}>
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Próximos Agendamentos</h3>
            <button style={{ color: 'var(--rose-dark)', fontSize: '13px', fontWeight: '500', display: 'flex', alignItems: 'center' }}>
              Ver todos <ChevronRight size={16} />
            </button>
          </div>
          <div style={{ padding: '8px' }}>
            <AppointmentItem 
              name="Camila Souza" 
              service="Coloração & Mechas" 
              time="09:00" 
              duration="2h" 
              status="Confirmado" 
              avatar="https://i.pravatar.cc/150?img=1"
            />
            <AppointmentItem 
              name="Juliana Matos" 
              service="Corte Feminino" 
              time="11:30" 
              duration="1h" 
              status="Aguardando" 
              avatar="https://i.pravatar.cc/150?img=5"
            />
            <AppointmentItem 
              name="Renata Lima" 
              service="Hidratação Profunda" 
              time="14:00" 
              duration="1h 30m" 
              status="Confirmado" 
              avatar="https://i.pravatar.cc/150?img=9"
            />
            <AppointmentItem 
              name="Mariana Costa" 
              service="Corte & Escova" 
              time="16:00" 
              duration="1h" 
              status="Confirmado" 
              avatar="https://i.pravatar.cc/150?img=12"
            />
          </div>
        </div>

        {/* Popular Services or Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card animate-fade-in" style={{ animationDelay: '500ms' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Ações Rápidas</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Novo Agendamento</button>
              <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>Registrar Venda</button>
            </div>
          </div>

          <div className="card animate-fade-in" style={{ animationDelay: '600ms', background: 'linear-gradient(145deg, var(--rose-deep), #5e2235)', color: '#fff', border: 'none' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '500', color: 'var(--gold-light)', marginBottom: '12px', fontFamily: '"Great Vibes", cursive', letterSpacing: '1px' }}>Meta da Semana</h3>
            <p style={{ fontSize: '24px', fontWeight: '400', fontFamily: '"Cormorant Garamond", serif', marginBottom: '16px' }}>R$ 4.500 / 6.000</p>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: '75%', height: '100%', background: 'var(--gold)' }}></div>
            </div>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '8px', textAlign: 'right' }}>75% concluído</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
