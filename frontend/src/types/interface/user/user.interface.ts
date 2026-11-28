export interface User {
  _id: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  cloudinaryId: string;
  role: string;
  isVerified: boolean;
  isActive: boolean;
  isDelete: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Driver {
  _id: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  role: string;
  isVerified: boolean;
  isActive: boolean;
  isDelete: boolean;
  application: {
    _id: string;
    userId: string;
    licenseNumber: string;
    licenseImage: string;
    vehicleType: string;
    vehicleNumber: string;
    vehicleModel: string;
    vehicleImage: string;
    status: string;
    rejectionReason: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface UserState {
  isLoading: boolean;
  isError: string | null;
  adminUsers: User[];
  adminDrivers: Driver[];
  dialog: {
    userDialog: boolean;
    isLoading: boolean;
    isError: string | null;
  };
  pagination: {
    totalUsers: number;
    totalPages: number;
    page: number;
    limit: number;
  };
  isApplicationDialogOpen: boolean;
  selectedDriver: Driver | null;
  rejectionReason: string;
}

export interface UserRowProps {
  user: User;
}

export interface DriverRowProps {
  driver: Driver;
}


export interface ApplicationApprovePayload {
  status: "approved" | "rejected";
  rejectionReason?: string;
}

