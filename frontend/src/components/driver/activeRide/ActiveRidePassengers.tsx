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
    <>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        
        {/* <div className="p-4 space-y-5"> */}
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
      {/* </div> */}

      <div className="w-full min-w-0">
        {/* <div className="w-full min-w-0"> */}
    {/* {activeChat && user?.id && (
      <ChatWindow
        chatId={activeChat._id}
        currentUserId={user.id}
        chatUser={activeChat.chatUser}
      />
    )} */}
      </div>
    </>
  );
};

export default ActiveRidePassengers;



// import { useEffect } from "react";

// import {
//   MapPin,
//   User,
//   Phone,
//   Users,
//   IndianRupee,
// } from "lucide-react";

// import {
//   useAppDispatch,
//   useAppSelector,
// } from "../../../hooks/useRedux";

// import {
//   createChatThunk,
//   getMyChatsThunk,
// } from "../../../store/slice/chat.slice";

// import ChatWindow from "../../chat/ChatWindow";

// const ActiveRidePassengers = () => {
//   const dispatch = useAppDispatch();

//   const passengers = useAppSelector(
//     (state) => state.driver.activeRide?.passengers ?? []
//   );

//   const { user } = useAppSelector((state) => state.auth);

//   const chats = useAppSelector(
//     (state) => state.chat.chats
//   );

//   // Keep booking IDs stable for the effect dependency.
//   const bookingIdsKey = passengers
//     .map((item) => item.bookingId)
//     .filter(Boolean)
//     .join("|");

//   // Create/retrieve chats for all passengers.
//   useEffect(() => {
//     if (!bookingIdsKey) return;

//     let cancelled = false;

//     const initializeChats = async () => {
//       const bookingIds = bookingIdsKey.split("|");

//       await Promise.allSettled(
//         bookingIds.map((bookingId) =>
//           dispatch(createChatThunk(bookingId)).unwrap()
//         )
//       );

//       if (!cancelled) {
//         await dispatch(getMyChatsThunk());
//       }
//     };

//     void initializeChats();

//     return () => {
//       cancelled = true;
//     };
//   }, [dispatch, bookingIdsKey]);

//   return (
//     <div className="space-y-5">
//       <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
//         <h3 className="font-bold text-xl p-4 border-b bg-blue-950 text-white">
//           Passengers ({passengers.length})
//         </h3>

//         <div className="p-4 space-y-5">
//           {passengers.length === 0 ? (
//             <p className="text-sm text-gray-500 text-center py-4">
//               No passengers found.
//             </p>
//           ) : (
//             passengers.map((item) => {
//               const passengerChat = chats.find(
//                 (chat) => chat.bookingId === item.bookingId
//               );

//               return (
//                 <div
//                   key={item.bookingId}
//                   className="border rounded-xl p-4 space-y-4"
//                 >
//                   {/* Passenger details */}
//                   <div className="flex items-center gap-3">
//                     <div className="bg-blue-100 text-blue-600 rounded-full p-3">
//                       <User size={23} />
//                     </div>

//                     <div>
//                       <p className="font-semibold text-gray-800">
//                         {item.passenger.name}
//                       </p>

//                       {item.passenger.phone && (
//                         <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
//                           <Phone size={14} />
//                           {item.passenger.phone}
//                         </p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Pickup */}
//                   <div>
//                     <p className="text-xs font-semibold text-gray-500 mb-2">
//                       PICKUP LOCATION
//                     </p>

//                     <div className="flex items-start gap-2">
//                       <MapPin
//                         size={17}
//                         className="text-emerald-600 mt-1 shrink-0"
//                       />
//                       <p className="text-sm text-gray-700">
//                         {item.pickupLocation.address}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Drop */}
//                   <div>
//                     <p className="text-xs font-semibold text-gray-500 mb-2">
//                       DROP LOCATION
//                     </p>

//                     <div className="flex items-start gap-2">
//                       <MapPin
//                         size={17}
//                         className="text-red-500 mt-1 shrink-0"
//                       />
//                       <p className="text-sm text-gray-700">
//                         {item.dropLocation.address}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Seats and fare */}
//                   <div className="flex justify-between items-center border-t pt-3">
//                     <p className="text-sm text-gray-500 flex items-center gap-2">
//                       <Users size={16} />
//                       Seats: {item.seatsBooked}
//                     </p>

//                     <p className="text-sm font-semibold text-emerald-700 flex items-center gap-1">
//                       <IndianRupee size={15} />
//                       {item.fare}
//                     </p>
//                   </div>

//                   {/* Passenger chat */}
//                   <div className="border-t pt-4">
//                     {passengerChat && user?.id ? (
//                       <ChatWindow
//                         key={passengerChat._id}
//                         chatId={passengerChat._id}
//                         currentUserId={user.id}
//                         chatUser={passengerChat.chatUser}
//                       />
//                     ) : (
//                       <p className="text-sm text-gray-500 text-center py-3">
//                         Loading passenger chat...
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ActiveRidePassengers;
