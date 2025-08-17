export function isToday(date: Date){
    const now = new Date();
    return(
        date.getFullYear() === now.getFullYear()&&
        date.getMonth() === now.getMonth()&&
        date.getDate() === now.getDate()
    )
}

export function isSlotInThePast(slotTime: string){
    const [slotHour, slotMinute] = slotTime.split(":").map(Number)

    const now = new Date()
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    if(slotHour < currentHour){
        return true;
    } else if (slotHour === currentHour && slotMinute <= currentMinute){
        return true;
    } 
    return false;
}

export function isSlotSequenceAvailable(
  startSlot: string,
  requiredSlots: number,
  allSlots: string[],
  blockedSlots: string[]
): boolean {
  const startIndex = allSlots.indexOf(startSlot);
  if (startIndex === -1 || startIndex + requiredSlots > allSlots.length) {
    return false;
  }

  for (let i = startIndex; i < startIndex + requiredSlots; i++) {
    if (blockedSlots.includes(allSlots[i])) {
      return false;
    }
  }

  return true;
}


export function getBlockedSlots(
  appointments: { time: string; durationSlots: number }[],
  allSlots: string[]
): string[] {
  const blocked: string[] = [];

  appointments.forEach(({ time, durationSlots }) => {
    const startIndex = allSlots.indexOf(time);
    if (startIndex !== -1) {
      const sequence = allSlots.slice(startIndex, startIndex + durationSlots);
      blocked.push(...sequence);
    }
  });

  return Array.from(new Set(blocked)); // Remove duplicatas
}
