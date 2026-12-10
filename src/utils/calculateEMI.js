function calculateEMI(amount, annualRate, tenure) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return amount / tenure;
  }

  const factor = Math.pow(1 + monthlyRate, tenure);

  const emi =
    (amount * monthlyRate * factor) / (factor - 1);

  return emi;
}

export default calculateEMI;