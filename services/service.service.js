const { Service } = require("../models");

// Create a new service
async function createService(data) {
  const service = new Service(data);
  await service.save();
  return service;
}

// Get all services
async function getAllServices({ page, limit, sort, search }) {
  const query = {};

  // If there's a search term, add it to the query
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } }, // Example: Searching by name (case insensitive)
      { description: { $regex: search, $options: "i" } }, // Example: Searching by description
    ];
  }

  // Handle sorting; default to sorting by creation date
  const sortOptions = sort ? { [sort]: 1 } : { createdAt: -1 };

  // Pagination: skip and limit
  const skip = (page - 1) * limit;

  const services = await Service.find(query)
  .sort(sortOptions)
  .skip(skip)
  .limit(limit);

// Optionally, include total count for pagination
const total = await Service.countDocuments(query);

return {
  services,
  total,
  page,
  totalPages: Math.ceil(total / limit),
};
}

// Get service by ID
async function getServiceById(serviceId) {
  const service =
    await Service.findById(serviceId)
  if (!service || service.deleted) {
    throw { status: 404, message: "Service not found" };
  }
  return service;
}

// Update a service
async function updateService(serviceId, data) {
  const service = await Service.findByIdAndUpdate(
    serviceId,
    data,
    { new: true, runValidators: true }
  );
  if (!service || service.deleted) {
    throw { status: 404, message: "Service not found" };
  }
  return service;
}

// Delete a service
async function deleteService(serviceId) {
  const service = await Service.findByIdAndDelete(serviceId);
  if (!service) {
    throw { status: 404, message: "Service not found" };
  }
  return service;
}
 async function updateStatus(serviceId) {
  const service = await Service.findById(serviceId);
  
  if (!service) {
    throw { status: 404, message: "Service not found" };
  }
else{
  service.is_active=!service.is_active
  await service.save()
}
return { message: "Service status updated successfully", service };
}

module.exports = {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,updateStatus
};
