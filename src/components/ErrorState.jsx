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
    <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-8 sm:p-10 flex flex-col items-center text-center max-w-lg mx-auto my-10">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="text-base font-semibold text-zinc-100">{title}</h2>
      <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
        {error?.message || 'Ocurrió un error inesperado al consultar la API de Codeforces.'}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reintentar
        </button>
      )}
    </div>
  );
}
