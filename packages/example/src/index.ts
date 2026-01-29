export type NamedDictionary = {
  name: string;
};

export function helloWorld(): string {
  const message = "Hello World";
  console.log(message);
  return message;
}
