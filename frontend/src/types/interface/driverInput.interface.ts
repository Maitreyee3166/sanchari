export interface DriverApplicationPayload {
  licenseNumber: string;
  vehicleType: "bike" | "scooter" | "car";
  vehicleNumber: string;
  vehicleModel: string;
  licenseImage: File;
  vehicleImage: File;
  
}


export interface DriverApplicationInputType {
  name: keyof DriverApplicationPayload;
  label: string;
  type: string;
  placeholder: string;
}




