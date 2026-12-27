import { useMemo, useState } from 'react';
import {
  ArrowLeftRight, ArrowUpRight, CarFront, Check, ChevronDown, Clock3,
  MapPin, Menu, Navigation, Phone, ShieldCheck, Star, Wallet, X,
  Zap, UserRound, ClipboardList, CircleHelp
} from 'lucide-react';

const tariffs = [
  { id: 'standard', name: 'Standart', detail: 'Qulay va tejamkor', price: 3000, icon: CarFront, eta: '5–8 daqiqa' },
  { id: 'comfort', name: 'Komfort', detail: 'Keng va shinam avtomobil', price: 4500, icon: Star, eta: '7–10 daqiqa' },
  { id: 'business', name: 'Biznes', detail: 'Yuqori darajadagi xizmat', price: 7000, icon: ShieldCheck, eta: '10–15 daqiqa' }
];

export default function App() {
  const [from, setFrom] = useState('Bo‘ston markazi');
  const [to, setTo] = useState('');
  const [distance, setDistance] = useState('5');
  const [tariff, setTariff] = useState('standard');
  const [phone, setPhone] = useState('');
  const [page, setPage] = useState('order');
  const [order, setOrder] = useState(null);
  const [notice, setNotice] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const selected = tariffs.find(item => item.id === tariff) || tariffs[0];
  const fare = useMemo(() => Math.max(0, Number(distance) || 0) * selected.price + 3000, [distance, selected]);
  const money = value => new Intl.NumberFormat('uz-UZ').format(value) + ' so‘m';

  function swapPlaces() {
    setFrom(to);
    setTo(from);
  }

  function placeOrder(event) {
    event.preventDefault();
    if (!from.trim() || !to.trim() || !phone.trim()) {
      setNotice('Iltimos, olib ketish joyi, manzil va telefon raqamingizni kiriting.');
      return;
    }
    const newOrder = {
      id: 'BT-' + Math.floor(100000 + Math.random() * 900000),
      from, to, phone, tariff: selected.name, fare, status: 'Buyurtma qabul qilindi'
    };
    setOrder(newOrder);
    setNotice('');
    setPage('tracking');
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setPage('order')} aria-label="Boston Taxi bosh sahifa">
          <span className="brand-mark"><CarFront size={25} strokeWidth={2.5}/></span>
          <span><b>BOSTON</b><small>TAXI SERVICE</small></span>
        </a>
        <div className="top-actions">
          <span className="service-status"><i/> Xizmat faol</span>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menyu"><Menu/></button>
        </div>
      </header>

      {menuOpen && <div className="menu-pop">
        <button onClick={() => {setPage('order');setMenuOpen(false)}}><CarFront size={17}/> Taksi chaqirish</button>
        <button onClick={() => {setPage('tracking');setMenuOpen(false)}}><ClipboardList size={17}/> Buyurtmam</button>
        <button onClick={() => {setPage('help');setMenuOpen(false)}}><CircleHelp size={17}/> Yordam</button>
      </div>}

      <main className="main-grid">
        <section className="intro">
          <div className="eyebrow"><span/> BO‘STON TUMANIDA YANGI QULAYLIK</div>
          <h1>Manzilingizga<br/><em>oson yetib boring.</em></h1>
          <p className="intro-copy">Bir necha soniyada taksi buyurtma qiling. Tez, qulay va ishonchli xizmat — Boston Taxi bilan.</p>
          <div className="trust-row">
            <span><ShieldCheck size={16}/> Ishonchli xizmat</span>
            <span><Clock3 size={16}/> Tezkor chaqiruv</span>
          </div>
          <div className="map-card" aria-label="Bo‘ston tumani xaritasi tasviri">
            <div className="map-grid"/>
            <div className="road road-one"/><div className="road road-two"/><div className="road road-three"/>
            <div className="map-label label-one">BO‘STON</div>
            <div className="map-label label-two">MARKAZ</div>
            <div className="map-pin"><MapPin size={22} fill="currentColor"/></div>
            <div className="map-caption"><Navigation size={14}/> Bo‘ston tumani</div>
          </div>
          <div className="stats">
            <div><b>24/7</b><small>Buyurtma qabul qilish</small></div>
            <div><b>3 xil</b><small>Tarif tanlovi</small></div>
            <div><b>100%</b><small>Qulay buyurtma</small></div>
          </div>
        </section>

        <section className="booking-card">
          <div className="card-heading">
            <div><span className="section-kicker">ONLAYN BUYURTMA</span><h2>{page === 'tracking' ? 'Buyurtma holati' : page === 'help' ? 'Yordam markazi' : 'Qayerga boramiz?'}</h2></div>
            <span className="heading-icon"><CarFront size={23}/></span>
          </div>

          {page === 'order' && <form onSubmit={placeOrder}>
            <div className="route-fields">
              <div className="route-line"><span className="route-dot pickup"/><label>Qayerdan<input value={from} onChange={e => setFrom(e.target.value)} placeholder="Olib ketish manzili"/></label></div>
              <button type="button" className="swap-btn" onClick={swapPlaces} aria-label="Manzillarni almashtirish"><ArrowLeftRight size={17}/></button>
              <div className="route-line"><span className="route-dot destination"/><label>Qayerga<input value={to} onChange={e => setTo(e.target.value)} placeholder="Borish manzili"/></label></div>
            </div>
            <div className="field-label">TAXMINIY MASOFA (KM)</div>
            <div className="distance-input"><Navigation size={17}/><input type="number" min="1" max="300" step="0.5" value={distance} onChange={e => setDistance(e.target.value)} /><span>km</span></div>
            <div className="tariff-title"><span className="field-label">AVTOMOBIL TURINI TANLANG</span><span className="muted">3 ta tarif</span></div>
            <div className="tariff-list">
              {tariffs.map(item => {
                const Icon = item.icon;
                return <button type="button" key={item.id} className={'tariff-option ' + (tariff === item.id ? 'chosen' : '')} onClick={() => setTariff(item.id)}>
                  <span className="tariff-icon"><Icon size={20}/></span>
                  <span className="tariff-info"><b>{item.name}</b><small>{item.detail}</small></span>
                  <span className="tariff-price">{money(item.price)}<small>/ km</small></span>
                  <span className="radio-check">{tariff === item.id && <Check size={13}/>}</span>
                </button>;
              })}
            </div>
            <label className="phone-label">TELEFON RAQAMINGIZ
              <div className="phone-input"><Phone size={17}/><span>+998</span><input value={phone} onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0,9))} placeholder="90 123 45 67" inputMode="numeric" maxLength="9"/></div>
            </label>
            <div className="fare-row"><span><small>Taxminiy narx</small><b>{money(fare)}</b></span><span className="fare-note">Yakuniy narx masofaga<br/>qarab aniqlanadi</span></div>
            {notice && <div className="notice">{notice}</div>}
            <button className="submit-btn" type="submit">Taksi chaqirish <ArrowUpRight size={19}/></button>
            <p className="terms"><ShieldCheck size={13}/> Buyurtma berish orqali xizmat shartlariga rozilik bildirasiz.</p>
          </form>}

          {page === 'tracking' && <div className="tracking-view">
            {order ? <>
              <div className="success-mark"><Check size={27}/></div>
              <h3>Buyurtmangiz yaratildi!</h3>
              <p className="muted center">Haydovchi topish jarayoni keyingi bosqichda ulanadi.</p>
              <div className="order-number">BUYURTMA RAQAMI <b>{order.id}</b></div>
              <div className="summary-line"><span>Olib ketish</span><b>{order.from}</b></div>
              <div className="summary-line"><span>Manzil</span><b>{order.to}</b></div>
              <div className="summary-line"><span>Tarif</span><b>{order.tariff}</b></div>
              <div className="summary-line"><span>Taxminiy narx</span><b>{money(order.fare)}</b></div>
              <div className="status-pill"><i/> {order.status}</div>
              <button className="submit-btn" onClick={() => setPage('order')}>Yangi buyurtma <ArrowUpRight size={18}/></button>
            </> : <>
              <div className="empty-icon"><ClipboardList size={28}/></div>
              <h3>Hozircha buyurtma yo‘q</h3><p className="muted center">Taksi chaqirish bo‘limidan yangi buyurtma bering.</p>
              <button className="submit-btn" onClick={() => setPage('order')}>Taksi chaqirish <ArrowUpRight size={18}/></button>
            </>}
          </div>}

          {page === 'help' && <div className="help-view">
            <div className="help-item"><Phone/><div><b>Telefon orqali yordam</b><p>Dispetcher raqami tez orada qo‘shiladi.</p></div></div>
            <div className="help-item"><CircleHelp/><div><b>Buyurtma berish</b><p>Manzillarni kiriting, tarifni tanlang va telefon raqamingizni yozing.</p></div></div>
            <button className="submit-btn" onClick={() => setPage('order')}>Buyurtma berish <ArrowUpRight size={18}/></button>
          </div>}
        </section>
      </main>

      <footer className="footer"><span>© 2026 Boston Taxi</span><span>Bo‘ston tumani uchun yaratilgan <b>♥</b></span><span className="footer-secure"><ShieldCheck size={14}/> Xavfsiz va qulay</span></footer>
    </div>
  );
}