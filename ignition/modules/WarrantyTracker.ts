import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("WarrantyTrackerModule", (m) => {
  const warrantyTracker = m.contract("WarrantyTracker");

  return { warrantyTracker };
});
