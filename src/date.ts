export const korean = (d: Date) => d.toLocaleDateString("ko-KR", { dateStyle: "long", timeZone: "UTC" });
export const iso = (d: Date) => d.toISOString().slice(0, 10);
