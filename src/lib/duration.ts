/** A course or topic length in words: "37 min", "about 3 h". */
export const hours = (minutes: number) => (minutes < 60 ? `${minutes} min` : `about ${Math.round(minutes / 60)} h`)
