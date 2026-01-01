
export const shuffleArray = <T>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

export const rotateArray = <T>(array: T[], offset: number): T[] => {
    if (array.length === 0) return array;
    const effectiveOffset = offset % array.length;
    if (effectiveOffset === 0) return array;
    return [...array.slice(effectiveOffset), ...array.slice(0, effectiveOffset)];
};
