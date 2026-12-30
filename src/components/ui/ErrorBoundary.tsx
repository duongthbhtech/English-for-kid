import { Component, type ReactNode } from 'react';

/** Có lỗi thì hiện lời nhắn và nút tải lại, thay vì để bé nhìn màn hình trắng. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <main className="mx-auto grid min-h-dvh max-w-md content-center justify-items-center gap-3 px-4 text-center">
        <p className="text-6xl">🙈</p>
        <h1 className="text-2xl font-extrabold text-slate-800">Ối, trang bị vấp một chút!</h1>
        <p className="text-base font-bold text-slate-600">Sao và đồ của bé vẫn còn nguyên. Bấm nút dưới đây để mở lại nhé.</p>
        <button
          type="button"
          onClick={() => window.location.replace(`${window.location.pathname}?r=${Date.now()}`)}
          className="min-h-[56px] w-full rounded-3xl border-b-4 border-amber-600 bg-amber-400 text-xl font-extrabold text-amber-950 active:translate-y-1 active:border-b-0"
        >
          🔄 Mở lại
        </button>
        <p className="break-all text-xs font-bold text-slate-500">Mã lỗi cho bố mẹ: {error.message}</p>
      </main>
    );
  }
}
