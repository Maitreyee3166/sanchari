// import {
//   MapPin,
//   User,
// } from "lucide-react";

// import { useAppSelector } from "../../../hooks/useRedux";

// const ActiveRidePassengers = () => {
//   const passengers = useAppSelector(
//     (state) => state.driver.activeRide?.passengers ?? [],
//   );

//   return (
//     <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
//       <h3 className="font-bold text-xl p-4 border-b bg-blue-950 text-white">
//         Passengers ({passengers.length})
//       </h3>

//       <div className="p-4 space-y-5">
//         {passengers.length === 0 ? (
//           <p className="text-sm text-gray-500 text-center py-4">
//             No passengers found.
//           </p>
//         ) : (
//           passengers.map((item) => (
//             <div
//               key={item.bookingId}
//               className="border-b last:border-0 pb-4"
//             >
//               <div className="flex justify-between items-center gap-2">
//                 <div className="flex items-center gap-3">
//                   <div className="bg-blue-100 text-blue-600 rounded-full p-3">
//                     <User size={23} />
//                   </div>

//                   <p className="font-semibold">
//                     {item.passenger.name}
//                   </p>
//                 </div>
//               </div>

//               <p className="mt-6 text-sm">
//                 <p className="mb: 2">PICK UP</p>
//                 <MapPin
//                   size={17}
//                   className="inline text-emerald-600 mr-2"
//                 />
//                 {item.pickupLocation.address}
//               </p>

//               <p className="mt-10 text-sm">
//                 <p className="mb: 2">DROP</p>
//                 <MapPin
//                   size={17}
//                   className="inline text-red-500 mr-2"
//                 />
//                 {item.dropLocation.address}
//               </p>

//               <div className="flex justify-between">
//                 <p className="mt-6 text-sm text-gray-500">
//                   Seats: {item.seatsBooked}
//                 </p>

//                 <p className="mt-6 text-sm text-gray-500">
//                   Fare: {item.fare}
//                 </p>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ActiveRidePassengers;


import {
  MapPin,
  User,
  Phone,
  Users,
  IndianRupee,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const ActiveRidePassengers = () => {
  const passengers = useAppSelector(
    (state) => state.driver.activeRide?.passengers ?? []
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <h3 className="font-bold text-xl p-4 border-b bg-blue-950 text-white">
        Passengers ({passengers.length})
      </h3>

      <div className="p-4 space-y-5">
        {passengers.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            No passengers found.
          </p>
        ) : (
          passengers.map((item) => (
            <div
              key={item.bookingId}
              className="border rounded-xl p-4 space-y-4"
            >
              {/* Passenger details */}
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 text-blue-600 rounded-full p-3">
                  <User size={23} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800">
                    {item.passenger.name}
                  </p>

                  {item.passenger.phone && (
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <Phone size={14} />
                      {item.passenger.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Pickup */}
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">
                  PICKUP LOCATION
                </p>

                <div className="flex items-start gap-2">
                  <MapPin
                    size={17}
                    className="text-emerald-600 mt-1 shrink-0"
                  />
                  <p className="text-sm text-gray-700">
                    {item.pickupLocation.address}
                  </p>
                </div>
              </div>

              {/* Drop */}
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">
                  DROP LOCATION
                </p>

                <div className="flex items-start gap-2">
                  <MapPin
                    size={17}
                    className="text-red-500 mt-1 shrink-0"
                  />
                  <p className="text-sm text-gray-700">
                    {item.dropLocation.address}
                  </p>
                </div>
              </div>

              {/* Seats and fare */}
              <div className="flex justify-between items-center border-t pt-3">
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <Users size={16} />
                  Seats: {item.seatsBooked}
                </p>

                <p className="text-sm font-semibold text-emerald-700 flex items-center gap-1">
                  <IndianRupee size={15} />
                  {item.fare}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActiveRidePassengers;
