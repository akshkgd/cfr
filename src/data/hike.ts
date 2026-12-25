// अभी की salary (LPA) के हिसाब से hike का अनुमान, प्रतिशत में
export const hikeFor = (ctc: number): [number, number] =>
  ctc < 5 ? [80, 100] : ctc <= 10 ? [60, 80] : ctc <= 15 ? [40, 70] : ctc < 20 ? [30, 60] : [25, 60];

export const packageFor = (ctc: number) => hikeFor(ctc).map((h) => (ctc * (100 + h)) / 100) as [number, number];
