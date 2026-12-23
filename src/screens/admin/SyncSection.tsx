import { CheckCircle2, Cloud, CloudOff, LogIn, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { BigButton } from '../../components/ui/BigButton';
import { normalizeProjectUrl } from '../../lib/supabase';
import type { useSync } from '../../hooks/useSync';

const SQL_HINT = 'supabase/schema.sql';

export function SyncSection({ sync, onToast }: { sync: ReturnType<typeof useSync>; onToast: (m: string) => void }) {
  const [url, setUrl] = useState(sync.config?.url ?? '');
  const [key, setKey] = useState(sync.config?.anonKey ?? '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [notice, setNotice] = useState('');
  const [working, setWorking] = useState(false);
  const busy = sync.state === 'syncing';

  /* ---------- Bước 1: chưa kết nối dự án ---------- */
  if (!sync.configured) {
    return (
      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
          <CloudOff size={20} /> Đồng bộ nhiều thiết bị — chưa bật
        </h2>
        <p className="text-sm font-bold text-slate-500 mb-3">
          Hiện mỗi máy giữ dữ liệu riêng. Muốn tiến độ của bé theo sang máy khác thì làm 3 bước:
        </p>
        <ol className="text-sm font-bold text-slate-600 mb-3 space-y-1.5 list-decimal pl-5">
          <li>
            Tạo một dự án miễn phí tại <b>supabase.com</b> (gói Free đủ dùng cho gia đình).
          </li>
          <li>
            Mở <b>SQL Editor → New query</b>, dán toàn bộ nội dung file{' '}
            <code className="bg-slate-100 px-1 rounded">{SQL_HINT}</code> trong repo rồi bấm <b>Run</b>.
          </li>
          <li>
            Vào <b>Settings → API Keys</b> và chép khoá <b>công khai</b>:
            <ul className="mt-1 ml-1 space-y-0.5 list-disc pl-4 font-semibold text-slate-500">
              <li>
                Dự án mới: hàng <b>Publishable key</b>, bắt đầu bằng{' '}
                <code className="bg-slate-100 px-1 rounded">sb_publishable_</code>
              </li>
              <li>
                Dự án cũ: tab <b>Legacy API keys</b> → hàng <b>anon public</b>, bắt đầu bằng{' '}
                <code className="bg-slate-100 px-1 rounded">eyJ</code>
              </li>
            </ul>
          </li>
          <li>
            Ô “dự án” bên dưới: <b>không cần đi tìm Project URL</b>. Cứ sao chép nguyên cái link đang
            hiện trên thanh địa chỉ trình duyệt (dạng{' '}
            <code className="bg-slate-100 px-1 rounded">supabase.com/dashboard/project/…</code>) rồi dán
            vào — app tự suy ra địa chỉ dự án.
          </li>
        </ol>

        <div className="grid gap-2">
          <label className="text-sm font-extrabold text-slate-600">
            Dự án Supabase
            <input
              placeholder="Dán link dashboard, Project URL, hoặc project ref"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="mt-1 w-full rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-mono text-sm"
            />
            {url.trim() && (
              <span
                className={`mt-1 block text-xs font-bold ${
                  normalizeProjectUrl(url) ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {normalizeProjectUrl(url)
                  ? `✓ Sẽ kết nối tới ${normalizeProjectUrl(url)}`
                  : 'Chưa nhận ra dự án — thử dán nguyên link trên thanh địa chỉ.'}
              </span>
            )}
          </label>
          <label className="text-sm font-extrabold text-slate-600">
            Khoá công khai
            <input
              placeholder="sb_publishable_… hoặc eyJ…"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="mt-1 w-full rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-mono text-sm"
            />
          </label>
        </div>
        {error && <p className="mt-2 text-sm font-extrabold text-rose-600">{error}</p>}
        <p className="mt-2 text-xs font-bold text-amber-700 bg-amber-50 rounded-2xl px-3 py-2">
          ⚠️ Chỉ dùng khoá <b>công khai</b> (<code>sb_publishable_…</code> hoặc <code>anon public</code>).
          Khoá này sinh ra để công khai và bị chặn bởi Row Level Security. Tuyệt đối không dán{' '}
          <code>sb_secret_…</code> hay <code>service_role</code> — app sẽ từ chối, nhưng đừng thử.
        </p>
        <div className="mt-3">
          <BigButton
            variant="primary"
            disabled={!url.trim() || !key.trim()}
            onClick={() => {
              const err = sync.connect(url, key);
              if (err) setError(err);
              else {
                setError('');
                onToast('Đã kết nối dự án. Giờ đăng nhập tài khoản gia đình.');
              }
            }}
          >
            Kết nối
          </BigButton>
        </div>
      </section>
    );
  }

  /* ---------- Bước 2: đã kết nối, chưa đăng nhập ---------- */
  if (!sync.session) {
    return (
      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
          <LogIn size={20} /> Tài khoản gia đình
        </h2>
        <p className="text-sm font-bold text-slate-500">
          Tài khoản này <b>bạn tự đặt ra ngay tại đây</b> — không phải tài khoản Supabase bạn dùng để
          đăng nhập dashboard, cũng không phải Google hay Facebook. Nó được tạo bên trong chính dự án
          của bạn, chỉ dùng để nhận ra “đây là dữ liệu của gia đình mình”.
        </p>
        <p className="mt-2 text-sm font-bold text-slate-500">
          Lần đầu: chọn <b>Tạo tài khoản mới</b>, điền một email và mật khẩu bất kỳ mà bạn nhớ được.
          Sau đó ở máy thứ hai, chọn <b>Đã có tài khoản</b> và đăng nhập bằng <b>đúng email đó</b> —
          dữ liệu của bé sẽ tự theo sang.
        </p>

        <div className="mt-3 flex gap-1 rounded-2xl bg-slate-100 p-1">
          {([['signup', 'Tạo tài khoản mới'], ['signin', 'Đã có tài khoản']] as const).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => { setMode(m); setError(''); setNotice(''); }}
              className={`flex-1 min-h-[44px] rounded-xl text-sm font-extrabold transition-colors ${
                mode === m ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <input
            type="email"
            autoComplete="email"
            placeholder="email của bố mẹ"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-bold"
          />
          <input
            type="password"
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            placeholder="mật khẩu (tối thiểu 6 ký tự)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-bold"
          />
        </div>

        {error && (
          <p className="mt-2 rounded-2xl bg-rose-50 border-2 border-rose-200 px-3 py-2 text-sm font-extrabold text-rose-700">
            {error}
          </p>
        )}
        {notice && (
          <p className="mt-2 rounded-2xl bg-sky-50 border-2 border-sky-200 px-3 py-2 text-sm font-bold text-sky-800">
            {notice}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          <BigButton
            variant="primary"
            disabled={!email.trim() || password.length < 6 || working}
            onClick={async () => {
              setWorking(true);
              setError('');
              setNotice('');
              try {
                if (mode === 'signin') {
                  const err = await sync.signIn(email, password);
                  if (err) setError(err);
                  else onToast('Đã đăng nhập. Đang kéo dữ liệu về…');
                  return;
                }
                const res = await sync.signUp(email, password);
                if (res.status === 'error') setError(res.message);
                else if (res.status === 'already-exists') {
                  setMode('signin');
                  setNotice('Email này đã có tài khoản rồi. Bấm Đăng nhập là vào được.');
                } else if (res.status === 'needs-confirmation') {
                  setNotice(
                    'Đã tạo tài khoản, nhưng dự án của bạn đang bắt xác nhận email. Hai cách: (1) mở hộp thư ' +
                      `${email.trim()} và bấm link xác nhận, rồi quay lại đăng nhập; hoặc (2) vào Supabase → ` +
                      'Authentication → Sign In / Providers → Email, tắt "Confirm email", rồi bấm Đăng nhập ở đây.',
                  );
                  setMode('signin');
                } else {
                  onToast('Đã tạo tài khoản và đăng nhập. Đang kéo dữ liệu về…');
                }
              } finally {
                setWorking(false);
              }
            }}
          >
            {working ? 'Đang xử lý…' : mode === 'signup' ? 'Tạo tài khoản' : 'Đăng nhập'}
          </BigButton>
          <BigButton variant="ghost" onClick={() => void sync.disconnect()}>
            Đổi dự án
          </BigButton>
        </div>
      </section>
    );
  }

  /* ---------- Bước 3: đang đồng bộ ---------- */
  return (
    <section className="rounded-3xl bg-white p-4">
      <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
        <Cloud size={20} className="text-emerald-600" /> Đồng bộ đang bật
      </h2>
      <p className="text-sm font-bold text-slate-500">
        Tài khoản: <b>{sync.email}</b>
      </p>
      <p className="mt-1 text-sm font-bold text-slate-500">
        {sync.lastSync
          ? `Lần đồng bộ gần nhất: ${new Date(sync.lastSync).toLocaleString('vi-VN')}`
          : 'Chưa đồng bộ lần nào.'}
      </p>
      {sync.error && <p className="mt-2 text-sm font-extrabold text-rose-600">{sync.error}</p>}
      {sync.state === 'idle' && sync.lastSync && (
        <p className="mt-2 text-sm font-extrabold text-emerald-700 flex items-center gap-1.5">
          <CheckCircle2 size={16} /> Dữ liệu đã khớp với máy chủ
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <BigButton
          variant="secondary"
          disabled={busy}
          onClick={async () => {
            const err = await sync.syncNow();
            onToast(err ? `Đồng bộ lỗi: ${err}` : 'Đã đồng bộ xong.');
          }}
        >
          <span className="flex items-center gap-2 text-base">
            <RefreshCw size={18} className={busy ? 'animate-spin' : ''} />
            {busy ? 'Đang đồng bộ…' : 'Đồng bộ ngay'}
          </span>
        </BigButton>
        <BigButton variant="ghost" onClick={() => void sync.signOut()}>
          Đăng xuất
        </BigButton>
      </div>

      <p className="mt-3 text-xs font-bold text-slate-400">
        Cách gộp khi hai máy cùng chơi lúc không có mạng: game đã hoàn thành lấy hợp của hai bên, sao và cấp
        đã mở lấy mức cao hơn — không bên nào bị mất tiến độ.
      </p>
    </section>
  );
}
