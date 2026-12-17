
import {
  Car,
  Users,
  CheckCircle,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";
import ChatWindow from "../../chat/ChatWindow";

const ActiveRideOverview = () => {
  const { activeRide } = useAppSelector(
    (state) => state.driver
  );

  const {
    activeChat
  } = useAppSelector((state) => state.chat);

  const passengers = activeRide?.passengers ?? [];

  return (
    <div className="bg-emerald-50 rounded-xl p-5 border">
      <h3 className="font-bold text-lg mb-4">
        <Car size={20} className="inline mr-2" />
        Ride Overview
      </h3>

      <div className="lg:sticky lg:top-24 lg:self-start">
        {activeChat && activeRide?.driverId && (
          <ChatWindow
            chatId={activeChat._id}
            currentUserId={activeRide.driverId}
            chatUser={activeChat.chatUser}
          />
        )}
      </div>

      <div className="flex justify-between mb-3 text-sm">
        <span>
          <Users size={16} className="inline mr-2" />
          Passengers
        </span>

        <strong>{passengers.length}</strong>
      </div>

      <div className="flex justify-between text-sm">
        <span>
          <CheckCircle size={16} className="inline mr-2" />
          Ride Status
        </span>

        <strong>{activeRide?.status ?? "N/A"}</strong>
      </div>
    </div>
  );
};

export default ActiveRideOverview;