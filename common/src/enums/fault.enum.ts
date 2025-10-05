export enum Fault {
  F1 = 'Frühstart',
  F2 = 'Fallenlassen von Kupplungen',
  F3 = 'Falsch abgelegte Reserveschläuche',
  F4 = 'Liegengebliebenes oder verlorenes Gerät',
  F5 = 'Schlecht ausgelegte Druckschläuche',
  F6 = 'Schleifen ausgelegter Druckschläuche',
  F7 = 'Unwirksam oder falsch angelegte Ventilleine',
  F8 = 'Falsche Endaufstellung',
  F9 = 'Falsches Arbeiten',
  F10 = 'Fehlerhafter oder nicht verständlicher Befehl',
  F11 = 'Nicht vorschriftsmäßig geöffnete Druckausg.',
  F12 = 'Sprechen während der Arbeit',
  F13 = 'Unwirksam angelegte Saugschlauchleine',
  F14 = 'Offenes Kupplungspaar',
  F15 = 'Weglaufen WTR bzw. STR vor Angesaugt',
}

export enum FaultLevel {
  LOW = 5,
  MEDIUM = 10,
  HIGH = 20,
}

export enum FaultPenalty {
  F1 = FaultLevel.LOW,
  F2 = FaultLevel.LOW,
  F3 = FaultLevel.LOW,
  F4 = FaultLevel.LOW,
  F5 = FaultLevel.LOW,
  F6 = FaultLevel.LOW,
  F7 = FaultLevel.LOW,
  F8 = FaultLevel.MEDIUM,
  F9 = FaultLevel.MEDIUM,
  F10 = FaultLevel.MEDIUM,
  F11 = FaultLevel.MEDIUM,
  F12 = FaultLevel.MEDIUM,
  F13 = FaultLevel.MEDIUM,
  F14 = FaultLevel.HIGH,
  F15 = FaultLevel.HIGH,
}

export function getFaultPenalty(num: number): number {
  const key = 'F' + num.toString();
  return (FaultPenalty as any)[key];
}

export function getFaultText(num: number): string {
  const key = 'F' + num.toString();
  return (Fault as any)[key];
}
