const bogotaHour = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Bogota",
  hour: "2-digit",
  hourCycle: "h23",
});

export function cafePeriod(date: Date) {
  const hour = Number(bogotaHour.format(date));
  if (hour < 5 || hour >= 20) return "night";
  if (hour < 7) return "dawn";
  if (hour < 17) return "day";
  if (hour < 18) return "sunset";
  return "evening";
}

export type CafePeriod = ReturnType<typeof cafePeriod>;
