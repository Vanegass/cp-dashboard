import { AlertTriangle, RefreshCw, UserX, WifiOff } from 'lucide-react';

export function ErrorState({ error, onRetry }) {
  const code = error?.code || 'API_ERROR';

  let Icon = AlertTriangle;
  let title = 'No se pudieron cargar los datos';

  if (code === 'NOT_FOUND') {
    Icon = UserX;
    title = 'Usuario no encontrado';
  } else if (code === 'NETWORK_ERROR') {
    Icon = WifiOff;
    title = 'Error de conexión';
  } else if (code === 'RATE_LIMIT') {
    Icon = AlertTriangle;
    title = 'Límite de solicitudes alcanzado';
  }

  return (
    <div className="rounded-xl bg-grid-900/80 border border-tron-orange/35 p-8 sm:p-10 flex flex-col items-center text-center max-w-lg mx-auto my-10 backdrop-blur-sm shadow-[0_0_24px_rgba(255,140,26,0.08)]">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-tron-orange/10 border border-tron-orange/35 text-tron-orange mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="text-base font-semibold text-tron-ice">{title}</h2>
      <p className="mt-1.5 text-sm text-grid-300 leading-relaxed">
        {error?.message || 'Ocurrió un error inesperado al consultar la API de Codeforces.'}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-tron-cyan hover:bg-tron-cyan-soft text-grid-950 px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider transition-all shadow-[0_0_16px_rgba(0,229,255,0.3)] cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reintentar
        </button>
      )}
    </div>
  );
}
