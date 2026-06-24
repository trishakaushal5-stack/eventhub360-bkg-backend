const processRefund =
async (bookingId, amount) => {

  console.log(
    `Refund Requested:
     Booking=${bookingId}
     Amount=${amount}`
  );

  return true;
};

module.exports = processRefund;