const Ride = require("../models/Ride");

const getLastSevenDaysRideActivity = async () => {
  const timeZone = "Asia/Kolkata";

  const dateFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const today = dateFormatter.format(new Date());

  const dates = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(`${today}T00:00:00+05:30`);
    date.setDate(date.getDate() - i);

    const dateKey = dateFormatter.format(date);

    dates.push({
      date: dateKey,
      day: new Intl.DateTimeFormat("en-US", {
        timeZone,
        weekday: "short",
      }).format(date),
    });
  }

  const startDate = new Date(
    `${dates[0].date}T00:00:00+05:30`
  );

  const endDate = new Date(
    `${today}T23:59:59.999+05:30`
  );

  const activity = await Ride.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAt",
            timezone: timeZone,
          },
        },
        rides: {
          $sum: 1,
        },
      },
    },
  ]);

  return dates.map((item) => {
    const found = activity.find(
      (ride) => ride._id === item.date
    );

    return {
      day: item.day,
      rides: found ? found.rides : 0,
    };
  });
};

module.exports = { getLastSevenDaysRideActivity };
