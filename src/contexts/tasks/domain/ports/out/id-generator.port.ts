export interface IdGenerator {
  // ¿Sería adecuado definir esta función dentro del Repository?
  // Ya que la forma de generar el ID puede depender del tipo de base de datos
  generate(): string;
}
