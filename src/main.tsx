import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Gift, Mail, X, MapPin, Heart } from 'lucide-react';
import './style.css';

const wedding = new Date('2027-01-13T10:00:00+08:00');

type Wish = { name: string; message: string; attendance: string };
type GiftView = 'dana' | 'physical' | null;

function App() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState('Hadir');
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [giftView, setGiftView] = useState<GiftView>(null);

  useEffect(() => {
    const tick = () => {
      const remaining = Math.max(0, wedding.getTime() - Date.now());
      setTime({
        d: Math.floor(remaining / 86400000),
        h: Math.floor(remaining / 3600000) % 24,
        m: Math.floor(remaining / 60000) % 60,
        s: Math.floor(remaining / 1000) % 60,
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setWishes([{ name: name.trim(), message: message.trim(), attendance }, ...wishes]);
    setName('');
    setMessage('');
  };

  return (
    <>
      <div className="cover">
        <div className="cover-ornament">❀</div>
        <p className="eyebrow">THE WEDDING OF</p>
        <h1>Andi Hardiwan<br /><span>&</span><br />Besse Kasmia Wardana</h1>
        <div className="cover-flower">✿　❀　✿</div>
        <p className="date">RABU, 13 JANUARI 2027</p>
        <p className="to">Kepada Yth. Bapak/Ibu/Saudara/i</p>
        <a className="primary cover-link" href="#undangan">Lihat Undangan</a>
      </div>

      <main id="undangan">
        <section className="intro">
          <p className="arabic">وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً</p>
          <p>“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya...”</p>
          <small>QS. Ar-Rum: 21</small>
        </section>

        <section className="couple">
          <p className="eyebrow">WITH LOVE</p>
          <h2>Assalamu’alaikum<br />Warahmatullahi Wabarakatuh</h2>
          <p>Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
          <div className="person">
            <div className="portrait male"><span className="portrait-flower">❀</span><span className="portrait-symbol">♔</span></div>
            <h2>Andi Hardiwan</h2><p>Putra</p>
          </div>
          <div className="amp">&</div>
          <div className="person">
            <div className="portrait female"><span className="portrait-flower">❀</span><span className="portrait-symbol">♡</span></div>
            <h2>Besse Kasmia Wardana</h2><p>Putri</p>
          </div>
        </section>

        <section className="countdown">
          <p className="save-date">SAVE THE DATE</p>
          <h2>Menuju Hari Bahagia</h2>
          <div className="timer">
            {Object.entries(time).map(([key, value]) => (
              <div key={key}><b>{value}</b><small>{{ d: 'Hari', h: 'Jam', m: 'Menit', s: 'Detik' }[key as 'd' | 'h' | 'm' | 's']}</small></div>
            ))}
          </div>
          <p>Rabu, 13 Januari 2027</p>
        </section>

        <section className="events">
          <p className="eyebrow">THE WEDDING DAY</p>
          <h2>Rangkaian Acara</h2>
          <div className="event">
            <span className="event-icon">۞</span><h3>Akad Nikah</h3>
            <b>Rabu, 13 Januari 2027</b><p>10.00 WITA</p><p>Bulu, Desa Tengga</p>
          </div>
          <div className="event">
            <span className="event-icon">❀</span><h3>Resepsi</h3>
            <b>Rabu, 13 Januari 2027</b><p>11.00 WITA</p><p>Lajana, Kel. Limpomajang</p>
          </div>
        </section>

        <section className="gallery">
          <p className="eyebrow">OUR MOMENTS</p><h2>Our Gallery</h2>
          <div className="gallery-grid"><div>❀<small>Love</small></div><div>♔<small>Forever</small></div><div>♡<small>Together</small></div></div>
        </section>

        <section className="gift">
          <p className="eyebrow">WEDDING GIFT</p><h2>Tanda Kasih</h2>
          <p>Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika memberi merupakan ungkapan tanda kasih, Anda dapat memilih salah satu cara berikut.</p>
          <div className="gift-options">
            <button className="gift-option" type="button" onClick={() => setGiftView('dana')}>
              <span className="gift-option-icon"><Mail size={27} strokeWidth={1.5} /></span>
              <b>Amplop Digital</b>
              <small>Lihat QR Code DANA</small>
            </button>
            <button className="gift-option" type="button" onClick={() => setGiftView('physical')}>
              <span className="gift-option-icon"><Gift size={29} strokeWidth={1.5} /></span>
              <b>Kirim Hadiah</b>
              <small>Lihat alamat pengiriman</small>
            </button>
          </div>
        </section>

        <section className="wishes">
          <p className="eyebrow">WEDDING WISHES</p><h2>Ucapan & Doa</h2>
          <p>Berikan doa dan ucapan untuk kedua mempelai.</p>
          <form onSubmit={submit}>
            <input placeholder="Nama Anda" value={name} onChange={e => setName(e.target.value)} required />
            <select value={attendance} onChange={e => setAttendance(e.target.value)}>
              <option>Hadir</option><option>Berhalangan hadir</option>
            </select>
            <textarea placeholder="Tulis ucapan dan doa..." value={message} onChange={e => setMessage(e.target.value)} required />
            <button className="primary" type="submit">Kirim Ucapan</button>
          </form>
          <div className="wish-list">
            {wishes.map((wish, index) => <article key={index}><b>{wish.name}</b><small>{wish.attendance}</small><p>{wish.message}</p></article>)}
          </div>
          <small className="note">Ucapan pada versi tampilan awal ini hanya tersimpan sementara di browser. Penyimpanan bersama untuk seluruh tamu akan disiapkan pada tahap berikutnya.</small>
        </section>

        <section className="closing">
          <div className="cover-flower">✿　❀　✿</div>
          <p>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.</p>
          <p>Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
          <p className="eyebrow">TURUT MENGUNDANG</p>
          <p>Baso Pawiloi / Besse Wari<br />Aswar S.E / Besse Hardianti S.Pd<br />Andi Ramli / Besse Herawati S.Kep Ners</p>
          <h2>Andi Hardiwan & Besse Kasmia Wardana</h2>
        </section>
      </main>
      <footer>Undangan Pernikahan • 13 Januari 2027</footer>

      {giftView && (
        <div className="gift-modal-backdrop" role="presentation" onClick={() => setGiftView(null)}>
          <div className="gift-modal" role="dialog" aria-modal="true" aria-labelledby="gift-modal-title" onClick={e => e.stopPropagation()}>
            <button className="modal-close" type="button" aria-label="Tutup" onClick={() => setGiftView(null)}><X size={20} /></button>
            {giftView === 'dana' ? (
              <>
                <div className="modal-icon"><Mail size={30} /></div>
                <p className="eyebrow">AMPLOP DIGITAL</p>
                <h2 id="gift-modal-title">QR Code DANA</h2>
                <div className="qr-placeholder"><span>QR DANA</span><small>Gambar QR Code akan ditampilkan di sini</small></div>
                <p className="modal-note">Nama penerima akan dicantumkan bersama QR Code.</p>
              </>
            ) : (
              <>
                <div className="modal-icon gift-modal-icon"><Gift size={42} /></div>
                <h2 id="gift-modal-title">Kirim Hadiah</h2>
                <div className="physical-address"><MapPin size={19} /><span>Lajana, Kel. Limpomajang</span></div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
