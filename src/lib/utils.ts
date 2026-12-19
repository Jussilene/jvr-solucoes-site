import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Junta itens em uma frase: só o primeiro mantém a inicial maiúscula, além de siglas. */
export function sentence(items: string[]) {
  return items.map((item, i) => (i && !/^[A-Z]{2}/.test(item) ? item[0].toLowerCase() + item.slice(1) : item)).join(", ") + "."
}
