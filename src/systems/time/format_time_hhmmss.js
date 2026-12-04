function format_time_hhmmss(total_seconds) {
    const safe_seconds = Math.max(0, Math.floor(total_seconds || 0));
    const hours = Math.floor(safe_seconds / 3600);
    const minutes = Math.floor((safe_seconds % 3600) / 60);
    const seconds = safe_seconds % 60;

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
}

export default format_time_hhmmss;

