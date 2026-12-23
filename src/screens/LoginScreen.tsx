import { motion } from 'framer-motion';
import { ArrowLeft, KeyRound, ShieldCheck, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { BigButton } from '../components/ui/BigButton';
import { avatars } from '../data/rewards';
import type { Account } from '../types';
import type { LoginError } from '../hooks/useAuth';

interface Props {
  kids: Account[];
  onLoginKid: (id: string, pin?: string) => LoginError | null;
  onLoginAdmin: (name: string, password: string) => LoginError | null;
  onCreateKid: (name: string, avatar: string, pin?: string, signIn?: boolean) => Account;
  defaultAdminHint: boolean;
}

type Mode = 'pick' | 'pin' | 'admin' | 'newKid';

const ERROR_TEXT: Record<LoginError, string> = {
  'not-found': 'Không tìm thấy tài khoản này.',
  'wrong-password': 'Mật khẩu chưa đúng.',
  'wrong-pin': 'Mã PIN chưa đúng rồi!',
};

export function LoginScreen({ kids, onLoginKid, onLoginAdmin, onCreateKid, defaultAdminHint }: Props) {
  const [mode, setMode] = useState<Mode>('pick');
  const [selected, setSelected] = useState<Account | null>(null);
  const [pin, setPin] = useState('');
  const [adminName, setAdminName] = useState('admin');
  const [adminPass, setAdminPass] = useState('');
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState(avatars[0]);
  const [newPin, setNewPin] = useState('');
  const [error, setError] = useState('');

  const pickKid = (kid: Account) => {
    setError('');
    setSelected(kid);
    if (kid.pinHash) {
      setPin('');
      setMode('pin');
    } else {
      onLoginKid(kid.id);
    }
  };

  const submitPin = () => {
    if (!selected) return;
    const err = onLoginKid(selected.id, pin);
    if (err) {
      setError(ERROR_TEXT[err]);
      setPin('');
    }
  };

  const submitAdmin = () => {
    const err = onLoginAdmin(adminName, adminPass);
    if (err) setError(ERROR_TEXT[err]);
  };

  const submitNewKid = () => {
    if (!newName.trim()) {
      setError('Bé tên là gì nào?');
      return;
    }
    // signIn = true: vào game luôn, không gọi onLoginKid (sẽ đọc phải state cũ).
    onCreateKid(newName, newAvatar, newPin, true);
  };

  const back = () => {
    setMode('pick');
    setError('');
    setPin('');
    setAdminPass('');
  };

  return (
    <div className="min-h-dvh grid place-items-center p-4 bg-gradient-to-b from-sky-200 via-amber-50 to-amber-100">
      <div className="w-full max-w-xl flex flex-col items-center gap-5 text-center">
        <motion.h1
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl sm:text-5xl font-extrabold text-slate-800 leading-tight"
        >
          Kids English <span className="text-rose-500">Adventure</span> 🌈
        </motion.h1>

        {mode === 'pick' && (
          <>
            <p className="text-lg font-bold text-slate-600">Ai đang chơi hôm nay nào?</p>
            <section className="w-full rounded-3xl bg-white/85 border-4 border-white p-4">
              {kids.length === 0 ? (
                <p className="text-base font-bold text-slate-500 py-3">
                  Chưa có bé nào cả. Bấm “Thêm bé mới” để bắt đầu nhé!
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {kids.map((kid) => (
                    <motion.button
                      key={kid.id}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => pickKid(kid)}
                      className="min-h-[120px] rounded-3xl bg-white border-b-4 border-slate-300 p-3 active:border-b-0 active:translate-y-1"
                    >
                      <div className="text-5xl">{kid.avatar}</div>
                      <div className="mt-1 text-lg font-extrabold text-slate-800 break-words">{kid.name}</div>
                      {kid.pinHash && (
                        <div className="text-xs font-bold text-slate-400 flex items-center justify-center gap-1 mt-0.5">
                          <KeyRound size={12} /> có PIN
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              )}
            </section>

            <div className="flex flex-col sm:flex-row gap-3">
              <BigButton variant="primary" onClick={() => { setError(''); setMode('newKid'); }}>
                <span className="flex items-center gap-2">
                  <UserPlus size={22} /> Thêm bé mới
                </span>
              </BigButton>
              <BigButton variant="ghost" onClick={() => { setError(''); setMode('admin'); }}>
                <span className="flex items-center gap-2">
                  <ShieldCheck size={22} /> Bố mẹ / Giáo viên
                </span>
              </BigButton>
            </div>
          </>
        )}

        {mode === 'pin' && selected && (
          <section className="w-full max-w-sm rounded-3xl bg-white/90 border-4 border-white p-5 flex flex-col items-center gap-3">
            <div className="text-6xl">{selected.avatar}</div>
            <h2 className="text-2xl font-extrabold text-slate-800">Chào {selected.name}!</h2>
            <p className="text-sm font-bold text-slate-500">Nhập mã PIN 4 số nhé</p>
            <input
              inputMode="numeric"
              autoFocus
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
              onKeyDown={(e) => e.key === 'Enter' && submitPin()}
              className="w-40 text-center text-3xl font-extrabold tracking-[0.4em] rounded-2xl border-4 border-slate-200 py-2"
            />
            <div className="flex flex-wrap gap-2 justify-center">
              <BigButton variant="ghost" onClick={back}>
                <ArrowLeft size={20} />
              </BigButton>
              <BigButton variant="primary" onClick={submitPin} disabled={pin.length < 4}>
                Vào chơi 🚀
              </BigButton>
            </div>
          </section>
        )}

        {mode === 'admin' && (
          <section className="w-full max-w-sm rounded-3xl bg-white/90 border-4 border-white p-5 flex flex-col gap-3 text-left">
            <h2 className="text-2xl font-extrabold text-slate-800 text-center">Khu vực quản trị 🔐</h2>
            <label className="text-sm font-extrabold text-slate-600">
              Tên đăng nhập
              <input
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="mt-1 w-full rounded-2xl border-4 border-slate-200 px-3 py-2 text-lg font-bold"
              />
            </label>
            <label className="text-sm font-extrabold text-slate-600">
              Mật khẩu
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitAdmin()}
                className="mt-1 w-full rounded-2xl border-4 border-slate-200 px-3 py-2 text-lg font-bold"
              />
            </label>
            {defaultAdminHint && (
              <p className="text-xs font-bold text-amber-700 bg-amber-100 rounded-2xl p-2.5">
                Lần đầu đăng nhập: <b>admin</b> / <b>admin123</b> — hãy đổi mật khẩu ngay trong mục Cài đặt.
              </p>
            )}
            <div className="flex flex-wrap gap-2 justify-center pt-1">
              <BigButton variant="ghost" onClick={back}>
                <ArrowLeft size={20} />
              </BigButton>
              <BigButton variant="secondary" onClick={submitAdmin} disabled={!adminPass}>
                Đăng nhập
              </BigButton>
            </div>
          </section>
        )}

        {mode === 'newKid' && (
          <section className="w-full max-w-md rounded-3xl bg-white/90 border-4 border-white p-5 flex flex-col gap-3">
            <h2 className="text-2xl font-extrabold text-slate-800">Tạo hồ sơ cho bé 🧒</h2>
            <input
              autoFocus
              placeholder="Tên của bé"
              value={newName}
              onChange={(e) => setNewName(e.target.value.slice(0, 16))}
              className="w-full rounded-2xl border-4 border-slate-200 px-3 py-2 text-xl font-extrabold text-center"
            />
            <div className="flex flex-wrap justify-center gap-2">
              {avatars.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setNewAvatar(a)}
                  aria-label={`Chọn ${a}`}
                  className={`h-14 w-14 rounded-2xl text-3xl grid place-items-center border-b-4 ${
                    newAvatar === a ? 'bg-amber-300 border-amber-500 ring-4 ring-amber-200' : 'bg-white border-slate-300'
                  } active:border-b-0 active:translate-y-1`}
                >
                  {a}
                </button>
              ))}
            </div>
            <label className="text-sm font-extrabold text-slate-600 text-left">
              Mã PIN 4 số (không bắt buộc)
              <input
                inputMode="numeric"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="mt-1 w-full rounded-2xl border-4 border-slate-200 px-3 py-2 text-lg font-bold tracking-widest text-center"
              />
            </label>
            <div className="flex flex-wrap gap-2 justify-center">
              <BigButton variant="ghost" onClick={back}>
                <ArrowLeft size={20} />
              </BigButton>
              <BigButton variant="primary" onClick={submitNewKid}>
                Bắt đầu chơi! 🚀
              </BigButton>
            </div>
          </section>
        )}

        {error && (
          <p className="text-base font-extrabold text-rose-600 bg-rose-100 rounded-2xl px-4 py-2">{error}</p>
        )}
      </div>
    </div>
  );
}
