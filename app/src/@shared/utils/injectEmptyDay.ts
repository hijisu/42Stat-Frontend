const toDateKey = (date: Date): string =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

export const injectEmptyDay = (
  series: { x: Date; y: number }[],
  last: number,
) => {
  const seriesByDate = new Map(series.map((point) => [toDateKey(point.x), point]));

  const result = [];

  for (let i = last - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const point = seriesByDate.get(toDateKey(date));
    result.push(point ?? { x: date, y: 0 });
  }

  return result;
};
