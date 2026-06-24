const calculatePenalty = (
  totalValue,
  eventDate
) => {

  const today = new Date();

  const event = new Date(eventDate);

  const diffTime =
    event.getTime() - today.getTime();

  const days =
    Math.ceil(
      diffTime / (1000 * 60 * 60 * 24)
    );

  let penaltyPercent = 0;

  if (days > 90) {
    penaltyPercent = 0;
  }
  else if (days >= 31) {
    penaltyPercent = 25;
  }
  else if (days >= 8) {
    penaltyPercent = 50;
  }
  else {
    penaltyPercent = 100;
  }

  const penaltyAmount =
    (totalValue * penaltyPercent) / 100;

  return {
    penaltyPercent,
    penaltyAmount
  };
};

module.exports = calculatePenalty;