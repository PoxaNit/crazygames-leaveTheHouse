function format_time_hhmmss(total_seconds) {
    const safe = Math.max(0, Number(total_seconds) || 0);
    const total_ms = Math.floor(safe * 1000);

    const hours = Math.floor(total_ms / 3600000);
    const minutes = Math.floor((total_ms % 3600000) / 60000);
    const seconds = Math.floor((total_ms % 60000) / 1000);
    const centiseconds = Math.floor((total_ms % 1000) / 10);

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');
    const ms = String(centiseconds).padStart(2, '0');

    return `${hh}:${mm}:${ss}.${ms}`;
}

export default format_time_hhmmss;

