export default class ConversorTemperatura {
  static celsiusParaFahrenheit(c) {
    return c * 1.8 + 32;
  }

  static fahrenheitParaCelsius(f) {
    return (f - 32) / 1.8;
  }
}
