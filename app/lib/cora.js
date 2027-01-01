export const coraSay = (text) => dispatchEvent(new CustomEvent("salsof-cora-say", { detail: text }));

export const coraGreet = () => dispatchEvent(new Event("salsof-cora-greet"));
