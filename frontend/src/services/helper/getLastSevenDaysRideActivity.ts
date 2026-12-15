// const getLastSevenDaysRideActivity = async () => {
//   const timeZone = "Asia/Kolkata";

//   const dateFormatter = new Intl.DateTimeFormat("en-CA", {
//     timeZone,
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   });

//   const todayParts = dateFormatter
//     .formatToParts(new Date())
//     .reduce((acc, part) => {
//       if (part.type !== "literal") acc[part.type] = part.value;
//       return acc;
//     }, {});

//   const today = new Date(
//     Date.UTC(
//       Number(todayParts.year),
//       Number(todayParts.month) - 1,
//       Number(todayParts.day)
//     )
//   );

//   const dates = Array.from({ length: 7 }, (_, index) => {
//     const date = new Date(today);
//     date.setUTCDate(today.getUTCDate() - (6 - index));

//     const dateKey = date.toISOString().slice(0, 10);

//     return {
//       date: dateKey,
//       day: new Intl.DateTimeFormat("en-US", {
//         weekday: "short",
//         timeZone,
//       }).format(date),
//       rides: 0,
//     };
//   });

//   // Start of the first day in Asia/Kolkata (UTC +05:30)
//   const startDate = new Date(
//     Date.parse(`${dates[0].date}T00:00:00+05:30`)
//   );

//   const activity = await Ride.aggregate([
//     {
//       $match: {
//         createdAt: { $gte: startDate },
//       },
//     },
//     {
//       $group: {
//         _id: {
//           $dateToString: {
//             format: "%Y-%m-%d",
//             date: "$createdAt",
//             timezone: timeZone,
//           },
//         },
//         rides: { $sum: 1 },
//       },
//     },
//   ]);

//   const activityMap = new Map(
//     activity.map((item) => [item._id, item.rides])
//   );

//   return dates.map((item) => ({
//     day: item.day,
//     rides: activityMap.get(item.date) || 0,
//   }));
// };