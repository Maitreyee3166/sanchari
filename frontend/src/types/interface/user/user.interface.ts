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
  phone: string;
  image: string;
  cloudinaryId?: string;
  role: string;
  isVerified: boolean;
  isActive: boolean;
  isDelete: boolean;
  createdAt: string;
  updatedAt: string;
  application: {
    _id: string;
    userId: string;
    licenseNumber: string;
    licenseImage: string;
    licenseImagecloudinaryId?: string;
    vehicleType: string;
    vehicleNumber: string;
    vehicleModel: string;
    vehicleImage: string;
    vehicleModelcloudinaryId?: string;
    status: string;
    rejectionReason: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface DriverApplication {
  _id: string;
  userId: string;
  licenseNumber: string;
  licenseImage: string;
  licenseImagecloudinaryId?: string;
  vehicleType: string;
  vehicleNumber: string;
  vehicleModel: string;
  vehicleImage: string;
  vehicleModelcloudinaryId?: string;
  status: string;
  rejectionReason: string;
  createdAt: string;
  updatedAt: string;
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    image: string;
    cloudinaryId?: string;
    role: string;
    isVerified: boolean;
    isActive: boolean;
    isDelete: boolean;
    createdAt: string;
    updatedAt: string;
  };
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
